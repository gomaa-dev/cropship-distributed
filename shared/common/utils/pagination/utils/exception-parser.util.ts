export class ExceptionParser {
  static parse(error: unknown): { message: string; name: string; stack?: string } {
    if (error instanceof Error) {
      return {
        message: error.message,
        name: error.constructor.name,
        stack: error.stack,
      };
    }
    return {
      message: String(error),
      name: typeof error === 'object' && error !== null ? error.constructor.name : typeof error,
    };
  }

  static parseToError(error: unknown): Error {
    if (error instanceof Error) {
      return error;
    }
    const { message } = this.parse(error);
    return new Error(message);
  }
}
