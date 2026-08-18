import { Injectable, Logger } from '@nestjs/common';
import { SearchHistoryEntity } from '@prisma/client';
import { PrismaService } from '@shared/modules/database/prisma.service';

@Injectable()
export class SearchHistoryRepository {
  private readonly logger = new Logger(SearchHistoryRepository.name);

  constructor(private readonly prisma: PrismaService) {}

  async save(userId: string, searchTerm: string, resultCount: number): Promise<void> {
    this.logger.debug({ userId, searchTerm, resultCount }, `[SearchHistoryRepo] save() called with userId: ${userId}, searchTerm: ${searchTerm}, resultCount: ${resultCount}`);

    try {
      await this.prisma.$transaction(async (tx) => {
        this.logger.debug({ userId }, `[SearchHistoryRepo] Transaction started for userId: ${userId}`);

        const existing = await tx.searchHistoryEntity.findFirst({
          where: { userId, searchTerm },
        });
        this.logger.debug(`[SearchHistoryRepo] findFirst result: ${JSON.stringify(existing)}`);

        if (existing) {
          await tx.searchHistoryEntity.update({
            where: { id: existing.id },
            data: { searchedAt: new Date(), resultCount },
          });
          this.logger.debug({ id: existing.id }, `[SearchHistoryRepo] Updated existing record: ${existing.id}`);
        } else {
          await tx.searchHistoryEntity.create({
            data: { userId, searchTerm, resultCount },
          });
          this.logger.debug({ userId }, `[SearchHistoryRepo] Created new record for userId: ${userId}`);
        }

        await tx.$executeRaw`
          DELETE FROM search_history
          WHERE "userId" = ${userId}
          AND id NOT IN (
            SELECT id FROM search_history
            WHERE "userId" = ${userId}
            ORDER BY "searchedAt" DESC
            LIMIT 10
          )
        `;
        this.logger.debug(`[SearchHistoryRepo] Cleanup old records completed`);
      });
      this.logger.debug({ userId }, `[SearchHistoryRepo] save() COMPLETED successfully for userId: ${userId}`);
    } catch (err) {
      const error = err as Error;
      this.logger.error(
        {
          userId,
          err: error,
        },
        `[SearchHistoryRepo] save() FAILED for userId: ${userId}`,
      );
      throw error;
    }
  }

  async findByUserId(userId: string): Promise<SearchHistoryEntity[]> {
    return this.prisma.searchHistoryEntity.findMany({
      where: { userId },
      orderBy: { searchedAt: 'desc' },
      take: 10,
    });
  }

  async clearByUserId(userId: string): Promise<void> {
    await this.prisma.searchHistoryEntity.deleteMany({
      where: { userId },
    });
  }
}


