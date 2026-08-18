/**
 * Clean Architecture Use Case Contract
 * I = Input (Command/Request DTO)
 * O = Output (Response DTO or void)
 */
export abstract class BaseUseCase<I, O> {
  abstract execute(input: I): Promise<O>;
}
