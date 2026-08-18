import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BasePersistenceStrategy } from '@shared/infra/persistence/base-persistence.strategy';
import { AdminCase, AdminCaseProps } from '../../../domain/aggregates/admin-case.aggregate';
import { CasePersistenceMapper, CasePersistenceProps } from '../mappers/case-persistence.mapper';

@Injectable()
export class CasePersistenceStrategy extends BasePersistenceStrategy<
  AdminCase,
  AdminCaseProps,
  CasePersistenceProps,
  Prisma.AdminCaseCreateInput,
  Prisma.AdminCaseUpdateInput
> {
  toPrismaCreate(adminCase: AdminCase): Prisma.AdminCaseCreateInput {
    const props = CasePersistenceMapper.toPersistence(adminCase);

    return {
      id: props.id,
      caseNumber: props.caseNumber,
      type: props.type,
      priority: props.priority,
      status: props.status,
      subjectType: props.subjectType,
      subjectId: props.subjectId,
      title: props.title,
      description: props.description,
      slaDeadline: props.slaDeadline,
      slaBreach: props.slaBreach,
      version: 1,
      createdBy: { connect: { id: props.createdById } },
      department: props.departmentId ? { connect: { id: props.departmentId } } : undefined,
      assignedTo: props.assignedToId ? { connect: { id: props.assignedToId } } : undefined,
      comments: {
        create: props.comments.map(c => ({
          id: c.id,
          content: c.content,
          isInternal: c.isInternal,
          attachments: c.attachments,
          authorId: c.authorId,
          authorName: c.authorName,
          createdAt: c.createdAt
        }))
      },
      statusHistory: {
        create: props.statusHistory.map(h => ({
          id: h.id,
          previousStatus: h.previousStatus,
          newStatus: h.newStatus,
          changedBy: h.changedBy,
          reason: h.reason,
          createdAt: h.createdAt
        }))
      }
    };
  }

  toPrismaUpdateWithDiff(
    adminCase: AdminCase,
    original: CasePersistenceProps,
    existingCommentIds: string[],
    existingHistoryIds: string[]
  ): Prisma.AdminCaseUpdateInput {
    const current = CasePersistenceMapper.toPersistence(adminCase);

    const scalarDiff = this.computeDiff(original, current, {
      immutableFields: ['id', 'caseNumber', 'createdById', 'createdAt', 'version'],
      excludeFields: ['comments', 'statusHistory', 'departmentId', 'assignedToId'],
      includeVersion: true,
    });

    const commentDelta = this.computeArrayDelta(existingCommentIds, current.comments);
    const historyDelta = this.computeArrayDelta(existingHistoryIds, current.statusHistory);

    const update: Prisma.AdminCaseUpdateInput = {
      ...scalarDiff,
      comments: {
        create: commentDelta.toCreate.map(c => ({
          id: c.id,
          content: c.content,
          isInternal: c.isInternal,
          attachments: c.attachments,
          authorId: c.authorId,
          authorName: c.authorName,
          createdAt: c.createdAt
        }))
      },
      statusHistory: {
        create: historyDelta.toCreate.map(h => ({
          id: h.id,
          previousStatus: h.previousStatus,
          newStatus: h.newStatus,
          changedBy: h.changedBy,
          reason: h.reason,
          createdAt: h.createdAt
        }))
      }
    };

    if (current.departmentId !== original.departmentId) {
      update.department = current.departmentId 
        ? { connect: { id: current.departmentId } } 
        : { disconnect: true };
    }

    if (current.assignedToId !== original.assignedToId) {
      update.assignedTo = current.assignedToId 
        ? { connect: { id: current.assignedToId } } 
        : { disconnect: true };
    }

    if (current.escalatedToId !== original.escalatedToId) {
      update.escalatedToId = current.escalatedToId;
    }

    return update;
  }
}
