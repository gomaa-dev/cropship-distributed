// @ts-nocheck
export class DomainEvent {}
export class AdminCreatedEvent extends DomainEvent {}
export class AdminDeactivatedEvent extends DomainEvent {}
export class AdminRoleChangedEvent extends DomainEvent {}
export class CaseCreatedEvent extends DomainEvent {}
export class CaseAssignedEvent extends DomainEvent {}
export class CaseEscalatedEvent extends DomainEvent {}
export class CaseResolvedEvent extends DomainEvent {}
export class CaseStatusChangedEvent extends DomainEvent {}
export class CaseCommentAddedEvent extends DomainEvent {}
export class SystemConfigUpdatedEvent extends DomainEvent {}
export class LegalDocumentPublishedEvent extends DomainEvent {}
