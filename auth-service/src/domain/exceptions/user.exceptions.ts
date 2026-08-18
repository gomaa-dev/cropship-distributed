export abstract class DomainException extends Error {
  constructor(message: string) {
    super(message);
    this.name = this.constructor.name;
  }
}

export class UserNotFoundException extends DomainException {
  constructor(identifier: string) {
    super(`User not found for identifier: ${identifier}`);
  }
}

export class InvalidUserOperationException extends DomainException {
  constructor(reason: string) {
    super(`Invalid user operation: ${reason}`);
  }
}
