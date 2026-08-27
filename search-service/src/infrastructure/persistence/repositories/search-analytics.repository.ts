import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { 
  ISearchAnalyticsRepository, 
  TopSearch, 
  ZeroResultSearch, 
  TrendingSearch 
} from '../../../domain/contracts/search-analytics.repository.interface';
import { SearchAnalyticsEntity } from '@prisma/client';

@Injectable()
export class SearchAnalyticsRepository implements ISearchAnalyticsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async upsertSearchTerm(term: string, isZeroResult: boolean): Promise<void> {
    const normalizedTerm = term.toLowerCase().trim();
    
    await this.prisma.searchAnalyticsEntity.upsert({
      where: { searchTermNormalized: normalizedTerm },
      create: {
        searchTermNormalized: normalizedTerm,
        totalCount: 1,
        zeroResultCount: isZeroResult ? 1 : 0,
        weeklyCount: 1,
      },
      update: {
        totalCount: { increment: 1 },
        zeroResultCount: isZeroResult ? { increment: 1 } : undefined,
        weeklyCount: { increment: 1 },
        lastSearchedAt: new Date(),
      },
    });
  }

  async getTopSearches(limit: number): Promise<TopSearch[]> {
    const records = await this.prisma.searchAnalyticsEntity.findMany({
      orderBy: { totalCount: 'desc' },
      take: limit,
    });
    return records.map((r: SearchAnalyticsEntity) => ({
      term: r.searchTermNormalized,
      count: r.totalCount,
      weeklyCount: r.weeklyCount,
    }));
  }

  async getZeroResultSearches(limit: number): Promise<ZeroResultSearch[]> {
    const records = await this.prisma.searchAnalyticsEntity.findMany({
      where: { zeroResultCount: { gt: 0 } },
      orderBy: { zeroResultCount: 'desc' },
      take: limit,
    });
    return records.map((r: SearchAnalyticsEntity) => ({
      term: r.searchTermNormalized,
      count: r.zeroResultCount,
    }));
  }

  async getTrendingSearches(limit: number): Promise<TrendingSearch[]> {
    const records = await this.prisma.searchAnalyticsEntity.findMany({
      orderBy: { weeklyCount: 'desc' },
      take: limit,
    });
    return records.map((r: SearchAnalyticsEntity) => ({
      term: r.searchTermNormalized,
      weeklyCount: r.weeklyCount,
      growth: 0, // Placeholder for actual growth calculation
    }));
  }

  async resetWeeklyCounts(): Promise<void> {
    await this.prisma.searchAnalyticsEntity.updateMany({
      data: { weeklyCount: 0 },
    });
  }
}



