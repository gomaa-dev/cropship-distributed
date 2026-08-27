import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '@shared/modules/database/prisma.service';

import {
  AutocompleteSuggestions,
  ISearchRepository,
  SearchProductsFilters,
  SearchProductsPagination,
  SearchProductsResult,
  SearchProductsSort,
} from '../../../domain/contracts/search.repository.interface';

interface SearchResultRow {
  id: string;
  sku: string | null;
  nameAr: string;
  nameEn: string;
  description: string | null;
  unit: string;
  price: bigint;
  supplierId: string;
  categoryId: string | null;
  currentStock: number;
  minStock: number;
  maxStock: number | null;
  seasonalFlag: boolean;
  isActive: boolean;
  isFeatured: boolean;
  images: unknown;
  tags: string[];
  rating: number;
  totalReviews: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
  version: number;
  relevanceScore: number;
}

@Injectable()
export class SearchRepository implements ISearchRepository {
  private readonly logger = new Logger(SearchRepository.name);

  constructor(private readonly prisma: PrismaService) {}

  async searchProducts(
    query: string,
    filters: SearchProductsFilters,
    sort: SearchProductsSort,
    pagination: SearchProductsPagination,
  ): Promise<SearchProductsResult> {
    const { categoryId, minPrice, maxPrice, inStock } = filters;
    const { page, limit } = pagination;
    const offset = (page - 1) * limit;

    // Base filters
    const whereConditions: string[] = ['"isActive" = true', '"deletedAt" IS NULL'];
    if (categoryId) whereConditions.push(`"categoryId" = '${categoryId}'`);
    if (minPrice !== undefined) whereConditions.push(`"price" >= ${minPrice}`);
    if (maxPrice !== undefined) whereConditions.push(`"price" <= ${maxPrice}`);
    if (inStock) whereConditions.push('"currentStock" > 0');

    const whereClause = whereConditions.join(' AND ');

    // Relevance ordering (3-tier: prefix > contains > fuzzy)
    const relevanceOrder = `
      CASE 
        WHEN p."nameAr" ILIKE $1 || '%' OR p."nameEn" ILIKE $1 || '%' THEN 0
        WHEN p."nameAr" ILIKE '%' || $1 || '%' OR p."nameEn" ILIKE '%' || $1 || '%' THEN 1
        ELSE 2
      END ASC,
      GREATEST(similarity(p."nameAr", $1), similarity(p."nameEn", $1)) DESC
    `;

    // Apply sort options
    let orderBy: string;
    if (sort === 'price_asc') {
      orderBy = '"price" ASC, ' + relevanceOrder;
    } else if (sort === 'price_desc') {
      orderBy = '"price" DESC, ' + relevanceOrder;
    } else if (sort === 'newest') {
      orderBy = '"createdAt" DESC, ' + relevanceOrder;
    } else if (sort === 'popularity') {
      orderBy = '"rating" DESC, ' + relevanceOrder;
    } else {
      orderBy = relevanceOrder;
    }

    const sql = `
      SELECT p.*, GREATEST(similarity(p."nameAr", $1), similarity(p."nameEn", $1)) as "relevanceScore"
      FROM product p
      WHERE (${whereClause}) AND (p."nameAr" ILIKE '%' || $1 || '%' OR p."nameEn" ILIKE '%' || $1 || '%' OR p."nameAr" % $1 OR p."nameEn" % $1)
      ORDER BY ${orderBy}
      LIMIT $2 OFFSET $3
    `;

    const countSql = `
      SELECT COUNT(*) as count
      FROM product p
      WHERE (${whereClause}) AND (p."nameAr" ILIKE '%' || $1 || '%' OR p."nameEn" ILIKE '%' || $1 || '%' OR p."nameAr" % $1 OR p."nameEn" % $1)
    `;

    const [results, countResult] = await Promise.all([
      this.prisma.$queryRawUnsafe<SearchResultRow[]>(sql, query, limit, offset),
      this.prisma.$queryRawUnsafe<{ count: bigint }[]>(countSql, query),
    ]);

    const total = Number(countResult[0].count);

    const data = results.map(r => ({
      id: r.id,
      nameEn: r.nameEn,
      nameAr: r.nameAr,
      price: Number(r.price) / 100, // assuming cents
      priceUnit: 1,
      unit: r.unit,
      categoryId: r.categoryId,
      quantity: { min: 1, max: 100, step: 1, default: 1 },
      stock: { current: r.currentStock, max: r.maxStock, low_stock_threshold: r.minStock, isInStock: r.currentStock > 0 },
      images: r.images as any,
      isActive: r.isActive,
      isFeatured: r.isFeatured,
      specifications: null,
      discountType: null,
      discountValue: null,
      discountStartsAt: null,
      discountEndsAt: null,
      discountedPrice: null,
      discountPercentage: null,
      relevanceScore: Number(r.relevanceScore || 0),
    }));

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async autocomplete(query: string): Promise<AutocompleteSuggestions> {
    const similarityThreshold = query.length <= 3 ? 0.1 : 0.3;

    const [products, categories] = await Promise.all([
      this.prisma.$queryRaw<{ nameAr: string; nameEn: string; id: string }[]>`
        SELECT "nameAr", "nameEn", id 
        FROM product
        WHERE "isActive" = true AND "deletedAt" IS NULL
          AND (
            "nameAr" ILIKE ${'%' + query + '%'}
            OR "nameEn" ILIKE ${'%' + query + '%'}
            OR ("nameAr" % ${query} AND similarity("nameAr", ${query}) > ${similarityThreshold})
            OR ("nameEn" % ${query} AND similarity("nameEn", ${query}) > ${similarityThreshold})
          )
        ORDER BY
          CASE WHEN "nameAr" ILIKE ${query + '%'} OR "nameEn" ILIKE ${query + '%'} THEN 0 ELSE 1 END,
          GREATEST(similarity("nameAr", ${query}), similarity("nameEn", ${query})) DESC
        LIMIT 5
      `,
      this.prisma.$queryRaw<{ nameAr: string; nameEn: string }[]>`
        SELECT "nameAr", "nameEn"
        FROM category
        WHERE "isActive" = true
          AND (
            "nameAr" ILIKE ${'%' + query + '%'}
            OR "nameEn" ILIKE ${'%' + query + '%'}
            OR ("nameAr" % ${query} AND similarity("nameAr", ${query}) > ${similarityThreshold})
            OR ("nameEn" % ${query} AND similarity("nameEn", ${query}) > ${similarityThreshold})
          )
        ORDER BY
          CASE WHEN "nameAr" ILIKE ${query + '%'} OR "nameEn" ILIKE ${query + '%'} THEN 0 ELSE 1 END,
          GREATEST(similarity("nameAr", ${query}), similarity("nameEn", ${query})) DESC
        LIMIT 3
      `,
    ]);

    return {
      products: products.map((p) => ({ nameAr: p.nameAr, nameEn: p.nameEn, id: p.id })),
      categories: categories.map((c) => ({ nameAr: c.nameAr, nameEn: c.nameEn })),
    };
  }
}




