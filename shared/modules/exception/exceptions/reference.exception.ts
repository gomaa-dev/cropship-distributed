export class ReferenceException extends Error {
  constructor(message: string) {
    super(message);
    this.message = message;
  }
}
