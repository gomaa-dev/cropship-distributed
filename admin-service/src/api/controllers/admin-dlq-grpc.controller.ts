import { Controller } from "@nestjs/common";
import { GrpcMethod } from "@nestjs/microservices";
import { PrismaService } from "@shared/modules/database/prisma.service";

@Controller()
export class AdminDlqGrpcController {
  constructor(private readonly prisma: PrismaService) {}

  @GrpcMethod("AdminService", "AdminDlqGetOutboxDlq")
  async getOutboxDlq(data: any) {
    const page = data;
    const limit = data;
    const resolved = data;

    const skip = (Number(page) - 1) * Number(limit);
    const take = Number(limit);

    const where: any = {};
    if (resolved === "true") {
      where.resolvedAt = { not: null };
    } else if (resolved === "false") {
      where.resolvedAt = null;
    }

    const [items, total] = await Promise.all([
      this.prisma.outboxDeadLetterEntity.findMany({
        where,
        skip,
        take,
        orderBy: { exhaustedAt: "desc" },
      }),
      this.prisma.outboxDeadLetterEntity.count({ where }),
    ]);

    return {
      data: items,
      total,
      page: Number(page),
      limit: Number(limit),
    };
  }

  @GrpcMethod("AdminService", "AdminDlqGetAuditDlq")
  async getAuditDlq(data: any) {
    const page = data;
    const limit = data;
    const resolved = data;

    const skip = (Number(page) - 1) * Number(limit);
    const take = Number(limit);

    const where: any = {};
    if (resolved === "true") {
      where.resolvedAt = { not: null };
    } else if (resolved === "false") {
      where.resolvedAt = null;
    }

    const [items, total] = await Promise.all([
      this.prisma.auditDeadLetterEntity.findMany({
        where,
        skip,
        take,
        orderBy: { exhaustedAt: "desc" },
      }),
      this.prisma.auditDeadLetterEntity.count({ where }),
    ]);

    return {
      data: items,
      total,
      page: Number(page),
      limit: Number(limit),
    };
  }

  @GrpcMethod("AdminService", "AdminDlqGetNotificationDlq")
  async getNotificationDlq(data: any) {
    const page = data;
    const limit = data;
    const resolved = data;

    const skip = (Number(page) - 1) * Number(limit);
    const take = Number(limit);

    const where: any = {};
    if (resolved === "true") {
      where.resolvedAt = { not: null };
    } else if (resolved === "false") {
      where.resolvedAt = null;
    }

    const [items, total] = await Promise.all([
      this.prisma.notificationDeadLetterEntity.findMany({
        where,
        skip,
        take,
        orderBy: { exhaustedAt: "desc" },
      }),
      this.prisma.notificationDeadLetterEntity.count({ where }),
    ]);

    return {
      data: items,
      total,
      page: Number(page),
      limit: Number(limit),
    };
  }
}
