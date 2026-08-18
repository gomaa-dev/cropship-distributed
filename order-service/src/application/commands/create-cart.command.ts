/**
 * Create Cart Command
 * Interface describing the arguments for creating a cart
 */
export interface CreateCartCommand {
  readonly customerId?: string;
  readonly userId?: string;
}