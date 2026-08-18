
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Payment
 * 
 */
export type Payment = $Result.DefaultSelection<Prisma.$PaymentPayload>
/**
 * Model PaymentTransaction
 * 
 */
export type PaymentTransaction = $Result.DefaultSelection<Prisma.$PaymentTransactionPayload>
/**
 * Model RefundTransaction
 * 
 */
export type RefundTransaction = $Result.DefaultSelection<Prisma.$RefundTransactionPayload>
/**
 * Model ManualPaymentSubmission
 * 
 */
export type ManualPaymentSubmission = $Result.DefaultSelection<Prisma.$ManualPaymentSubmissionPayload>
/**
 * Model PaymentAuditEntry
 * 
 */
export type PaymentAuditEntry = $Result.DefaultSelection<Prisma.$PaymentAuditEntryPayload>
/**
 * Model OutboxEvent
 * 
 */
export type OutboxEvent = $Result.DefaultSelection<Prisma.$OutboxEventPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const PaymentStatus: {
  PENDING: 'PENDING',
  AUTHORIZED: 'AUTHORIZED',
  PARTIALLY_CAPTURED: 'PARTIALLY_CAPTURED',
  CAPTURED: 'CAPTURED',
  FAILED: 'FAILED',
  REFUNDED: 'REFUNDED',
  PARTIALLY_REFUNDED: 'PARTIALLY_REFUNDED'
};

export type PaymentStatus = (typeof PaymentStatus)[keyof typeof PaymentStatus]


export const PaymentTransactionType: {
  DEPOSIT: 'DEPOSIT',
  REMAINING: 'REMAINING'
};

export type PaymentTransactionType = (typeof PaymentTransactionType)[keyof typeof PaymentTransactionType]


export const ManualPaymentMethodType: {
  CASH: 'CASH',
  INSTAPAY: 'INSTAPAY',
  VODAFONE_CASH: 'VODAFONE_CASH',
  BANK_TRANSFER: 'BANK_TRANSFER',
  ONLINE: 'ONLINE'
};

export type ManualPaymentMethodType = (typeof ManualPaymentMethodType)[keyof typeof ManualPaymentMethodType]


export const PaymentAuditActionType: {
  CREATED: 'CREATED',
  STATUS_UPDATED: 'STATUS_UPDATED',
  TRANSACTION_ADDED: 'TRANSACTION_ADDED',
  REFUND_ADDED: 'REFUND_ADDED',
  MANUAL_SUBMISSION_APPROVED: 'MANUAL_SUBMISSION_APPROVED',
  MANUAL_SUBMISSION_REJECTED: 'MANUAL_SUBMISSION_REJECTED'
};

export type PaymentAuditActionType = (typeof PaymentAuditActionType)[keyof typeof PaymentAuditActionType]

}

export type PaymentStatus = $Enums.PaymentStatus

export const PaymentStatus: typeof $Enums.PaymentStatus

export type PaymentTransactionType = $Enums.PaymentTransactionType

export const PaymentTransactionType: typeof $Enums.PaymentTransactionType

export type ManualPaymentMethodType = $Enums.ManualPaymentMethodType

export const ManualPaymentMethodType: typeof $Enums.ManualPaymentMethodType

export type PaymentAuditActionType = $Enums.PaymentAuditActionType

export const PaymentAuditActionType: typeof $Enums.PaymentAuditActionType

/**
 * ##  Prisma Client ʲˢ
 * 
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Payments
 * const payments = await prisma.payment.findMany()
 * ```
 *
 * 
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   * 
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Payments
   * const payments = await prisma.payment.findMany()
   * ```
   *
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): void;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb, ExtArgs>

      /**
   * `prisma.payment`: Exposes CRUD operations for the **Payment** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Payments
    * const payments = await prisma.payment.findMany()
    * ```
    */
  get payment(): Prisma.PaymentDelegate<ExtArgs>;

  /**
   * `prisma.paymentTransaction`: Exposes CRUD operations for the **PaymentTransaction** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PaymentTransactions
    * const paymentTransactions = await prisma.paymentTransaction.findMany()
    * ```
    */
  get paymentTransaction(): Prisma.PaymentTransactionDelegate<ExtArgs>;

  /**
   * `prisma.refundTransaction`: Exposes CRUD operations for the **RefundTransaction** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more RefundTransactions
    * const refundTransactions = await prisma.refundTransaction.findMany()
    * ```
    */
  get refundTransaction(): Prisma.RefundTransactionDelegate<ExtArgs>;

  /**
   * `prisma.manualPaymentSubmission`: Exposes CRUD operations for the **ManualPaymentSubmission** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ManualPaymentSubmissions
    * const manualPaymentSubmissions = await prisma.manualPaymentSubmission.findMany()
    * ```
    */
  get manualPaymentSubmission(): Prisma.ManualPaymentSubmissionDelegate<ExtArgs>;

  /**
   * `prisma.paymentAuditEntry`: Exposes CRUD operations for the **PaymentAuditEntry** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PaymentAuditEntries
    * const paymentAuditEntries = await prisma.paymentAuditEntry.findMany()
    * ```
    */
  get paymentAuditEntry(): Prisma.PaymentAuditEntryDelegate<ExtArgs>;

  /**
   * `prisma.outboxEvent`: Exposes CRUD operations for the **OutboxEvent** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more OutboxEvents
    * const outboxEvents = await prisma.outboxEvent.findMany()
    * ```
    */
  get outboxEvent(): Prisma.OutboxEventDelegate<ExtArgs>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError
  export import NotFoundError = runtime.NotFoundError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics 
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 5.22.0
   * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion 

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? K : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Payment: 'Payment',
    PaymentTransaction: 'PaymentTransaction',
    RefundTransaction: 'RefundTransaction',
    ManualPaymentSubmission: 'ManualPaymentSubmission',
    PaymentAuditEntry: 'PaymentAuditEntry',
    OutboxEvent: 'OutboxEvent'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb extends $Utils.Fn<{extArgs: $Extensions.InternalArgs, clientOptions: PrismaClientOptions }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], this['params']['clientOptions']>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> = {
    meta: {
      modelProps: "payment" | "paymentTransaction" | "refundTransaction" | "manualPaymentSubmission" | "paymentAuditEntry" | "outboxEvent"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Payment: {
        payload: Prisma.$PaymentPayload<ExtArgs>
        fields: Prisma.PaymentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PaymentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PaymentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload>
          }
          findFirst: {
            args: Prisma.PaymentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PaymentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload>
          }
          findMany: {
            args: Prisma.PaymentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload>[]
          }
          create: {
            args: Prisma.PaymentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload>
          }
          createMany: {
            args: Prisma.PaymentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PaymentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload>[]
          }
          delete: {
            args: Prisma.PaymentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload>
          }
          update: {
            args: Prisma.PaymentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload>
          }
          deleteMany: {
            args: Prisma.PaymentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PaymentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.PaymentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload>
          }
          aggregate: {
            args: Prisma.PaymentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePayment>
          }
          groupBy: {
            args: Prisma.PaymentGroupByArgs<ExtArgs>
            result: $Utils.Optional<PaymentGroupByOutputType>[]
          }
          count: {
            args: Prisma.PaymentCountArgs<ExtArgs>
            result: $Utils.Optional<PaymentCountAggregateOutputType> | number
          }
        }
      }
      PaymentTransaction: {
        payload: Prisma.$PaymentTransactionPayload<ExtArgs>
        fields: Prisma.PaymentTransactionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PaymentTransactionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentTransactionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PaymentTransactionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentTransactionPayload>
          }
          findFirst: {
            args: Prisma.PaymentTransactionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentTransactionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PaymentTransactionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentTransactionPayload>
          }
          findMany: {
            args: Prisma.PaymentTransactionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentTransactionPayload>[]
          }
          create: {
            args: Prisma.PaymentTransactionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentTransactionPayload>
          }
          createMany: {
            args: Prisma.PaymentTransactionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PaymentTransactionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentTransactionPayload>[]
          }
          delete: {
            args: Prisma.PaymentTransactionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentTransactionPayload>
          }
          update: {
            args: Prisma.PaymentTransactionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentTransactionPayload>
          }
          deleteMany: {
            args: Prisma.PaymentTransactionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PaymentTransactionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.PaymentTransactionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentTransactionPayload>
          }
          aggregate: {
            args: Prisma.PaymentTransactionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePaymentTransaction>
          }
          groupBy: {
            args: Prisma.PaymentTransactionGroupByArgs<ExtArgs>
            result: $Utils.Optional<PaymentTransactionGroupByOutputType>[]
          }
          count: {
            args: Prisma.PaymentTransactionCountArgs<ExtArgs>
            result: $Utils.Optional<PaymentTransactionCountAggregateOutputType> | number
          }
        }
      }
      RefundTransaction: {
        payload: Prisma.$RefundTransactionPayload<ExtArgs>
        fields: Prisma.RefundTransactionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RefundTransactionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefundTransactionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RefundTransactionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefundTransactionPayload>
          }
          findFirst: {
            args: Prisma.RefundTransactionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefundTransactionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RefundTransactionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefundTransactionPayload>
          }
          findMany: {
            args: Prisma.RefundTransactionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefundTransactionPayload>[]
          }
          create: {
            args: Prisma.RefundTransactionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefundTransactionPayload>
          }
          createMany: {
            args: Prisma.RefundTransactionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RefundTransactionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefundTransactionPayload>[]
          }
          delete: {
            args: Prisma.RefundTransactionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefundTransactionPayload>
          }
          update: {
            args: Prisma.RefundTransactionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefundTransactionPayload>
          }
          deleteMany: {
            args: Prisma.RefundTransactionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RefundTransactionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.RefundTransactionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefundTransactionPayload>
          }
          aggregate: {
            args: Prisma.RefundTransactionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRefundTransaction>
          }
          groupBy: {
            args: Prisma.RefundTransactionGroupByArgs<ExtArgs>
            result: $Utils.Optional<RefundTransactionGroupByOutputType>[]
          }
          count: {
            args: Prisma.RefundTransactionCountArgs<ExtArgs>
            result: $Utils.Optional<RefundTransactionCountAggregateOutputType> | number
          }
        }
      }
      ManualPaymentSubmission: {
        payload: Prisma.$ManualPaymentSubmissionPayload<ExtArgs>
        fields: Prisma.ManualPaymentSubmissionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ManualPaymentSubmissionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ManualPaymentSubmissionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ManualPaymentSubmissionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ManualPaymentSubmissionPayload>
          }
          findFirst: {
            args: Prisma.ManualPaymentSubmissionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ManualPaymentSubmissionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ManualPaymentSubmissionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ManualPaymentSubmissionPayload>
          }
          findMany: {
            args: Prisma.ManualPaymentSubmissionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ManualPaymentSubmissionPayload>[]
          }
          create: {
            args: Prisma.ManualPaymentSubmissionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ManualPaymentSubmissionPayload>
          }
          createMany: {
            args: Prisma.ManualPaymentSubmissionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ManualPaymentSubmissionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ManualPaymentSubmissionPayload>[]
          }
          delete: {
            args: Prisma.ManualPaymentSubmissionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ManualPaymentSubmissionPayload>
          }
          update: {
            args: Prisma.ManualPaymentSubmissionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ManualPaymentSubmissionPayload>
          }
          deleteMany: {
            args: Prisma.ManualPaymentSubmissionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ManualPaymentSubmissionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ManualPaymentSubmissionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ManualPaymentSubmissionPayload>
          }
          aggregate: {
            args: Prisma.ManualPaymentSubmissionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateManualPaymentSubmission>
          }
          groupBy: {
            args: Prisma.ManualPaymentSubmissionGroupByArgs<ExtArgs>
            result: $Utils.Optional<ManualPaymentSubmissionGroupByOutputType>[]
          }
          count: {
            args: Prisma.ManualPaymentSubmissionCountArgs<ExtArgs>
            result: $Utils.Optional<ManualPaymentSubmissionCountAggregateOutputType> | number
          }
        }
      }
      PaymentAuditEntry: {
        payload: Prisma.$PaymentAuditEntryPayload<ExtArgs>
        fields: Prisma.PaymentAuditEntryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PaymentAuditEntryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentAuditEntryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PaymentAuditEntryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentAuditEntryPayload>
          }
          findFirst: {
            args: Prisma.PaymentAuditEntryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentAuditEntryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PaymentAuditEntryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentAuditEntryPayload>
          }
          findMany: {
            args: Prisma.PaymentAuditEntryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentAuditEntryPayload>[]
          }
          create: {
            args: Prisma.PaymentAuditEntryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentAuditEntryPayload>
          }
          createMany: {
            args: Prisma.PaymentAuditEntryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PaymentAuditEntryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentAuditEntryPayload>[]
          }
          delete: {
            args: Prisma.PaymentAuditEntryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentAuditEntryPayload>
          }
          update: {
            args: Prisma.PaymentAuditEntryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentAuditEntryPayload>
          }
          deleteMany: {
            args: Prisma.PaymentAuditEntryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PaymentAuditEntryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.PaymentAuditEntryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentAuditEntryPayload>
          }
          aggregate: {
            args: Prisma.PaymentAuditEntryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePaymentAuditEntry>
          }
          groupBy: {
            args: Prisma.PaymentAuditEntryGroupByArgs<ExtArgs>
            result: $Utils.Optional<PaymentAuditEntryGroupByOutputType>[]
          }
          count: {
            args: Prisma.PaymentAuditEntryCountArgs<ExtArgs>
            result: $Utils.Optional<PaymentAuditEntryCountAggregateOutputType> | number
          }
        }
      }
      OutboxEvent: {
        payload: Prisma.$OutboxEventPayload<ExtArgs>
        fields: Prisma.OutboxEventFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OutboxEventFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OutboxEventFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload>
          }
          findFirst: {
            args: Prisma.OutboxEventFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OutboxEventFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload>
          }
          findMany: {
            args: Prisma.OutboxEventFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload>[]
          }
          create: {
            args: Prisma.OutboxEventCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload>
          }
          createMany: {
            args: Prisma.OutboxEventCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OutboxEventCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload>[]
          }
          delete: {
            args: Prisma.OutboxEventDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload>
          }
          update: {
            args: Prisma.OutboxEventUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload>
          }
          deleteMany: {
            args: Prisma.OutboxEventDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OutboxEventUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.OutboxEventUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload>
          }
          aggregate: {
            args: Prisma.OutboxEventAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOutboxEvent>
          }
          groupBy: {
            args: Prisma.OutboxEventGroupByArgs<ExtArgs>
            result: $Utils.Optional<OutboxEventGroupByOutputType>[]
          }
          count: {
            args: Prisma.OutboxEventCountArgs<ExtArgs>
            result: $Utils.Optional<OutboxEventCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
  }


  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type PaymentCountOutputType
   */

  export type PaymentCountOutputType = {
    transactions: number
    refunds: number
    auditEntries: number
    submissions: number
  }

  export type PaymentCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    transactions?: boolean | PaymentCountOutputTypeCountTransactionsArgs
    refunds?: boolean | PaymentCountOutputTypeCountRefundsArgs
    auditEntries?: boolean | PaymentCountOutputTypeCountAuditEntriesArgs
    submissions?: boolean | PaymentCountOutputTypeCountSubmissionsArgs
  }

  // Custom InputTypes
  /**
   * PaymentCountOutputType without action
   */
  export type PaymentCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentCountOutputType
     */
    select?: PaymentCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PaymentCountOutputType without action
   */
  export type PaymentCountOutputTypeCountTransactionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PaymentTransactionWhereInput
  }

  /**
   * PaymentCountOutputType without action
   */
  export type PaymentCountOutputTypeCountRefundsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RefundTransactionWhereInput
  }

  /**
   * PaymentCountOutputType without action
   */
  export type PaymentCountOutputTypeCountAuditEntriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PaymentAuditEntryWhereInput
  }

  /**
   * PaymentCountOutputType without action
   */
  export type PaymentCountOutputTypeCountSubmissionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ManualPaymentSubmissionWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Payment
   */

  export type AggregatePayment = {
    _count: PaymentCountAggregateOutputType | null
    _avg: PaymentAvgAggregateOutputType | null
    _sum: PaymentSumAggregateOutputType | null
    _min: PaymentMinAggregateOutputType | null
    _max: PaymentMaxAggregateOutputType | null
  }

  export type PaymentAvgAggregateOutputType = {
    version: number | null
    authorizedAmount: number | null
    capturedAmount: number | null
    refundedAmount: number | null
  }

  export type PaymentSumAggregateOutputType = {
    version: number | null
    authorizedAmount: bigint | null
    capturedAmount: bigint | null
    refundedAmount: bigint | null
  }

  export type PaymentMinAggregateOutputType = {
    id: string | null
    orderId: string | null
    customerId: string | null
    version: number | null
    authorizedAmount: bigint | null
    capturedAmount: bigint | null
    refundedAmount: bigint | null
    currency: string | null
    status: $Enums.PaymentStatus | null
    manualPaymentRequestedAt: Date | null
    manualPaymentConfirmedAt: Date | null
    manualPaymentConfirmedBy: string | null
    manualPaymentRejectedAt: Date | null
    manualPaymentRejectionReason: string | null
    remainingPaymentRequestedAt: Date | null
    remainingPaymentConfirmedAt: Date | null
    remainingPaymentConfirmedBy: string | null
    remainingPaymentRejectedAt: Date | null
    remainingPaymentRejectionReason: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type PaymentMaxAggregateOutputType = {
    id: string | null
    orderId: string | null
    customerId: string | null
    version: number | null
    authorizedAmount: bigint | null
    capturedAmount: bigint | null
    refundedAmount: bigint | null
    currency: string | null
    status: $Enums.PaymentStatus | null
    manualPaymentRequestedAt: Date | null
    manualPaymentConfirmedAt: Date | null
    manualPaymentConfirmedBy: string | null
    manualPaymentRejectedAt: Date | null
    manualPaymentRejectionReason: string | null
    remainingPaymentRequestedAt: Date | null
    remainingPaymentConfirmedAt: Date | null
    remainingPaymentConfirmedBy: string | null
    remainingPaymentRejectedAt: Date | null
    remainingPaymentRejectionReason: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type PaymentCountAggregateOutputType = {
    id: number
    orderId: number
    customerId: number
    version: number
    authorizedAmount: number
    capturedAmount: number
    refundedAmount: number
    currency: number
    status: number
    manualPaymentRequestedAt: number
    manualPaymentConfirmedAt: number
    manualPaymentConfirmedBy: number
    manualPaymentRejectedAt: number
    manualPaymentRejectionReason: number
    remainingPaymentRequestedAt: number
    remainingPaymentConfirmedAt: number
    remainingPaymentConfirmedBy: number
    remainingPaymentRejectedAt: number
    remainingPaymentRejectionReason: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type PaymentAvgAggregateInputType = {
    version?: true
    authorizedAmount?: true
    capturedAmount?: true
    refundedAmount?: true
  }

  export type PaymentSumAggregateInputType = {
    version?: true
    authorizedAmount?: true
    capturedAmount?: true
    refundedAmount?: true
  }

  export type PaymentMinAggregateInputType = {
    id?: true
    orderId?: true
    customerId?: true
    version?: true
    authorizedAmount?: true
    capturedAmount?: true
    refundedAmount?: true
    currency?: true
    status?: true
    manualPaymentRequestedAt?: true
    manualPaymentConfirmedAt?: true
    manualPaymentConfirmedBy?: true
    manualPaymentRejectedAt?: true
    manualPaymentRejectionReason?: true
    remainingPaymentRequestedAt?: true
    remainingPaymentConfirmedAt?: true
    remainingPaymentConfirmedBy?: true
    remainingPaymentRejectedAt?: true
    remainingPaymentRejectionReason?: true
    createdAt?: true
    updatedAt?: true
  }

  export type PaymentMaxAggregateInputType = {
    id?: true
    orderId?: true
    customerId?: true
    version?: true
    authorizedAmount?: true
    capturedAmount?: true
    refundedAmount?: true
    currency?: true
    status?: true
    manualPaymentRequestedAt?: true
    manualPaymentConfirmedAt?: true
    manualPaymentConfirmedBy?: true
    manualPaymentRejectedAt?: true
    manualPaymentRejectionReason?: true
    remainingPaymentRequestedAt?: true
    remainingPaymentConfirmedAt?: true
    remainingPaymentConfirmedBy?: true
    remainingPaymentRejectedAt?: true
    remainingPaymentRejectionReason?: true
    createdAt?: true
    updatedAt?: true
  }

  export type PaymentCountAggregateInputType = {
    id?: true
    orderId?: true
    customerId?: true
    version?: true
    authorizedAmount?: true
    capturedAmount?: true
    refundedAmount?: true
    currency?: true
    status?: true
    manualPaymentRequestedAt?: true
    manualPaymentConfirmedAt?: true
    manualPaymentConfirmedBy?: true
    manualPaymentRejectedAt?: true
    manualPaymentRejectionReason?: true
    remainingPaymentRequestedAt?: true
    remainingPaymentConfirmedAt?: true
    remainingPaymentConfirmedBy?: true
    remainingPaymentRejectedAt?: true
    remainingPaymentRejectionReason?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type PaymentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Payment to aggregate.
     */
    where?: PaymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Payments to fetch.
     */
    orderBy?: PaymentOrderByWithRelationInput | PaymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PaymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Payments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Payments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Payments
    **/
    _count?: true | PaymentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PaymentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PaymentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PaymentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PaymentMaxAggregateInputType
  }

  export type GetPaymentAggregateType<T extends PaymentAggregateArgs> = {
        [P in keyof T & keyof AggregatePayment]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePayment[P]>
      : GetScalarType<T[P], AggregatePayment[P]>
  }




  export type PaymentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PaymentWhereInput
    orderBy?: PaymentOrderByWithAggregationInput | PaymentOrderByWithAggregationInput[]
    by: PaymentScalarFieldEnum[] | PaymentScalarFieldEnum
    having?: PaymentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PaymentCountAggregateInputType | true
    _avg?: PaymentAvgAggregateInputType
    _sum?: PaymentSumAggregateInputType
    _min?: PaymentMinAggregateInputType
    _max?: PaymentMaxAggregateInputType
  }

  export type PaymentGroupByOutputType = {
    id: string
    orderId: string
    customerId: string
    version: number
    authorizedAmount: bigint
    capturedAmount: bigint
    refundedAmount: bigint
    currency: string
    status: $Enums.PaymentStatus
    manualPaymentRequestedAt: Date | null
    manualPaymentConfirmedAt: Date | null
    manualPaymentConfirmedBy: string | null
    manualPaymentRejectedAt: Date | null
    manualPaymentRejectionReason: string | null
    remainingPaymentRequestedAt: Date | null
    remainingPaymentConfirmedAt: Date | null
    remainingPaymentConfirmedBy: string | null
    remainingPaymentRejectedAt: Date | null
    remainingPaymentRejectionReason: string | null
    createdAt: Date
    updatedAt: Date
    _count: PaymentCountAggregateOutputType | null
    _avg: PaymentAvgAggregateOutputType | null
    _sum: PaymentSumAggregateOutputType | null
    _min: PaymentMinAggregateOutputType | null
    _max: PaymentMaxAggregateOutputType | null
  }

  type GetPaymentGroupByPayload<T extends PaymentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PaymentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PaymentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PaymentGroupByOutputType[P]>
            : GetScalarType<T[P], PaymentGroupByOutputType[P]>
        }
      >
    >


  export type PaymentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    orderId?: boolean
    customerId?: boolean
    version?: boolean
    authorizedAmount?: boolean
    capturedAmount?: boolean
    refundedAmount?: boolean
    currency?: boolean
    status?: boolean
    manualPaymentRequestedAt?: boolean
    manualPaymentConfirmedAt?: boolean
    manualPaymentConfirmedBy?: boolean
    manualPaymentRejectedAt?: boolean
    manualPaymentRejectionReason?: boolean
    remainingPaymentRequestedAt?: boolean
    remainingPaymentConfirmedAt?: boolean
    remainingPaymentConfirmedBy?: boolean
    remainingPaymentRejectedAt?: boolean
    remainingPaymentRejectionReason?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    transactions?: boolean | Payment$transactionsArgs<ExtArgs>
    refunds?: boolean | Payment$refundsArgs<ExtArgs>
    auditEntries?: boolean | Payment$auditEntriesArgs<ExtArgs>
    submissions?: boolean | Payment$submissionsArgs<ExtArgs>
    _count?: boolean | PaymentCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["payment"]>

  export type PaymentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    orderId?: boolean
    customerId?: boolean
    version?: boolean
    authorizedAmount?: boolean
    capturedAmount?: boolean
    refundedAmount?: boolean
    currency?: boolean
    status?: boolean
    manualPaymentRequestedAt?: boolean
    manualPaymentConfirmedAt?: boolean
    manualPaymentConfirmedBy?: boolean
    manualPaymentRejectedAt?: boolean
    manualPaymentRejectionReason?: boolean
    remainingPaymentRequestedAt?: boolean
    remainingPaymentConfirmedAt?: boolean
    remainingPaymentConfirmedBy?: boolean
    remainingPaymentRejectedAt?: boolean
    remainingPaymentRejectionReason?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["payment"]>

  export type PaymentSelectScalar = {
    id?: boolean
    orderId?: boolean
    customerId?: boolean
    version?: boolean
    authorizedAmount?: boolean
    capturedAmount?: boolean
    refundedAmount?: boolean
    currency?: boolean
    status?: boolean
    manualPaymentRequestedAt?: boolean
    manualPaymentConfirmedAt?: boolean
    manualPaymentConfirmedBy?: boolean
    manualPaymentRejectedAt?: boolean
    manualPaymentRejectionReason?: boolean
    remainingPaymentRequestedAt?: boolean
    remainingPaymentConfirmedAt?: boolean
    remainingPaymentConfirmedBy?: boolean
    remainingPaymentRejectedAt?: boolean
    remainingPaymentRejectionReason?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type PaymentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    transactions?: boolean | Payment$transactionsArgs<ExtArgs>
    refunds?: boolean | Payment$refundsArgs<ExtArgs>
    auditEntries?: boolean | Payment$auditEntriesArgs<ExtArgs>
    submissions?: boolean | Payment$submissionsArgs<ExtArgs>
    _count?: boolean | PaymentCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type PaymentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $PaymentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Payment"
    objects: {
      transactions: Prisma.$PaymentTransactionPayload<ExtArgs>[]
      refunds: Prisma.$RefundTransactionPayload<ExtArgs>[]
      auditEntries: Prisma.$PaymentAuditEntryPayload<ExtArgs>[]
      submissions: Prisma.$ManualPaymentSubmissionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      orderId: string
      customerId: string
      version: number
      authorizedAmount: bigint
      capturedAmount: bigint
      refundedAmount: bigint
      currency: string
      status: $Enums.PaymentStatus
      manualPaymentRequestedAt: Date | null
      manualPaymentConfirmedAt: Date | null
      manualPaymentConfirmedBy: string | null
      manualPaymentRejectedAt: Date | null
      manualPaymentRejectionReason: string | null
      remainingPaymentRequestedAt: Date | null
      remainingPaymentConfirmedAt: Date | null
      remainingPaymentConfirmedBy: string | null
      remainingPaymentRejectedAt: Date | null
      remainingPaymentRejectionReason: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["payment"]>
    composites: {}
  }

  type PaymentGetPayload<S extends boolean | null | undefined | PaymentDefaultArgs> = $Result.GetResult<Prisma.$PaymentPayload, S>

  type PaymentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<PaymentFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: PaymentCountAggregateInputType | true
    }

  export interface PaymentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Payment'], meta: { name: 'Payment' } }
    /**
     * Find zero or one Payment that matches the filter.
     * @param {PaymentFindUniqueArgs} args - Arguments to find a Payment
     * @example
     * // Get one Payment
     * const payment = await prisma.payment.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PaymentFindUniqueArgs>(args: SelectSubset<T, PaymentFindUniqueArgs<ExtArgs>>): Prisma__PaymentClient<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Payment that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {PaymentFindUniqueOrThrowArgs} args - Arguments to find a Payment
     * @example
     * // Get one Payment
     * const payment = await prisma.payment.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PaymentFindUniqueOrThrowArgs>(args: SelectSubset<T, PaymentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PaymentClient<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Payment that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentFindFirstArgs} args - Arguments to find a Payment
     * @example
     * // Get one Payment
     * const payment = await prisma.payment.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PaymentFindFirstArgs>(args?: SelectSubset<T, PaymentFindFirstArgs<ExtArgs>>): Prisma__PaymentClient<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Payment that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentFindFirstOrThrowArgs} args - Arguments to find a Payment
     * @example
     * // Get one Payment
     * const payment = await prisma.payment.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PaymentFindFirstOrThrowArgs>(args?: SelectSubset<T, PaymentFindFirstOrThrowArgs<ExtArgs>>): Prisma__PaymentClient<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Payments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Payments
     * const payments = await prisma.payment.findMany()
     * 
     * // Get first 10 Payments
     * const payments = await prisma.payment.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const paymentWithIdOnly = await prisma.payment.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PaymentFindManyArgs>(args?: SelectSubset<T, PaymentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Payment.
     * @param {PaymentCreateArgs} args - Arguments to create a Payment.
     * @example
     * // Create one Payment
     * const Payment = await prisma.payment.create({
     *   data: {
     *     // ... data to create a Payment
     *   }
     * })
     * 
     */
    create<T extends PaymentCreateArgs>(args: SelectSubset<T, PaymentCreateArgs<ExtArgs>>): Prisma__PaymentClient<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Payments.
     * @param {PaymentCreateManyArgs} args - Arguments to create many Payments.
     * @example
     * // Create many Payments
     * const payment = await prisma.payment.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PaymentCreateManyArgs>(args?: SelectSubset<T, PaymentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Payments and returns the data saved in the database.
     * @param {PaymentCreateManyAndReturnArgs} args - Arguments to create many Payments.
     * @example
     * // Create many Payments
     * const payment = await prisma.payment.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Payments and only return the `id`
     * const paymentWithIdOnly = await prisma.payment.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PaymentCreateManyAndReturnArgs>(args?: SelectSubset<T, PaymentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Payment.
     * @param {PaymentDeleteArgs} args - Arguments to delete one Payment.
     * @example
     * // Delete one Payment
     * const Payment = await prisma.payment.delete({
     *   where: {
     *     // ... filter to delete one Payment
     *   }
     * })
     * 
     */
    delete<T extends PaymentDeleteArgs>(args: SelectSubset<T, PaymentDeleteArgs<ExtArgs>>): Prisma__PaymentClient<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Payment.
     * @param {PaymentUpdateArgs} args - Arguments to update one Payment.
     * @example
     * // Update one Payment
     * const payment = await prisma.payment.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PaymentUpdateArgs>(args: SelectSubset<T, PaymentUpdateArgs<ExtArgs>>): Prisma__PaymentClient<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Payments.
     * @param {PaymentDeleteManyArgs} args - Arguments to filter Payments to delete.
     * @example
     * // Delete a few Payments
     * const { count } = await prisma.payment.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PaymentDeleteManyArgs>(args?: SelectSubset<T, PaymentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Payments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Payments
     * const payment = await prisma.payment.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PaymentUpdateManyArgs>(args: SelectSubset<T, PaymentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Payment.
     * @param {PaymentUpsertArgs} args - Arguments to update or create a Payment.
     * @example
     * // Update or create a Payment
     * const payment = await prisma.payment.upsert({
     *   create: {
     *     // ... data to create a Payment
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Payment we want to update
     *   }
     * })
     */
    upsert<T extends PaymentUpsertArgs>(args: SelectSubset<T, PaymentUpsertArgs<ExtArgs>>): Prisma__PaymentClient<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Payments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentCountArgs} args - Arguments to filter Payments to count.
     * @example
     * // Count the number of Payments
     * const count = await prisma.payment.count({
     *   where: {
     *     // ... the filter for the Payments we want to count
     *   }
     * })
    **/
    count<T extends PaymentCountArgs>(
      args?: Subset<T, PaymentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PaymentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Payment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PaymentAggregateArgs>(args: Subset<T, PaymentAggregateArgs>): Prisma.PrismaPromise<GetPaymentAggregateType<T>>

    /**
     * Group by Payment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PaymentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PaymentGroupByArgs['orderBy'] }
        : { orderBy?: PaymentGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PaymentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPaymentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Payment model
   */
  readonly fields: PaymentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Payment.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PaymentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    transactions<T extends Payment$transactionsArgs<ExtArgs> = {}>(args?: Subset<T, Payment$transactionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentTransactionPayload<ExtArgs>, T, "findMany"> | Null>
    refunds<T extends Payment$refundsArgs<ExtArgs> = {}>(args?: Subset<T, Payment$refundsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RefundTransactionPayload<ExtArgs>, T, "findMany"> | Null>
    auditEntries<T extends Payment$auditEntriesArgs<ExtArgs> = {}>(args?: Subset<T, Payment$auditEntriesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentAuditEntryPayload<ExtArgs>, T, "findMany"> | Null>
    submissions<T extends Payment$submissionsArgs<ExtArgs> = {}>(args?: Subset<T, Payment$submissionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ManualPaymentSubmissionPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Payment model
   */ 
  interface PaymentFieldRefs {
    readonly id: FieldRef<"Payment", 'String'>
    readonly orderId: FieldRef<"Payment", 'String'>
    readonly customerId: FieldRef<"Payment", 'String'>
    readonly version: FieldRef<"Payment", 'Int'>
    readonly authorizedAmount: FieldRef<"Payment", 'BigInt'>
    readonly capturedAmount: FieldRef<"Payment", 'BigInt'>
    readonly refundedAmount: FieldRef<"Payment", 'BigInt'>
    readonly currency: FieldRef<"Payment", 'String'>
    readonly status: FieldRef<"Payment", 'PaymentStatus'>
    readonly manualPaymentRequestedAt: FieldRef<"Payment", 'DateTime'>
    readonly manualPaymentConfirmedAt: FieldRef<"Payment", 'DateTime'>
    readonly manualPaymentConfirmedBy: FieldRef<"Payment", 'String'>
    readonly manualPaymentRejectedAt: FieldRef<"Payment", 'DateTime'>
    readonly manualPaymentRejectionReason: FieldRef<"Payment", 'String'>
    readonly remainingPaymentRequestedAt: FieldRef<"Payment", 'DateTime'>
    readonly remainingPaymentConfirmedAt: FieldRef<"Payment", 'DateTime'>
    readonly remainingPaymentConfirmedBy: FieldRef<"Payment", 'String'>
    readonly remainingPaymentRejectedAt: FieldRef<"Payment", 'DateTime'>
    readonly remainingPaymentRejectionReason: FieldRef<"Payment", 'String'>
    readonly createdAt: FieldRef<"Payment", 'DateTime'>
    readonly updatedAt: FieldRef<"Payment", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Payment findUnique
   */
  export type PaymentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    /**
     * Filter, which Payment to fetch.
     */
    where: PaymentWhereUniqueInput
  }

  /**
   * Payment findUniqueOrThrow
   */
  export type PaymentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    /**
     * Filter, which Payment to fetch.
     */
    where: PaymentWhereUniqueInput
  }

  /**
   * Payment findFirst
   */
  export type PaymentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    /**
     * Filter, which Payment to fetch.
     */
    where?: PaymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Payments to fetch.
     */
    orderBy?: PaymentOrderByWithRelationInput | PaymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Payments.
     */
    cursor?: PaymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Payments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Payments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Payments.
     */
    distinct?: PaymentScalarFieldEnum | PaymentScalarFieldEnum[]
  }

  /**
   * Payment findFirstOrThrow
   */
  export type PaymentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    /**
     * Filter, which Payment to fetch.
     */
    where?: PaymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Payments to fetch.
     */
    orderBy?: PaymentOrderByWithRelationInput | PaymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Payments.
     */
    cursor?: PaymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Payments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Payments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Payments.
     */
    distinct?: PaymentScalarFieldEnum | PaymentScalarFieldEnum[]
  }

  /**
   * Payment findMany
   */
  export type PaymentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    /**
     * Filter, which Payments to fetch.
     */
    where?: PaymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Payments to fetch.
     */
    orderBy?: PaymentOrderByWithRelationInput | PaymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Payments.
     */
    cursor?: PaymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Payments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Payments.
     */
    skip?: number
    distinct?: PaymentScalarFieldEnum | PaymentScalarFieldEnum[]
  }

  /**
   * Payment create
   */
  export type PaymentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    /**
     * The data needed to create a Payment.
     */
    data: XOR<PaymentCreateInput, PaymentUncheckedCreateInput>
  }

  /**
   * Payment createMany
   */
  export type PaymentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Payments.
     */
    data: PaymentCreateManyInput | PaymentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Payment createManyAndReturn
   */
  export type PaymentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Payments.
     */
    data: PaymentCreateManyInput | PaymentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Payment update
   */
  export type PaymentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    /**
     * The data needed to update a Payment.
     */
    data: XOR<PaymentUpdateInput, PaymentUncheckedUpdateInput>
    /**
     * Choose, which Payment to update.
     */
    where: PaymentWhereUniqueInput
  }

  /**
   * Payment updateMany
   */
  export type PaymentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Payments.
     */
    data: XOR<PaymentUpdateManyMutationInput, PaymentUncheckedUpdateManyInput>
    /**
     * Filter which Payments to update
     */
    where?: PaymentWhereInput
  }

  /**
   * Payment upsert
   */
  export type PaymentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    /**
     * The filter to search for the Payment to update in case it exists.
     */
    where: PaymentWhereUniqueInput
    /**
     * In case the Payment found by the `where` argument doesn't exist, create a new Payment with this data.
     */
    create: XOR<PaymentCreateInput, PaymentUncheckedCreateInput>
    /**
     * In case the Payment was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PaymentUpdateInput, PaymentUncheckedUpdateInput>
  }

  /**
   * Payment delete
   */
  export type PaymentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    /**
     * Filter which Payment to delete.
     */
    where: PaymentWhereUniqueInput
  }

  /**
   * Payment deleteMany
   */
  export type PaymentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Payments to delete
     */
    where?: PaymentWhereInput
  }

  /**
   * Payment.transactions
   */
  export type Payment$transactionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentTransaction
     */
    select?: PaymentTransactionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentTransactionInclude<ExtArgs> | null
    where?: PaymentTransactionWhereInput
    orderBy?: PaymentTransactionOrderByWithRelationInput | PaymentTransactionOrderByWithRelationInput[]
    cursor?: PaymentTransactionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PaymentTransactionScalarFieldEnum | PaymentTransactionScalarFieldEnum[]
  }

  /**
   * Payment.refunds
   */
  export type Payment$refundsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefundTransaction
     */
    select?: RefundTransactionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefundTransactionInclude<ExtArgs> | null
    where?: RefundTransactionWhereInput
    orderBy?: RefundTransactionOrderByWithRelationInput | RefundTransactionOrderByWithRelationInput[]
    cursor?: RefundTransactionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RefundTransactionScalarFieldEnum | RefundTransactionScalarFieldEnum[]
  }

  /**
   * Payment.auditEntries
   */
  export type Payment$auditEntriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAuditEntry
     */
    select?: PaymentAuditEntrySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAuditEntryInclude<ExtArgs> | null
    where?: PaymentAuditEntryWhereInput
    orderBy?: PaymentAuditEntryOrderByWithRelationInput | PaymentAuditEntryOrderByWithRelationInput[]
    cursor?: PaymentAuditEntryWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PaymentAuditEntryScalarFieldEnum | PaymentAuditEntryScalarFieldEnum[]
  }

  /**
   * Payment.submissions
   */
  export type Payment$submissionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManualPaymentSubmission
     */
    select?: ManualPaymentSubmissionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManualPaymentSubmissionInclude<ExtArgs> | null
    where?: ManualPaymentSubmissionWhereInput
    orderBy?: ManualPaymentSubmissionOrderByWithRelationInput | ManualPaymentSubmissionOrderByWithRelationInput[]
    cursor?: ManualPaymentSubmissionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ManualPaymentSubmissionScalarFieldEnum | ManualPaymentSubmissionScalarFieldEnum[]
  }

  /**
   * Payment without action
   */
  export type PaymentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
  }


  /**
   * Model PaymentTransaction
   */

  export type AggregatePaymentTransaction = {
    _count: PaymentTransactionCountAggregateOutputType | null
    _min: PaymentTransactionMinAggregateOutputType | null
    _max: PaymentTransactionMaxAggregateOutputType | null
  }

  export type PaymentTransactionMinAggregateOutputType = {
    id: string | null
    paymentId: string | null
    type: $Enums.PaymentTransactionType | null
    method: $Enums.ManualPaymentMethodType | null
    walletPhone: string | null
    instapayAddress: string | null
    senderName: string | null
    reference: string | null
    submittedAt: Date | null
  }

  export type PaymentTransactionMaxAggregateOutputType = {
    id: string | null
    paymentId: string | null
    type: $Enums.PaymentTransactionType | null
    method: $Enums.ManualPaymentMethodType | null
    walletPhone: string | null
    instapayAddress: string | null
    senderName: string | null
    reference: string | null
    submittedAt: Date | null
  }

  export type PaymentTransactionCountAggregateOutputType = {
    id: number
    paymentId: number
    type: number
    method: number
    walletPhone: number
    instapayAddress: number
    senderName: number
    screenshotUrls: number
    reference: number
    submittedAt: number
    _all: number
  }


  export type PaymentTransactionMinAggregateInputType = {
    id?: true
    paymentId?: true
    type?: true
    method?: true
    walletPhone?: true
    instapayAddress?: true
    senderName?: true
    reference?: true
    submittedAt?: true
  }

  export type PaymentTransactionMaxAggregateInputType = {
    id?: true
    paymentId?: true
    type?: true
    method?: true
    walletPhone?: true
    instapayAddress?: true
    senderName?: true
    reference?: true
    submittedAt?: true
  }

  export type PaymentTransactionCountAggregateInputType = {
    id?: true
    paymentId?: true
    type?: true
    method?: true
    walletPhone?: true
    instapayAddress?: true
    senderName?: true
    screenshotUrls?: true
    reference?: true
    submittedAt?: true
    _all?: true
  }

  export type PaymentTransactionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PaymentTransaction to aggregate.
     */
    where?: PaymentTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PaymentTransactions to fetch.
     */
    orderBy?: PaymentTransactionOrderByWithRelationInput | PaymentTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PaymentTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PaymentTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PaymentTransactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PaymentTransactions
    **/
    _count?: true | PaymentTransactionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PaymentTransactionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PaymentTransactionMaxAggregateInputType
  }

  export type GetPaymentTransactionAggregateType<T extends PaymentTransactionAggregateArgs> = {
        [P in keyof T & keyof AggregatePaymentTransaction]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePaymentTransaction[P]>
      : GetScalarType<T[P], AggregatePaymentTransaction[P]>
  }




  export type PaymentTransactionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PaymentTransactionWhereInput
    orderBy?: PaymentTransactionOrderByWithAggregationInput | PaymentTransactionOrderByWithAggregationInput[]
    by: PaymentTransactionScalarFieldEnum[] | PaymentTransactionScalarFieldEnum
    having?: PaymentTransactionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PaymentTransactionCountAggregateInputType | true
    _min?: PaymentTransactionMinAggregateInputType
    _max?: PaymentTransactionMaxAggregateInputType
  }

  export type PaymentTransactionGroupByOutputType = {
    id: string
    paymentId: string
    type: $Enums.PaymentTransactionType
    method: $Enums.ManualPaymentMethodType
    walletPhone: string | null
    instapayAddress: string | null
    senderName: string | null
    screenshotUrls: string[]
    reference: string | null
    submittedAt: Date
    _count: PaymentTransactionCountAggregateOutputType | null
    _min: PaymentTransactionMinAggregateOutputType | null
    _max: PaymentTransactionMaxAggregateOutputType | null
  }

  type GetPaymentTransactionGroupByPayload<T extends PaymentTransactionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PaymentTransactionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PaymentTransactionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PaymentTransactionGroupByOutputType[P]>
            : GetScalarType<T[P], PaymentTransactionGroupByOutputType[P]>
        }
      >
    >


  export type PaymentTransactionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    paymentId?: boolean
    type?: boolean
    method?: boolean
    walletPhone?: boolean
    instapayAddress?: boolean
    senderName?: boolean
    screenshotUrls?: boolean
    reference?: boolean
    submittedAt?: boolean
    payment?: boolean | PaymentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["paymentTransaction"]>

  export type PaymentTransactionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    paymentId?: boolean
    type?: boolean
    method?: boolean
    walletPhone?: boolean
    instapayAddress?: boolean
    senderName?: boolean
    screenshotUrls?: boolean
    reference?: boolean
    submittedAt?: boolean
    payment?: boolean | PaymentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["paymentTransaction"]>

  export type PaymentTransactionSelectScalar = {
    id?: boolean
    paymentId?: boolean
    type?: boolean
    method?: boolean
    walletPhone?: boolean
    instapayAddress?: boolean
    senderName?: boolean
    screenshotUrls?: boolean
    reference?: boolean
    submittedAt?: boolean
  }

  export type PaymentTransactionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    payment?: boolean | PaymentDefaultArgs<ExtArgs>
  }
  export type PaymentTransactionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    payment?: boolean | PaymentDefaultArgs<ExtArgs>
  }

  export type $PaymentTransactionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PaymentTransaction"
    objects: {
      payment: Prisma.$PaymentPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      paymentId: string
      type: $Enums.PaymentTransactionType
      method: $Enums.ManualPaymentMethodType
      walletPhone: string | null
      instapayAddress: string | null
      senderName: string | null
      screenshotUrls: string[]
      reference: string | null
      submittedAt: Date
    }, ExtArgs["result"]["paymentTransaction"]>
    composites: {}
  }

  type PaymentTransactionGetPayload<S extends boolean | null | undefined | PaymentTransactionDefaultArgs> = $Result.GetResult<Prisma.$PaymentTransactionPayload, S>

  type PaymentTransactionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<PaymentTransactionFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: PaymentTransactionCountAggregateInputType | true
    }

  export interface PaymentTransactionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PaymentTransaction'], meta: { name: 'PaymentTransaction' } }
    /**
     * Find zero or one PaymentTransaction that matches the filter.
     * @param {PaymentTransactionFindUniqueArgs} args - Arguments to find a PaymentTransaction
     * @example
     * // Get one PaymentTransaction
     * const paymentTransaction = await prisma.paymentTransaction.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PaymentTransactionFindUniqueArgs>(args: SelectSubset<T, PaymentTransactionFindUniqueArgs<ExtArgs>>): Prisma__PaymentTransactionClient<$Result.GetResult<Prisma.$PaymentTransactionPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one PaymentTransaction that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {PaymentTransactionFindUniqueOrThrowArgs} args - Arguments to find a PaymentTransaction
     * @example
     * // Get one PaymentTransaction
     * const paymentTransaction = await prisma.paymentTransaction.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PaymentTransactionFindUniqueOrThrowArgs>(args: SelectSubset<T, PaymentTransactionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PaymentTransactionClient<$Result.GetResult<Prisma.$PaymentTransactionPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first PaymentTransaction that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentTransactionFindFirstArgs} args - Arguments to find a PaymentTransaction
     * @example
     * // Get one PaymentTransaction
     * const paymentTransaction = await prisma.paymentTransaction.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PaymentTransactionFindFirstArgs>(args?: SelectSubset<T, PaymentTransactionFindFirstArgs<ExtArgs>>): Prisma__PaymentTransactionClient<$Result.GetResult<Prisma.$PaymentTransactionPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first PaymentTransaction that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentTransactionFindFirstOrThrowArgs} args - Arguments to find a PaymentTransaction
     * @example
     * // Get one PaymentTransaction
     * const paymentTransaction = await prisma.paymentTransaction.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PaymentTransactionFindFirstOrThrowArgs>(args?: SelectSubset<T, PaymentTransactionFindFirstOrThrowArgs<ExtArgs>>): Prisma__PaymentTransactionClient<$Result.GetResult<Prisma.$PaymentTransactionPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more PaymentTransactions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentTransactionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PaymentTransactions
     * const paymentTransactions = await prisma.paymentTransaction.findMany()
     * 
     * // Get first 10 PaymentTransactions
     * const paymentTransactions = await prisma.paymentTransaction.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const paymentTransactionWithIdOnly = await prisma.paymentTransaction.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PaymentTransactionFindManyArgs>(args?: SelectSubset<T, PaymentTransactionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentTransactionPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a PaymentTransaction.
     * @param {PaymentTransactionCreateArgs} args - Arguments to create a PaymentTransaction.
     * @example
     * // Create one PaymentTransaction
     * const PaymentTransaction = await prisma.paymentTransaction.create({
     *   data: {
     *     // ... data to create a PaymentTransaction
     *   }
     * })
     * 
     */
    create<T extends PaymentTransactionCreateArgs>(args: SelectSubset<T, PaymentTransactionCreateArgs<ExtArgs>>): Prisma__PaymentTransactionClient<$Result.GetResult<Prisma.$PaymentTransactionPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many PaymentTransactions.
     * @param {PaymentTransactionCreateManyArgs} args - Arguments to create many PaymentTransactions.
     * @example
     * // Create many PaymentTransactions
     * const paymentTransaction = await prisma.paymentTransaction.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PaymentTransactionCreateManyArgs>(args?: SelectSubset<T, PaymentTransactionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PaymentTransactions and returns the data saved in the database.
     * @param {PaymentTransactionCreateManyAndReturnArgs} args - Arguments to create many PaymentTransactions.
     * @example
     * // Create many PaymentTransactions
     * const paymentTransaction = await prisma.paymentTransaction.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PaymentTransactions and only return the `id`
     * const paymentTransactionWithIdOnly = await prisma.paymentTransaction.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PaymentTransactionCreateManyAndReturnArgs>(args?: SelectSubset<T, PaymentTransactionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentTransactionPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a PaymentTransaction.
     * @param {PaymentTransactionDeleteArgs} args - Arguments to delete one PaymentTransaction.
     * @example
     * // Delete one PaymentTransaction
     * const PaymentTransaction = await prisma.paymentTransaction.delete({
     *   where: {
     *     // ... filter to delete one PaymentTransaction
     *   }
     * })
     * 
     */
    delete<T extends PaymentTransactionDeleteArgs>(args: SelectSubset<T, PaymentTransactionDeleteArgs<ExtArgs>>): Prisma__PaymentTransactionClient<$Result.GetResult<Prisma.$PaymentTransactionPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one PaymentTransaction.
     * @param {PaymentTransactionUpdateArgs} args - Arguments to update one PaymentTransaction.
     * @example
     * // Update one PaymentTransaction
     * const paymentTransaction = await prisma.paymentTransaction.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PaymentTransactionUpdateArgs>(args: SelectSubset<T, PaymentTransactionUpdateArgs<ExtArgs>>): Prisma__PaymentTransactionClient<$Result.GetResult<Prisma.$PaymentTransactionPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more PaymentTransactions.
     * @param {PaymentTransactionDeleteManyArgs} args - Arguments to filter PaymentTransactions to delete.
     * @example
     * // Delete a few PaymentTransactions
     * const { count } = await prisma.paymentTransaction.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PaymentTransactionDeleteManyArgs>(args?: SelectSubset<T, PaymentTransactionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PaymentTransactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentTransactionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PaymentTransactions
     * const paymentTransaction = await prisma.paymentTransaction.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PaymentTransactionUpdateManyArgs>(args: SelectSubset<T, PaymentTransactionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one PaymentTransaction.
     * @param {PaymentTransactionUpsertArgs} args - Arguments to update or create a PaymentTransaction.
     * @example
     * // Update or create a PaymentTransaction
     * const paymentTransaction = await prisma.paymentTransaction.upsert({
     *   create: {
     *     // ... data to create a PaymentTransaction
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PaymentTransaction we want to update
     *   }
     * })
     */
    upsert<T extends PaymentTransactionUpsertArgs>(args: SelectSubset<T, PaymentTransactionUpsertArgs<ExtArgs>>): Prisma__PaymentTransactionClient<$Result.GetResult<Prisma.$PaymentTransactionPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of PaymentTransactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentTransactionCountArgs} args - Arguments to filter PaymentTransactions to count.
     * @example
     * // Count the number of PaymentTransactions
     * const count = await prisma.paymentTransaction.count({
     *   where: {
     *     // ... the filter for the PaymentTransactions we want to count
     *   }
     * })
    **/
    count<T extends PaymentTransactionCountArgs>(
      args?: Subset<T, PaymentTransactionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PaymentTransactionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PaymentTransaction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentTransactionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PaymentTransactionAggregateArgs>(args: Subset<T, PaymentTransactionAggregateArgs>): Prisma.PrismaPromise<GetPaymentTransactionAggregateType<T>>

    /**
     * Group by PaymentTransaction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentTransactionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PaymentTransactionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PaymentTransactionGroupByArgs['orderBy'] }
        : { orderBy?: PaymentTransactionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PaymentTransactionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPaymentTransactionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PaymentTransaction model
   */
  readonly fields: PaymentTransactionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PaymentTransaction.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PaymentTransactionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    payment<T extends PaymentDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PaymentDefaultArgs<ExtArgs>>): Prisma__PaymentClient<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PaymentTransaction model
   */ 
  interface PaymentTransactionFieldRefs {
    readonly id: FieldRef<"PaymentTransaction", 'String'>
    readonly paymentId: FieldRef<"PaymentTransaction", 'String'>
    readonly type: FieldRef<"PaymentTransaction", 'PaymentTransactionType'>
    readonly method: FieldRef<"PaymentTransaction", 'ManualPaymentMethodType'>
    readonly walletPhone: FieldRef<"PaymentTransaction", 'String'>
    readonly instapayAddress: FieldRef<"PaymentTransaction", 'String'>
    readonly senderName: FieldRef<"PaymentTransaction", 'String'>
    readonly screenshotUrls: FieldRef<"PaymentTransaction", 'String[]'>
    readonly reference: FieldRef<"PaymentTransaction", 'String'>
    readonly submittedAt: FieldRef<"PaymentTransaction", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PaymentTransaction findUnique
   */
  export type PaymentTransactionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentTransaction
     */
    select?: PaymentTransactionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentTransactionInclude<ExtArgs> | null
    /**
     * Filter, which PaymentTransaction to fetch.
     */
    where: PaymentTransactionWhereUniqueInput
  }

  /**
   * PaymentTransaction findUniqueOrThrow
   */
  export type PaymentTransactionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentTransaction
     */
    select?: PaymentTransactionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentTransactionInclude<ExtArgs> | null
    /**
     * Filter, which PaymentTransaction to fetch.
     */
    where: PaymentTransactionWhereUniqueInput
  }

  /**
   * PaymentTransaction findFirst
   */
  export type PaymentTransactionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentTransaction
     */
    select?: PaymentTransactionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentTransactionInclude<ExtArgs> | null
    /**
     * Filter, which PaymentTransaction to fetch.
     */
    where?: PaymentTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PaymentTransactions to fetch.
     */
    orderBy?: PaymentTransactionOrderByWithRelationInput | PaymentTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PaymentTransactions.
     */
    cursor?: PaymentTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PaymentTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PaymentTransactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PaymentTransactions.
     */
    distinct?: PaymentTransactionScalarFieldEnum | PaymentTransactionScalarFieldEnum[]
  }

  /**
   * PaymentTransaction findFirstOrThrow
   */
  export type PaymentTransactionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentTransaction
     */
    select?: PaymentTransactionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentTransactionInclude<ExtArgs> | null
    /**
     * Filter, which PaymentTransaction to fetch.
     */
    where?: PaymentTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PaymentTransactions to fetch.
     */
    orderBy?: PaymentTransactionOrderByWithRelationInput | PaymentTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PaymentTransactions.
     */
    cursor?: PaymentTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PaymentTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PaymentTransactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PaymentTransactions.
     */
    distinct?: PaymentTransactionScalarFieldEnum | PaymentTransactionScalarFieldEnum[]
  }

  /**
   * PaymentTransaction findMany
   */
  export type PaymentTransactionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentTransaction
     */
    select?: PaymentTransactionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentTransactionInclude<ExtArgs> | null
    /**
     * Filter, which PaymentTransactions to fetch.
     */
    where?: PaymentTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PaymentTransactions to fetch.
     */
    orderBy?: PaymentTransactionOrderByWithRelationInput | PaymentTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PaymentTransactions.
     */
    cursor?: PaymentTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PaymentTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PaymentTransactions.
     */
    skip?: number
    distinct?: PaymentTransactionScalarFieldEnum | PaymentTransactionScalarFieldEnum[]
  }

  /**
   * PaymentTransaction create
   */
  export type PaymentTransactionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentTransaction
     */
    select?: PaymentTransactionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentTransactionInclude<ExtArgs> | null
    /**
     * The data needed to create a PaymentTransaction.
     */
    data: XOR<PaymentTransactionCreateInput, PaymentTransactionUncheckedCreateInput>
  }

  /**
   * PaymentTransaction createMany
   */
  export type PaymentTransactionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PaymentTransactions.
     */
    data: PaymentTransactionCreateManyInput | PaymentTransactionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PaymentTransaction createManyAndReturn
   */
  export type PaymentTransactionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentTransaction
     */
    select?: PaymentTransactionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many PaymentTransactions.
     */
    data: PaymentTransactionCreateManyInput | PaymentTransactionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentTransactionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PaymentTransaction update
   */
  export type PaymentTransactionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentTransaction
     */
    select?: PaymentTransactionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentTransactionInclude<ExtArgs> | null
    /**
     * The data needed to update a PaymentTransaction.
     */
    data: XOR<PaymentTransactionUpdateInput, PaymentTransactionUncheckedUpdateInput>
    /**
     * Choose, which PaymentTransaction to update.
     */
    where: PaymentTransactionWhereUniqueInput
  }

  /**
   * PaymentTransaction updateMany
   */
  export type PaymentTransactionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PaymentTransactions.
     */
    data: XOR<PaymentTransactionUpdateManyMutationInput, PaymentTransactionUncheckedUpdateManyInput>
    /**
     * Filter which PaymentTransactions to update
     */
    where?: PaymentTransactionWhereInput
  }

  /**
   * PaymentTransaction upsert
   */
  export type PaymentTransactionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentTransaction
     */
    select?: PaymentTransactionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentTransactionInclude<ExtArgs> | null
    /**
     * The filter to search for the PaymentTransaction to update in case it exists.
     */
    where: PaymentTransactionWhereUniqueInput
    /**
     * In case the PaymentTransaction found by the `where` argument doesn't exist, create a new PaymentTransaction with this data.
     */
    create: XOR<PaymentTransactionCreateInput, PaymentTransactionUncheckedCreateInput>
    /**
     * In case the PaymentTransaction was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PaymentTransactionUpdateInput, PaymentTransactionUncheckedUpdateInput>
  }

  /**
   * PaymentTransaction delete
   */
  export type PaymentTransactionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentTransaction
     */
    select?: PaymentTransactionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentTransactionInclude<ExtArgs> | null
    /**
     * Filter which PaymentTransaction to delete.
     */
    where: PaymentTransactionWhereUniqueInput
  }

  /**
   * PaymentTransaction deleteMany
   */
  export type PaymentTransactionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PaymentTransactions to delete
     */
    where?: PaymentTransactionWhereInput
  }

  /**
   * PaymentTransaction without action
   */
  export type PaymentTransactionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentTransaction
     */
    select?: PaymentTransactionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentTransactionInclude<ExtArgs> | null
  }


  /**
   * Model RefundTransaction
   */

  export type AggregateRefundTransaction = {
    _count: RefundTransactionCountAggregateOutputType | null
    _avg: RefundTransactionAvgAggregateOutputType | null
    _sum: RefundTransactionSumAggregateOutputType | null
    _min: RefundTransactionMinAggregateOutputType | null
    _max: RefundTransactionMaxAggregateOutputType | null
  }

  export type RefundTransactionAvgAggregateOutputType = {
    amount: number | null
  }

  export type RefundTransactionSumAggregateOutputType = {
    amount: bigint | null
  }

  export type RefundTransactionMinAggregateOutputType = {
    id: string | null
    paymentId: string | null
    amount: bigint | null
    reason: string | null
    status: string | null
    processedAt: Date | null
    createdAt: Date | null
  }

  export type RefundTransactionMaxAggregateOutputType = {
    id: string | null
    paymentId: string | null
    amount: bigint | null
    reason: string | null
    status: string | null
    processedAt: Date | null
    createdAt: Date | null
  }

  export type RefundTransactionCountAggregateOutputType = {
    id: number
    paymentId: number
    amount: number
    reason: number
    status: number
    processedAt: number
    createdAt: number
    _all: number
  }


  export type RefundTransactionAvgAggregateInputType = {
    amount?: true
  }

  export type RefundTransactionSumAggregateInputType = {
    amount?: true
  }

  export type RefundTransactionMinAggregateInputType = {
    id?: true
    paymentId?: true
    amount?: true
    reason?: true
    status?: true
    processedAt?: true
    createdAt?: true
  }

  export type RefundTransactionMaxAggregateInputType = {
    id?: true
    paymentId?: true
    amount?: true
    reason?: true
    status?: true
    processedAt?: true
    createdAt?: true
  }

  export type RefundTransactionCountAggregateInputType = {
    id?: true
    paymentId?: true
    amount?: true
    reason?: true
    status?: true
    processedAt?: true
    createdAt?: true
    _all?: true
  }

  export type RefundTransactionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RefundTransaction to aggregate.
     */
    where?: RefundTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RefundTransactions to fetch.
     */
    orderBy?: RefundTransactionOrderByWithRelationInput | RefundTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RefundTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RefundTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RefundTransactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned RefundTransactions
    **/
    _count?: true | RefundTransactionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RefundTransactionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RefundTransactionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RefundTransactionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RefundTransactionMaxAggregateInputType
  }

  export type GetRefundTransactionAggregateType<T extends RefundTransactionAggregateArgs> = {
        [P in keyof T & keyof AggregateRefundTransaction]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRefundTransaction[P]>
      : GetScalarType<T[P], AggregateRefundTransaction[P]>
  }




  export type RefundTransactionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RefundTransactionWhereInput
    orderBy?: RefundTransactionOrderByWithAggregationInput | RefundTransactionOrderByWithAggregationInput[]
    by: RefundTransactionScalarFieldEnum[] | RefundTransactionScalarFieldEnum
    having?: RefundTransactionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RefundTransactionCountAggregateInputType | true
    _avg?: RefundTransactionAvgAggregateInputType
    _sum?: RefundTransactionSumAggregateInputType
    _min?: RefundTransactionMinAggregateInputType
    _max?: RefundTransactionMaxAggregateInputType
  }

  export type RefundTransactionGroupByOutputType = {
    id: string
    paymentId: string
    amount: bigint
    reason: string
    status: string
    processedAt: Date | null
    createdAt: Date
    _count: RefundTransactionCountAggregateOutputType | null
    _avg: RefundTransactionAvgAggregateOutputType | null
    _sum: RefundTransactionSumAggregateOutputType | null
    _min: RefundTransactionMinAggregateOutputType | null
    _max: RefundTransactionMaxAggregateOutputType | null
  }

  type GetRefundTransactionGroupByPayload<T extends RefundTransactionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RefundTransactionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RefundTransactionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RefundTransactionGroupByOutputType[P]>
            : GetScalarType<T[P], RefundTransactionGroupByOutputType[P]>
        }
      >
    >


  export type RefundTransactionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    paymentId?: boolean
    amount?: boolean
    reason?: boolean
    status?: boolean
    processedAt?: boolean
    createdAt?: boolean
    payment?: boolean | PaymentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["refundTransaction"]>

  export type RefundTransactionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    paymentId?: boolean
    amount?: boolean
    reason?: boolean
    status?: boolean
    processedAt?: boolean
    createdAt?: boolean
    payment?: boolean | PaymentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["refundTransaction"]>

  export type RefundTransactionSelectScalar = {
    id?: boolean
    paymentId?: boolean
    amount?: boolean
    reason?: boolean
    status?: boolean
    processedAt?: boolean
    createdAt?: boolean
  }

  export type RefundTransactionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    payment?: boolean | PaymentDefaultArgs<ExtArgs>
  }
  export type RefundTransactionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    payment?: boolean | PaymentDefaultArgs<ExtArgs>
  }

  export type $RefundTransactionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "RefundTransaction"
    objects: {
      payment: Prisma.$PaymentPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      paymentId: string
      amount: bigint
      reason: string
      status: string
      processedAt: Date | null
      createdAt: Date
    }, ExtArgs["result"]["refundTransaction"]>
    composites: {}
  }

  type RefundTransactionGetPayload<S extends boolean | null | undefined | RefundTransactionDefaultArgs> = $Result.GetResult<Prisma.$RefundTransactionPayload, S>

  type RefundTransactionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<RefundTransactionFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: RefundTransactionCountAggregateInputType | true
    }

  export interface RefundTransactionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['RefundTransaction'], meta: { name: 'RefundTransaction' } }
    /**
     * Find zero or one RefundTransaction that matches the filter.
     * @param {RefundTransactionFindUniqueArgs} args - Arguments to find a RefundTransaction
     * @example
     * // Get one RefundTransaction
     * const refundTransaction = await prisma.refundTransaction.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RefundTransactionFindUniqueArgs>(args: SelectSubset<T, RefundTransactionFindUniqueArgs<ExtArgs>>): Prisma__RefundTransactionClient<$Result.GetResult<Prisma.$RefundTransactionPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one RefundTransaction that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {RefundTransactionFindUniqueOrThrowArgs} args - Arguments to find a RefundTransaction
     * @example
     * // Get one RefundTransaction
     * const refundTransaction = await prisma.refundTransaction.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RefundTransactionFindUniqueOrThrowArgs>(args: SelectSubset<T, RefundTransactionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RefundTransactionClient<$Result.GetResult<Prisma.$RefundTransactionPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first RefundTransaction that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefundTransactionFindFirstArgs} args - Arguments to find a RefundTransaction
     * @example
     * // Get one RefundTransaction
     * const refundTransaction = await prisma.refundTransaction.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RefundTransactionFindFirstArgs>(args?: SelectSubset<T, RefundTransactionFindFirstArgs<ExtArgs>>): Prisma__RefundTransactionClient<$Result.GetResult<Prisma.$RefundTransactionPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first RefundTransaction that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefundTransactionFindFirstOrThrowArgs} args - Arguments to find a RefundTransaction
     * @example
     * // Get one RefundTransaction
     * const refundTransaction = await prisma.refundTransaction.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RefundTransactionFindFirstOrThrowArgs>(args?: SelectSubset<T, RefundTransactionFindFirstOrThrowArgs<ExtArgs>>): Prisma__RefundTransactionClient<$Result.GetResult<Prisma.$RefundTransactionPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more RefundTransactions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefundTransactionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RefundTransactions
     * const refundTransactions = await prisma.refundTransaction.findMany()
     * 
     * // Get first 10 RefundTransactions
     * const refundTransactions = await prisma.refundTransaction.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const refundTransactionWithIdOnly = await prisma.refundTransaction.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RefundTransactionFindManyArgs>(args?: SelectSubset<T, RefundTransactionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RefundTransactionPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a RefundTransaction.
     * @param {RefundTransactionCreateArgs} args - Arguments to create a RefundTransaction.
     * @example
     * // Create one RefundTransaction
     * const RefundTransaction = await prisma.refundTransaction.create({
     *   data: {
     *     // ... data to create a RefundTransaction
     *   }
     * })
     * 
     */
    create<T extends RefundTransactionCreateArgs>(args: SelectSubset<T, RefundTransactionCreateArgs<ExtArgs>>): Prisma__RefundTransactionClient<$Result.GetResult<Prisma.$RefundTransactionPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many RefundTransactions.
     * @param {RefundTransactionCreateManyArgs} args - Arguments to create many RefundTransactions.
     * @example
     * // Create many RefundTransactions
     * const refundTransaction = await prisma.refundTransaction.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RefundTransactionCreateManyArgs>(args?: SelectSubset<T, RefundTransactionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many RefundTransactions and returns the data saved in the database.
     * @param {RefundTransactionCreateManyAndReturnArgs} args - Arguments to create many RefundTransactions.
     * @example
     * // Create many RefundTransactions
     * const refundTransaction = await prisma.refundTransaction.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many RefundTransactions and only return the `id`
     * const refundTransactionWithIdOnly = await prisma.refundTransaction.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RefundTransactionCreateManyAndReturnArgs>(args?: SelectSubset<T, RefundTransactionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RefundTransactionPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a RefundTransaction.
     * @param {RefundTransactionDeleteArgs} args - Arguments to delete one RefundTransaction.
     * @example
     * // Delete one RefundTransaction
     * const RefundTransaction = await prisma.refundTransaction.delete({
     *   where: {
     *     // ... filter to delete one RefundTransaction
     *   }
     * })
     * 
     */
    delete<T extends RefundTransactionDeleteArgs>(args: SelectSubset<T, RefundTransactionDeleteArgs<ExtArgs>>): Prisma__RefundTransactionClient<$Result.GetResult<Prisma.$RefundTransactionPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one RefundTransaction.
     * @param {RefundTransactionUpdateArgs} args - Arguments to update one RefundTransaction.
     * @example
     * // Update one RefundTransaction
     * const refundTransaction = await prisma.refundTransaction.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RefundTransactionUpdateArgs>(args: SelectSubset<T, RefundTransactionUpdateArgs<ExtArgs>>): Prisma__RefundTransactionClient<$Result.GetResult<Prisma.$RefundTransactionPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more RefundTransactions.
     * @param {RefundTransactionDeleteManyArgs} args - Arguments to filter RefundTransactions to delete.
     * @example
     * // Delete a few RefundTransactions
     * const { count } = await prisma.refundTransaction.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RefundTransactionDeleteManyArgs>(args?: SelectSubset<T, RefundTransactionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RefundTransactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefundTransactionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RefundTransactions
     * const refundTransaction = await prisma.refundTransaction.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RefundTransactionUpdateManyArgs>(args: SelectSubset<T, RefundTransactionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one RefundTransaction.
     * @param {RefundTransactionUpsertArgs} args - Arguments to update or create a RefundTransaction.
     * @example
     * // Update or create a RefundTransaction
     * const refundTransaction = await prisma.refundTransaction.upsert({
     *   create: {
     *     // ... data to create a RefundTransaction
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RefundTransaction we want to update
     *   }
     * })
     */
    upsert<T extends RefundTransactionUpsertArgs>(args: SelectSubset<T, RefundTransactionUpsertArgs<ExtArgs>>): Prisma__RefundTransactionClient<$Result.GetResult<Prisma.$RefundTransactionPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of RefundTransactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefundTransactionCountArgs} args - Arguments to filter RefundTransactions to count.
     * @example
     * // Count the number of RefundTransactions
     * const count = await prisma.refundTransaction.count({
     *   where: {
     *     // ... the filter for the RefundTransactions we want to count
     *   }
     * })
    **/
    count<T extends RefundTransactionCountArgs>(
      args?: Subset<T, RefundTransactionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RefundTransactionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a RefundTransaction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefundTransactionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RefundTransactionAggregateArgs>(args: Subset<T, RefundTransactionAggregateArgs>): Prisma.PrismaPromise<GetRefundTransactionAggregateType<T>>

    /**
     * Group by RefundTransaction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefundTransactionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RefundTransactionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RefundTransactionGroupByArgs['orderBy'] }
        : { orderBy?: RefundTransactionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RefundTransactionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRefundTransactionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the RefundTransaction model
   */
  readonly fields: RefundTransactionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RefundTransaction.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RefundTransactionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    payment<T extends PaymentDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PaymentDefaultArgs<ExtArgs>>): Prisma__PaymentClient<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the RefundTransaction model
   */ 
  interface RefundTransactionFieldRefs {
    readonly id: FieldRef<"RefundTransaction", 'String'>
    readonly paymentId: FieldRef<"RefundTransaction", 'String'>
    readonly amount: FieldRef<"RefundTransaction", 'BigInt'>
    readonly reason: FieldRef<"RefundTransaction", 'String'>
    readonly status: FieldRef<"RefundTransaction", 'String'>
    readonly processedAt: FieldRef<"RefundTransaction", 'DateTime'>
    readonly createdAt: FieldRef<"RefundTransaction", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * RefundTransaction findUnique
   */
  export type RefundTransactionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefundTransaction
     */
    select?: RefundTransactionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefundTransactionInclude<ExtArgs> | null
    /**
     * Filter, which RefundTransaction to fetch.
     */
    where: RefundTransactionWhereUniqueInput
  }

  /**
   * RefundTransaction findUniqueOrThrow
   */
  export type RefundTransactionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefundTransaction
     */
    select?: RefundTransactionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefundTransactionInclude<ExtArgs> | null
    /**
     * Filter, which RefundTransaction to fetch.
     */
    where: RefundTransactionWhereUniqueInput
  }

  /**
   * RefundTransaction findFirst
   */
  export type RefundTransactionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefundTransaction
     */
    select?: RefundTransactionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefundTransactionInclude<ExtArgs> | null
    /**
     * Filter, which RefundTransaction to fetch.
     */
    where?: RefundTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RefundTransactions to fetch.
     */
    orderBy?: RefundTransactionOrderByWithRelationInput | RefundTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RefundTransactions.
     */
    cursor?: RefundTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RefundTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RefundTransactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RefundTransactions.
     */
    distinct?: RefundTransactionScalarFieldEnum | RefundTransactionScalarFieldEnum[]
  }

  /**
   * RefundTransaction findFirstOrThrow
   */
  export type RefundTransactionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefundTransaction
     */
    select?: RefundTransactionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefundTransactionInclude<ExtArgs> | null
    /**
     * Filter, which RefundTransaction to fetch.
     */
    where?: RefundTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RefundTransactions to fetch.
     */
    orderBy?: RefundTransactionOrderByWithRelationInput | RefundTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RefundTransactions.
     */
    cursor?: RefundTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RefundTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RefundTransactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RefundTransactions.
     */
    distinct?: RefundTransactionScalarFieldEnum | RefundTransactionScalarFieldEnum[]
  }

  /**
   * RefundTransaction findMany
   */
  export type RefundTransactionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefundTransaction
     */
    select?: RefundTransactionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefundTransactionInclude<ExtArgs> | null
    /**
     * Filter, which RefundTransactions to fetch.
     */
    where?: RefundTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RefundTransactions to fetch.
     */
    orderBy?: RefundTransactionOrderByWithRelationInput | RefundTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing RefundTransactions.
     */
    cursor?: RefundTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RefundTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RefundTransactions.
     */
    skip?: number
    distinct?: RefundTransactionScalarFieldEnum | RefundTransactionScalarFieldEnum[]
  }

  /**
   * RefundTransaction create
   */
  export type RefundTransactionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefundTransaction
     */
    select?: RefundTransactionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefundTransactionInclude<ExtArgs> | null
    /**
     * The data needed to create a RefundTransaction.
     */
    data: XOR<RefundTransactionCreateInput, RefundTransactionUncheckedCreateInput>
  }

  /**
   * RefundTransaction createMany
   */
  export type RefundTransactionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many RefundTransactions.
     */
    data: RefundTransactionCreateManyInput | RefundTransactionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * RefundTransaction createManyAndReturn
   */
  export type RefundTransactionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefundTransaction
     */
    select?: RefundTransactionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many RefundTransactions.
     */
    data: RefundTransactionCreateManyInput | RefundTransactionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefundTransactionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * RefundTransaction update
   */
  export type RefundTransactionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefundTransaction
     */
    select?: RefundTransactionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefundTransactionInclude<ExtArgs> | null
    /**
     * The data needed to update a RefundTransaction.
     */
    data: XOR<RefundTransactionUpdateInput, RefundTransactionUncheckedUpdateInput>
    /**
     * Choose, which RefundTransaction to update.
     */
    where: RefundTransactionWhereUniqueInput
  }

  /**
   * RefundTransaction updateMany
   */
  export type RefundTransactionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update RefundTransactions.
     */
    data: XOR<RefundTransactionUpdateManyMutationInput, RefundTransactionUncheckedUpdateManyInput>
    /**
     * Filter which RefundTransactions to update
     */
    where?: RefundTransactionWhereInput
  }

  /**
   * RefundTransaction upsert
   */
  export type RefundTransactionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefundTransaction
     */
    select?: RefundTransactionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefundTransactionInclude<ExtArgs> | null
    /**
     * The filter to search for the RefundTransaction to update in case it exists.
     */
    where: RefundTransactionWhereUniqueInput
    /**
     * In case the RefundTransaction found by the `where` argument doesn't exist, create a new RefundTransaction with this data.
     */
    create: XOR<RefundTransactionCreateInput, RefundTransactionUncheckedCreateInput>
    /**
     * In case the RefundTransaction was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RefundTransactionUpdateInput, RefundTransactionUncheckedUpdateInput>
  }

  /**
   * RefundTransaction delete
   */
  export type RefundTransactionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefundTransaction
     */
    select?: RefundTransactionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefundTransactionInclude<ExtArgs> | null
    /**
     * Filter which RefundTransaction to delete.
     */
    where: RefundTransactionWhereUniqueInput
  }

  /**
   * RefundTransaction deleteMany
   */
  export type RefundTransactionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RefundTransactions to delete
     */
    where?: RefundTransactionWhereInput
  }

  /**
   * RefundTransaction without action
   */
  export type RefundTransactionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefundTransaction
     */
    select?: RefundTransactionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefundTransactionInclude<ExtArgs> | null
  }


  /**
   * Model ManualPaymentSubmission
   */

  export type AggregateManualPaymentSubmission = {
    _count: ManualPaymentSubmissionCountAggregateOutputType | null
    _avg: ManualPaymentSubmissionAvgAggregateOutputType | null
    _sum: ManualPaymentSubmissionSumAggregateOutputType | null
    _min: ManualPaymentSubmissionMinAggregateOutputType | null
    _max: ManualPaymentSubmissionMaxAggregateOutputType | null
  }

  export type ManualPaymentSubmissionAvgAggregateOutputType = {
    amount: number | null
  }

  export type ManualPaymentSubmissionSumAggregateOutputType = {
    amount: bigint | null
  }

  export type ManualPaymentSubmissionMinAggregateOutputType = {
    id: string | null
    paymentId: string | null
    type: $Enums.PaymentTransactionType | null
    method: $Enums.ManualPaymentMethodType | null
    amount: bigint | null
    walletPhone: string | null
    status: string | null
    submittedAt: Date | null
    processedAt: Date | null
    processedBy: string | null
    rejectReason: string | null
  }

  export type ManualPaymentSubmissionMaxAggregateOutputType = {
    id: string | null
    paymentId: string | null
    type: $Enums.PaymentTransactionType | null
    method: $Enums.ManualPaymentMethodType | null
    amount: bigint | null
    walletPhone: string | null
    status: string | null
    submittedAt: Date | null
    processedAt: Date | null
    processedBy: string | null
    rejectReason: string | null
  }

  export type ManualPaymentSubmissionCountAggregateOutputType = {
    id: number
    paymentId: number
    type: number
    method: number
    amount: number
    walletPhone: number
    screenshotUrls: number
    status: number
    submittedAt: number
    processedAt: number
    processedBy: number
    rejectReason: number
    _all: number
  }


  export type ManualPaymentSubmissionAvgAggregateInputType = {
    amount?: true
  }

  export type ManualPaymentSubmissionSumAggregateInputType = {
    amount?: true
  }

  export type ManualPaymentSubmissionMinAggregateInputType = {
    id?: true
    paymentId?: true
    type?: true
    method?: true
    amount?: true
    walletPhone?: true
    status?: true
    submittedAt?: true
    processedAt?: true
    processedBy?: true
    rejectReason?: true
  }

  export type ManualPaymentSubmissionMaxAggregateInputType = {
    id?: true
    paymentId?: true
    type?: true
    method?: true
    amount?: true
    walletPhone?: true
    status?: true
    submittedAt?: true
    processedAt?: true
    processedBy?: true
    rejectReason?: true
  }

  export type ManualPaymentSubmissionCountAggregateInputType = {
    id?: true
    paymentId?: true
    type?: true
    method?: true
    amount?: true
    walletPhone?: true
    screenshotUrls?: true
    status?: true
    submittedAt?: true
    processedAt?: true
    processedBy?: true
    rejectReason?: true
    _all?: true
  }

  export type ManualPaymentSubmissionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ManualPaymentSubmission to aggregate.
     */
    where?: ManualPaymentSubmissionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ManualPaymentSubmissions to fetch.
     */
    orderBy?: ManualPaymentSubmissionOrderByWithRelationInput | ManualPaymentSubmissionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ManualPaymentSubmissionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ManualPaymentSubmissions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ManualPaymentSubmissions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ManualPaymentSubmissions
    **/
    _count?: true | ManualPaymentSubmissionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ManualPaymentSubmissionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ManualPaymentSubmissionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ManualPaymentSubmissionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ManualPaymentSubmissionMaxAggregateInputType
  }

  export type GetManualPaymentSubmissionAggregateType<T extends ManualPaymentSubmissionAggregateArgs> = {
        [P in keyof T & keyof AggregateManualPaymentSubmission]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateManualPaymentSubmission[P]>
      : GetScalarType<T[P], AggregateManualPaymentSubmission[P]>
  }




  export type ManualPaymentSubmissionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ManualPaymentSubmissionWhereInput
    orderBy?: ManualPaymentSubmissionOrderByWithAggregationInput | ManualPaymentSubmissionOrderByWithAggregationInput[]
    by: ManualPaymentSubmissionScalarFieldEnum[] | ManualPaymentSubmissionScalarFieldEnum
    having?: ManualPaymentSubmissionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ManualPaymentSubmissionCountAggregateInputType | true
    _avg?: ManualPaymentSubmissionAvgAggregateInputType
    _sum?: ManualPaymentSubmissionSumAggregateInputType
    _min?: ManualPaymentSubmissionMinAggregateInputType
    _max?: ManualPaymentSubmissionMaxAggregateInputType
  }

  export type ManualPaymentSubmissionGroupByOutputType = {
    id: string
    paymentId: string
    type: $Enums.PaymentTransactionType
    method: $Enums.ManualPaymentMethodType
    amount: bigint
    walletPhone: string | null
    screenshotUrls: string[]
    status: string
    submittedAt: Date
    processedAt: Date | null
    processedBy: string | null
    rejectReason: string | null
    _count: ManualPaymentSubmissionCountAggregateOutputType | null
    _avg: ManualPaymentSubmissionAvgAggregateOutputType | null
    _sum: ManualPaymentSubmissionSumAggregateOutputType | null
    _min: ManualPaymentSubmissionMinAggregateOutputType | null
    _max: ManualPaymentSubmissionMaxAggregateOutputType | null
  }

  type GetManualPaymentSubmissionGroupByPayload<T extends ManualPaymentSubmissionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ManualPaymentSubmissionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ManualPaymentSubmissionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ManualPaymentSubmissionGroupByOutputType[P]>
            : GetScalarType<T[P], ManualPaymentSubmissionGroupByOutputType[P]>
        }
      >
    >


  export type ManualPaymentSubmissionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    paymentId?: boolean
    type?: boolean
    method?: boolean
    amount?: boolean
    walletPhone?: boolean
    screenshotUrls?: boolean
    status?: boolean
    submittedAt?: boolean
    processedAt?: boolean
    processedBy?: boolean
    rejectReason?: boolean
    payment?: boolean | PaymentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["manualPaymentSubmission"]>

  export type ManualPaymentSubmissionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    paymentId?: boolean
    type?: boolean
    method?: boolean
    amount?: boolean
    walletPhone?: boolean
    screenshotUrls?: boolean
    status?: boolean
    submittedAt?: boolean
    processedAt?: boolean
    processedBy?: boolean
    rejectReason?: boolean
    payment?: boolean | PaymentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["manualPaymentSubmission"]>

  export type ManualPaymentSubmissionSelectScalar = {
    id?: boolean
    paymentId?: boolean
    type?: boolean
    method?: boolean
    amount?: boolean
    walletPhone?: boolean
    screenshotUrls?: boolean
    status?: boolean
    submittedAt?: boolean
    processedAt?: boolean
    processedBy?: boolean
    rejectReason?: boolean
  }

  export type ManualPaymentSubmissionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    payment?: boolean | PaymentDefaultArgs<ExtArgs>
  }
  export type ManualPaymentSubmissionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    payment?: boolean | PaymentDefaultArgs<ExtArgs>
  }

  export type $ManualPaymentSubmissionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ManualPaymentSubmission"
    objects: {
      payment: Prisma.$PaymentPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      paymentId: string
      type: $Enums.PaymentTransactionType
      method: $Enums.ManualPaymentMethodType
      amount: bigint
      walletPhone: string | null
      screenshotUrls: string[]
      status: string
      submittedAt: Date
      processedAt: Date | null
      processedBy: string | null
      rejectReason: string | null
    }, ExtArgs["result"]["manualPaymentSubmission"]>
    composites: {}
  }

  type ManualPaymentSubmissionGetPayload<S extends boolean | null | undefined | ManualPaymentSubmissionDefaultArgs> = $Result.GetResult<Prisma.$ManualPaymentSubmissionPayload, S>

  type ManualPaymentSubmissionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ManualPaymentSubmissionFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ManualPaymentSubmissionCountAggregateInputType | true
    }

  export interface ManualPaymentSubmissionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ManualPaymentSubmission'], meta: { name: 'ManualPaymentSubmission' } }
    /**
     * Find zero or one ManualPaymentSubmission that matches the filter.
     * @param {ManualPaymentSubmissionFindUniqueArgs} args - Arguments to find a ManualPaymentSubmission
     * @example
     * // Get one ManualPaymentSubmission
     * const manualPaymentSubmission = await prisma.manualPaymentSubmission.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ManualPaymentSubmissionFindUniqueArgs>(args: SelectSubset<T, ManualPaymentSubmissionFindUniqueArgs<ExtArgs>>): Prisma__ManualPaymentSubmissionClient<$Result.GetResult<Prisma.$ManualPaymentSubmissionPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one ManualPaymentSubmission that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ManualPaymentSubmissionFindUniqueOrThrowArgs} args - Arguments to find a ManualPaymentSubmission
     * @example
     * // Get one ManualPaymentSubmission
     * const manualPaymentSubmission = await prisma.manualPaymentSubmission.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ManualPaymentSubmissionFindUniqueOrThrowArgs>(args: SelectSubset<T, ManualPaymentSubmissionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ManualPaymentSubmissionClient<$Result.GetResult<Prisma.$ManualPaymentSubmissionPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first ManualPaymentSubmission that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ManualPaymentSubmissionFindFirstArgs} args - Arguments to find a ManualPaymentSubmission
     * @example
     * // Get one ManualPaymentSubmission
     * const manualPaymentSubmission = await prisma.manualPaymentSubmission.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ManualPaymentSubmissionFindFirstArgs>(args?: SelectSubset<T, ManualPaymentSubmissionFindFirstArgs<ExtArgs>>): Prisma__ManualPaymentSubmissionClient<$Result.GetResult<Prisma.$ManualPaymentSubmissionPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first ManualPaymentSubmission that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ManualPaymentSubmissionFindFirstOrThrowArgs} args - Arguments to find a ManualPaymentSubmission
     * @example
     * // Get one ManualPaymentSubmission
     * const manualPaymentSubmission = await prisma.manualPaymentSubmission.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ManualPaymentSubmissionFindFirstOrThrowArgs>(args?: SelectSubset<T, ManualPaymentSubmissionFindFirstOrThrowArgs<ExtArgs>>): Prisma__ManualPaymentSubmissionClient<$Result.GetResult<Prisma.$ManualPaymentSubmissionPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more ManualPaymentSubmissions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ManualPaymentSubmissionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ManualPaymentSubmissions
     * const manualPaymentSubmissions = await prisma.manualPaymentSubmission.findMany()
     * 
     * // Get first 10 ManualPaymentSubmissions
     * const manualPaymentSubmissions = await prisma.manualPaymentSubmission.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const manualPaymentSubmissionWithIdOnly = await prisma.manualPaymentSubmission.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ManualPaymentSubmissionFindManyArgs>(args?: SelectSubset<T, ManualPaymentSubmissionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ManualPaymentSubmissionPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a ManualPaymentSubmission.
     * @param {ManualPaymentSubmissionCreateArgs} args - Arguments to create a ManualPaymentSubmission.
     * @example
     * // Create one ManualPaymentSubmission
     * const ManualPaymentSubmission = await prisma.manualPaymentSubmission.create({
     *   data: {
     *     // ... data to create a ManualPaymentSubmission
     *   }
     * })
     * 
     */
    create<T extends ManualPaymentSubmissionCreateArgs>(args: SelectSubset<T, ManualPaymentSubmissionCreateArgs<ExtArgs>>): Prisma__ManualPaymentSubmissionClient<$Result.GetResult<Prisma.$ManualPaymentSubmissionPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many ManualPaymentSubmissions.
     * @param {ManualPaymentSubmissionCreateManyArgs} args - Arguments to create many ManualPaymentSubmissions.
     * @example
     * // Create many ManualPaymentSubmissions
     * const manualPaymentSubmission = await prisma.manualPaymentSubmission.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ManualPaymentSubmissionCreateManyArgs>(args?: SelectSubset<T, ManualPaymentSubmissionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ManualPaymentSubmissions and returns the data saved in the database.
     * @param {ManualPaymentSubmissionCreateManyAndReturnArgs} args - Arguments to create many ManualPaymentSubmissions.
     * @example
     * // Create many ManualPaymentSubmissions
     * const manualPaymentSubmission = await prisma.manualPaymentSubmission.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ManualPaymentSubmissions and only return the `id`
     * const manualPaymentSubmissionWithIdOnly = await prisma.manualPaymentSubmission.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ManualPaymentSubmissionCreateManyAndReturnArgs>(args?: SelectSubset<T, ManualPaymentSubmissionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ManualPaymentSubmissionPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a ManualPaymentSubmission.
     * @param {ManualPaymentSubmissionDeleteArgs} args - Arguments to delete one ManualPaymentSubmission.
     * @example
     * // Delete one ManualPaymentSubmission
     * const ManualPaymentSubmission = await prisma.manualPaymentSubmission.delete({
     *   where: {
     *     // ... filter to delete one ManualPaymentSubmission
     *   }
     * })
     * 
     */
    delete<T extends ManualPaymentSubmissionDeleteArgs>(args: SelectSubset<T, ManualPaymentSubmissionDeleteArgs<ExtArgs>>): Prisma__ManualPaymentSubmissionClient<$Result.GetResult<Prisma.$ManualPaymentSubmissionPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one ManualPaymentSubmission.
     * @param {ManualPaymentSubmissionUpdateArgs} args - Arguments to update one ManualPaymentSubmission.
     * @example
     * // Update one ManualPaymentSubmission
     * const manualPaymentSubmission = await prisma.manualPaymentSubmission.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ManualPaymentSubmissionUpdateArgs>(args: SelectSubset<T, ManualPaymentSubmissionUpdateArgs<ExtArgs>>): Prisma__ManualPaymentSubmissionClient<$Result.GetResult<Prisma.$ManualPaymentSubmissionPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more ManualPaymentSubmissions.
     * @param {ManualPaymentSubmissionDeleteManyArgs} args - Arguments to filter ManualPaymentSubmissions to delete.
     * @example
     * // Delete a few ManualPaymentSubmissions
     * const { count } = await prisma.manualPaymentSubmission.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ManualPaymentSubmissionDeleteManyArgs>(args?: SelectSubset<T, ManualPaymentSubmissionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ManualPaymentSubmissions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ManualPaymentSubmissionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ManualPaymentSubmissions
     * const manualPaymentSubmission = await prisma.manualPaymentSubmission.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ManualPaymentSubmissionUpdateManyArgs>(args: SelectSubset<T, ManualPaymentSubmissionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one ManualPaymentSubmission.
     * @param {ManualPaymentSubmissionUpsertArgs} args - Arguments to update or create a ManualPaymentSubmission.
     * @example
     * // Update or create a ManualPaymentSubmission
     * const manualPaymentSubmission = await prisma.manualPaymentSubmission.upsert({
     *   create: {
     *     // ... data to create a ManualPaymentSubmission
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ManualPaymentSubmission we want to update
     *   }
     * })
     */
    upsert<T extends ManualPaymentSubmissionUpsertArgs>(args: SelectSubset<T, ManualPaymentSubmissionUpsertArgs<ExtArgs>>): Prisma__ManualPaymentSubmissionClient<$Result.GetResult<Prisma.$ManualPaymentSubmissionPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of ManualPaymentSubmissions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ManualPaymentSubmissionCountArgs} args - Arguments to filter ManualPaymentSubmissions to count.
     * @example
     * // Count the number of ManualPaymentSubmissions
     * const count = await prisma.manualPaymentSubmission.count({
     *   where: {
     *     // ... the filter for the ManualPaymentSubmissions we want to count
     *   }
     * })
    **/
    count<T extends ManualPaymentSubmissionCountArgs>(
      args?: Subset<T, ManualPaymentSubmissionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ManualPaymentSubmissionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ManualPaymentSubmission.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ManualPaymentSubmissionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ManualPaymentSubmissionAggregateArgs>(args: Subset<T, ManualPaymentSubmissionAggregateArgs>): Prisma.PrismaPromise<GetManualPaymentSubmissionAggregateType<T>>

    /**
     * Group by ManualPaymentSubmission.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ManualPaymentSubmissionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ManualPaymentSubmissionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ManualPaymentSubmissionGroupByArgs['orderBy'] }
        : { orderBy?: ManualPaymentSubmissionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ManualPaymentSubmissionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetManualPaymentSubmissionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ManualPaymentSubmission model
   */
  readonly fields: ManualPaymentSubmissionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ManualPaymentSubmission.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ManualPaymentSubmissionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    payment<T extends PaymentDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PaymentDefaultArgs<ExtArgs>>): Prisma__PaymentClient<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ManualPaymentSubmission model
   */ 
  interface ManualPaymentSubmissionFieldRefs {
    readonly id: FieldRef<"ManualPaymentSubmission", 'String'>
    readonly paymentId: FieldRef<"ManualPaymentSubmission", 'String'>
    readonly type: FieldRef<"ManualPaymentSubmission", 'PaymentTransactionType'>
    readonly method: FieldRef<"ManualPaymentSubmission", 'ManualPaymentMethodType'>
    readonly amount: FieldRef<"ManualPaymentSubmission", 'BigInt'>
    readonly walletPhone: FieldRef<"ManualPaymentSubmission", 'String'>
    readonly screenshotUrls: FieldRef<"ManualPaymentSubmission", 'String[]'>
    readonly status: FieldRef<"ManualPaymentSubmission", 'String'>
    readonly submittedAt: FieldRef<"ManualPaymentSubmission", 'DateTime'>
    readonly processedAt: FieldRef<"ManualPaymentSubmission", 'DateTime'>
    readonly processedBy: FieldRef<"ManualPaymentSubmission", 'String'>
    readonly rejectReason: FieldRef<"ManualPaymentSubmission", 'String'>
  }
    

  // Custom InputTypes
  /**
   * ManualPaymentSubmission findUnique
   */
  export type ManualPaymentSubmissionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManualPaymentSubmission
     */
    select?: ManualPaymentSubmissionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManualPaymentSubmissionInclude<ExtArgs> | null
    /**
     * Filter, which ManualPaymentSubmission to fetch.
     */
    where: ManualPaymentSubmissionWhereUniqueInput
  }

  /**
   * ManualPaymentSubmission findUniqueOrThrow
   */
  export type ManualPaymentSubmissionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManualPaymentSubmission
     */
    select?: ManualPaymentSubmissionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManualPaymentSubmissionInclude<ExtArgs> | null
    /**
     * Filter, which ManualPaymentSubmission to fetch.
     */
    where: ManualPaymentSubmissionWhereUniqueInput
  }

  /**
   * ManualPaymentSubmission findFirst
   */
  export type ManualPaymentSubmissionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManualPaymentSubmission
     */
    select?: ManualPaymentSubmissionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManualPaymentSubmissionInclude<ExtArgs> | null
    /**
     * Filter, which ManualPaymentSubmission to fetch.
     */
    where?: ManualPaymentSubmissionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ManualPaymentSubmissions to fetch.
     */
    orderBy?: ManualPaymentSubmissionOrderByWithRelationInput | ManualPaymentSubmissionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ManualPaymentSubmissions.
     */
    cursor?: ManualPaymentSubmissionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ManualPaymentSubmissions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ManualPaymentSubmissions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ManualPaymentSubmissions.
     */
    distinct?: ManualPaymentSubmissionScalarFieldEnum | ManualPaymentSubmissionScalarFieldEnum[]
  }

  /**
   * ManualPaymentSubmission findFirstOrThrow
   */
  export type ManualPaymentSubmissionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManualPaymentSubmission
     */
    select?: ManualPaymentSubmissionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManualPaymentSubmissionInclude<ExtArgs> | null
    /**
     * Filter, which ManualPaymentSubmission to fetch.
     */
    where?: ManualPaymentSubmissionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ManualPaymentSubmissions to fetch.
     */
    orderBy?: ManualPaymentSubmissionOrderByWithRelationInput | ManualPaymentSubmissionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ManualPaymentSubmissions.
     */
    cursor?: ManualPaymentSubmissionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ManualPaymentSubmissions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ManualPaymentSubmissions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ManualPaymentSubmissions.
     */
    distinct?: ManualPaymentSubmissionScalarFieldEnum | ManualPaymentSubmissionScalarFieldEnum[]
  }

  /**
   * ManualPaymentSubmission findMany
   */
  export type ManualPaymentSubmissionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManualPaymentSubmission
     */
    select?: ManualPaymentSubmissionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManualPaymentSubmissionInclude<ExtArgs> | null
    /**
     * Filter, which ManualPaymentSubmissions to fetch.
     */
    where?: ManualPaymentSubmissionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ManualPaymentSubmissions to fetch.
     */
    orderBy?: ManualPaymentSubmissionOrderByWithRelationInput | ManualPaymentSubmissionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ManualPaymentSubmissions.
     */
    cursor?: ManualPaymentSubmissionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ManualPaymentSubmissions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ManualPaymentSubmissions.
     */
    skip?: number
    distinct?: ManualPaymentSubmissionScalarFieldEnum | ManualPaymentSubmissionScalarFieldEnum[]
  }

  /**
   * ManualPaymentSubmission create
   */
  export type ManualPaymentSubmissionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManualPaymentSubmission
     */
    select?: ManualPaymentSubmissionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManualPaymentSubmissionInclude<ExtArgs> | null
    /**
     * The data needed to create a ManualPaymentSubmission.
     */
    data: XOR<ManualPaymentSubmissionCreateInput, ManualPaymentSubmissionUncheckedCreateInput>
  }

  /**
   * ManualPaymentSubmission createMany
   */
  export type ManualPaymentSubmissionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ManualPaymentSubmissions.
     */
    data: ManualPaymentSubmissionCreateManyInput | ManualPaymentSubmissionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ManualPaymentSubmission createManyAndReturn
   */
  export type ManualPaymentSubmissionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManualPaymentSubmission
     */
    select?: ManualPaymentSubmissionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many ManualPaymentSubmissions.
     */
    data: ManualPaymentSubmissionCreateManyInput | ManualPaymentSubmissionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManualPaymentSubmissionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ManualPaymentSubmission update
   */
  export type ManualPaymentSubmissionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManualPaymentSubmission
     */
    select?: ManualPaymentSubmissionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManualPaymentSubmissionInclude<ExtArgs> | null
    /**
     * The data needed to update a ManualPaymentSubmission.
     */
    data: XOR<ManualPaymentSubmissionUpdateInput, ManualPaymentSubmissionUncheckedUpdateInput>
    /**
     * Choose, which ManualPaymentSubmission to update.
     */
    where: ManualPaymentSubmissionWhereUniqueInput
  }

  /**
   * ManualPaymentSubmission updateMany
   */
  export type ManualPaymentSubmissionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ManualPaymentSubmissions.
     */
    data: XOR<ManualPaymentSubmissionUpdateManyMutationInput, ManualPaymentSubmissionUncheckedUpdateManyInput>
    /**
     * Filter which ManualPaymentSubmissions to update
     */
    where?: ManualPaymentSubmissionWhereInput
  }

  /**
   * ManualPaymentSubmission upsert
   */
  export type ManualPaymentSubmissionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManualPaymentSubmission
     */
    select?: ManualPaymentSubmissionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManualPaymentSubmissionInclude<ExtArgs> | null
    /**
     * The filter to search for the ManualPaymentSubmission to update in case it exists.
     */
    where: ManualPaymentSubmissionWhereUniqueInput
    /**
     * In case the ManualPaymentSubmission found by the `where` argument doesn't exist, create a new ManualPaymentSubmission with this data.
     */
    create: XOR<ManualPaymentSubmissionCreateInput, ManualPaymentSubmissionUncheckedCreateInput>
    /**
     * In case the ManualPaymentSubmission was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ManualPaymentSubmissionUpdateInput, ManualPaymentSubmissionUncheckedUpdateInput>
  }

  /**
   * ManualPaymentSubmission delete
   */
  export type ManualPaymentSubmissionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManualPaymentSubmission
     */
    select?: ManualPaymentSubmissionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManualPaymentSubmissionInclude<ExtArgs> | null
    /**
     * Filter which ManualPaymentSubmission to delete.
     */
    where: ManualPaymentSubmissionWhereUniqueInput
  }

  /**
   * ManualPaymentSubmission deleteMany
   */
  export type ManualPaymentSubmissionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ManualPaymentSubmissions to delete
     */
    where?: ManualPaymentSubmissionWhereInput
  }

  /**
   * ManualPaymentSubmission without action
   */
  export type ManualPaymentSubmissionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManualPaymentSubmission
     */
    select?: ManualPaymentSubmissionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManualPaymentSubmissionInclude<ExtArgs> | null
  }


  /**
   * Model PaymentAuditEntry
   */

  export type AggregatePaymentAuditEntry = {
    _count: PaymentAuditEntryCountAggregateOutputType | null
    _min: PaymentAuditEntryMinAggregateOutputType | null
    _max: PaymentAuditEntryMaxAggregateOutputType | null
  }

  export type PaymentAuditEntryMinAggregateOutputType = {
    id: string | null
    paymentId: string | null
    action: $Enums.PaymentAuditActionType | null
    details: string | null
    actorId: string | null
    occurredAt: Date | null
  }

  export type PaymentAuditEntryMaxAggregateOutputType = {
    id: string | null
    paymentId: string | null
    action: $Enums.PaymentAuditActionType | null
    details: string | null
    actorId: string | null
    occurredAt: Date | null
  }

  export type PaymentAuditEntryCountAggregateOutputType = {
    id: number
    paymentId: number
    action: number
    details: number
    actorId: number
    occurredAt: number
    _all: number
  }


  export type PaymentAuditEntryMinAggregateInputType = {
    id?: true
    paymentId?: true
    action?: true
    details?: true
    actorId?: true
    occurredAt?: true
  }

  export type PaymentAuditEntryMaxAggregateInputType = {
    id?: true
    paymentId?: true
    action?: true
    details?: true
    actorId?: true
    occurredAt?: true
  }

  export type PaymentAuditEntryCountAggregateInputType = {
    id?: true
    paymentId?: true
    action?: true
    details?: true
    actorId?: true
    occurredAt?: true
    _all?: true
  }

  export type PaymentAuditEntryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PaymentAuditEntry to aggregate.
     */
    where?: PaymentAuditEntryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PaymentAuditEntries to fetch.
     */
    orderBy?: PaymentAuditEntryOrderByWithRelationInput | PaymentAuditEntryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PaymentAuditEntryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PaymentAuditEntries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PaymentAuditEntries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PaymentAuditEntries
    **/
    _count?: true | PaymentAuditEntryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PaymentAuditEntryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PaymentAuditEntryMaxAggregateInputType
  }

  export type GetPaymentAuditEntryAggregateType<T extends PaymentAuditEntryAggregateArgs> = {
        [P in keyof T & keyof AggregatePaymentAuditEntry]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePaymentAuditEntry[P]>
      : GetScalarType<T[P], AggregatePaymentAuditEntry[P]>
  }




  export type PaymentAuditEntryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PaymentAuditEntryWhereInput
    orderBy?: PaymentAuditEntryOrderByWithAggregationInput | PaymentAuditEntryOrderByWithAggregationInput[]
    by: PaymentAuditEntryScalarFieldEnum[] | PaymentAuditEntryScalarFieldEnum
    having?: PaymentAuditEntryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PaymentAuditEntryCountAggregateInputType | true
    _min?: PaymentAuditEntryMinAggregateInputType
    _max?: PaymentAuditEntryMaxAggregateInputType
  }

  export type PaymentAuditEntryGroupByOutputType = {
    id: string
    paymentId: string
    action: $Enums.PaymentAuditActionType
    details: string
    actorId: string | null
    occurredAt: Date
    _count: PaymentAuditEntryCountAggregateOutputType | null
    _min: PaymentAuditEntryMinAggregateOutputType | null
    _max: PaymentAuditEntryMaxAggregateOutputType | null
  }

  type GetPaymentAuditEntryGroupByPayload<T extends PaymentAuditEntryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PaymentAuditEntryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PaymentAuditEntryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PaymentAuditEntryGroupByOutputType[P]>
            : GetScalarType<T[P], PaymentAuditEntryGroupByOutputType[P]>
        }
      >
    >


  export type PaymentAuditEntrySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    paymentId?: boolean
    action?: boolean
    details?: boolean
    actorId?: boolean
    occurredAt?: boolean
    payment?: boolean | PaymentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["paymentAuditEntry"]>

  export type PaymentAuditEntrySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    paymentId?: boolean
    action?: boolean
    details?: boolean
    actorId?: boolean
    occurredAt?: boolean
    payment?: boolean | PaymentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["paymentAuditEntry"]>

  export type PaymentAuditEntrySelectScalar = {
    id?: boolean
    paymentId?: boolean
    action?: boolean
    details?: boolean
    actorId?: boolean
    occurredAt?: boolean
  }

  export type PaymentAuditEntryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    payment?: boolean | PaymentDefaultArgs<ExtArgs>
  }
  export type PaymentAuditEntryIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    payment?: boolean | PaymentDefaultArgs<ExtArgs>
  }

  export type $PaymentAuditEntryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PaymentAuditEntry"
    objects: {
      payment: Prisma.$PaymentPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      paymentId: string
      action: $Enums.PaymentAuditActionType
      details: string
      actorId: string | null
      occurredAt: Date
    }, ExtArgs["result"]["paymentAuditEntry"]>
    composites: {}
  }

  type PaymentAuditEntryGetPayload<S extends boolean | null | undefined | PaymentAuditEntryDefaultArgs> = $Result.GetResult<Prisma.$PaymentAuditEntryPayload, S>

  type PaymentAuditEntryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<PaymentAuditEntryFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: PaymentAuditEntryCountAggregateInputType | true
    }

  export interface PaymentAuditEntryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PaymentAuditEntry'], meta: { name: 'PaymentAuditEntry' } }
    /**
     * Find zero or one PaymentAuditEntry that matches the filter.
     * @param {PaymentAuditEntryFindUniqueArgs} args - Arguments to find a PaymentAuditEntry
     * @example
     * // Get one PaymentAuditEntry
     * const paymentAuditEntry = await prisma.paymentAuditEntry.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PaymentAuditEntryFindUniqueArgs>(args: SelectSubset<T, PaymentAuditEntryFindUniqueArgs<ExtArgs>>): Prisma__PaymentAuditEntryClient<$Result.GetResult<Prisma.$PaymentAuditEntryPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one PaymentAuditEntry that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {PaymentAuditEntryFindUniqueOrThrowArgs} args - Arguments to find a PaymentAuditEntry
     * @example
     * // Get one PaymentAuditEntry
     * const paymentAuditEntry = await prisma.paymentAuditEntry.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PaymentAuditEntryFindUniqueOrThrowArgs>(args: SelectSubset<T, PaymentAuditEntryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PaymentAuditEntryClient<$Result.GetResult<Prisma.$PaymentAuditEntryPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first PaymentAuditEntry that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentAuditEntryFindFirstArgs} args - Arguments to find a PaymentAuditEntry
     * @example
     * // Get one PaymentAuditEntry
     * const paymentAuditEntry = await prisma.paymentAuditEntry.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PaymentAuditEntryFindFirstArgs>(args?: SelectSubset<T, PaymentAuditEntryFindFirstArgs<ExtArgs>>): Prisma__PaymentAuditEntryClient<$Result.GetResult<Prisma.$PaymentAuditEntryPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first PaymentAuditEntry that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentAuditEntryFindFirstOrThrowArgs} args - Arguments to find a PaymentAuditEntry
     * @example
     * // Get one PaymentAuditEntry
     * const paymentAuditEntry = await prisma.paymentAuditEntry.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PaymentAuditEntryFindFirstOrThrowArgs>(args?: SelectSubset<T, PaymentAuditEntryFindFirstOrThrowArgs<ExtArgs>>): Prisma__PaymentAuditEntryClient<$Result.GetResult<Prisma.$PaymentAuditEntryPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more PaymentAuditEntries that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentAuditEntryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PaymentAuditEntries
     * const paymentAuditEntries = await prisma.paymentAuditEntry.findMany()
     * 
     * // Get first 10 PaymentAuditEntries
     * const paymentAuditEntries = await prisma.paymentAuditEntry.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const paymentAuditEntryWithIdOnly = await prisma.paymentAuditEntry.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PaymentAuditEntryFindManyArgs>(args?: SelectSubset<T, PaymentAuditEntryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentAuditEntryPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a PaymentAuditEntry.
     * @param {PaymentAuditEntryCreateArgs} args - Arguments to create a PaymentAuditEntry.
     * @example
     * // Create one PaymentAuditEntry
     * const PaymentAuditEntry = await prisma.paymentAuditEntry.create({
     *   data: {
     *     // ... data to create a PaymentAuditEntry
     *   }
     * })
     * 
     */
    create<T extends PaymentAuditEntryCreateArgs>(args: SelectSubset<T, PaymentAuditEntryCreateArgs<ExtArgs>>): Prisma__PaymentAuditEntryClient<$Result.GetResult<Prisma.$PaymentAuditEntryPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many PaymentAuditEntries.
     * @param {PaymentAuditEntryCreateManyArgs} args - Arguments to create many PaymentAuditEntries.
     * @example
     * // Create many PaymentAuditEntries
     * const paymentAuditEntry = await prisma.paymentAuditEntry.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PaymentAuditEntryCreateManyArgs>(args?: SelectSubset<T, PaymentAuditEntryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PaymentAuditEntries and returns the data saved in the database.
     * @param {PaymentAuditEntryCreateManyAndReturnArgs} args - Arguments to create many PaymentAuditEntries.
     * @example
     * // Create many PaymentAuditEntries
     * const paymentAuditEntry = await prisma.paymentAuditEntry.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PaymentAuditEntries and only return the `id`
     * const paymentAuditEntryWithIdOnly = await prisma.paymentAuditEntry.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PaymentAuditEntryCreateManyAndReturnArgs>(args?: SelectSubset<T, PaymentAuditEntryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentAuditEntryPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a PaymentAuditEntry.
     * @param {PaymentAuditEntryDeleteArgs} args - Arguments to delete one PaymentAuditEntry.
     * @example
     * // Delete one PaymentAuditEntry
     * const PaymentAuditEntry = await prisma.paymentAuditEntry.delete({
     *   where: {
     *     // ... filter to delete one PaymentAuditEntry
     *   }
     * })
     * 
     */
    delete<T extends PaymentAuditEntryDeleteArgs>(args: SelectSubset<T, PaymentAuditEntryDeleteArgs<ExtArgs>>): Prisma__PaymentAuditEntryClient<$Result.GetResult<Prisma.$PaymentAuditEntryPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one PaymentAuditEntry.
     * @param {PaymentAuditEntryUpdateArgs} args - Arguments to update one PaymentAuditEntry.
     * @example
     * // Update one PaymentAuditEntry
     * const paymentAuditEntry = await prisma.paymentAuditEntry.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PaymentAuditEntryUpdateArgs>(args: SelectSubset<T, PaymentAuditEntryUpdateArgs<ExtArgs>>): Prisma__PaymentAuditEntryClient<$Result.GetResult<Prisma.$PaymentAuditEntryPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more PaymentAuditEntries.
     * @param {PaymentAuditEntryDeleteManyArgs} args - Arguments to filter PaymentAuditEntries to delete.
     * @example
     * // Delete a few PaymentAuditEntries
     * const { count } = await prisma.paymentAuditEntry.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PaymentAuditEntryDeleteManyArgs>(args?: SelectSubset<T, PaymentAuditEntryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PaymentAuditEntries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentAuditEntryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PaymentAuditEntries
     * const paymentAuditEntry = await prisma.paymentAuditEntry.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PaymentAuditEntryUpdateManyArgs>(args: SelectSubset<T, PaymentAuditEntryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one PaymentAuditEntry.
     * @param {PaymentAuditEntryUpsertArgs} args - Arguments to update or create a PaymentAuditEntry.
     * @example
     * // Update or create a PaymentAuditEntry
     * const paymentAuditEntry = await prisma.paymentAuditEntry.upsert({
     *   create: {
     *     // ... data to create a PaymentAuditEntry
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PaymentAuditEntry we want to update
     *   }
     * })
     */
    upsert<T extends PaymentAuditEntryUpsertArgs>(args: SelectSubset<T, PaymentAuditEntryUpsertArgs<ExtArgs>>): Prisma__PaymentAuditEntryClient<$Result.GetResult<Prisma.$PaymentAuditEntryPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of PaymentAuditEntries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentAuditEntryCountArgs} args - Arguments to filter PaymentAuditEntries to count.
     * @example
     * // Count the number of PaymentAuditEntries
     * const count = await prisma.paymentAuditEntry.count({
     *   where: {
     *     // ... the filter for the PaymentAuditEntries we want to count
     *   }
     * })
    **/
    count<T extends PaymentAuditEntryCountArgs>(
      args?: Subset<T, PaymentAuditEntryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PaymentAuditEntryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PaymentAuditEntry.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentAuditEntryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PaymentAuditEntryAggregateArgs>(args: Subset<T, PaymentAuditEntryAggregateArgs>): Prisma.PrismaPromise<GetPaymentAuditEntryAggregateType<T>>

    /**
     * Group by PaymentAuditEntry.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentAuditEntryGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PaymentAuditEntryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PaymentAuditEntryGroupByArgs['orderBy'] }
        : { orderBy?: PaymentAuditEntryGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PaymentAuditEntryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPaymentAuditEntryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PaymentAuditEntry model
   */
  readonly fields: PaymentAuditEntryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PaymentAuditEntry.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PaymentAuditEntryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    payment<T extends PaymentDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PaymentDefaultArgs<ExtArgs>>): Prisma__PaymentClient<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PaymentAuditEntry model
   */ 
  interface PaymentAuditEntryFieldRefs {
    readonly id: FieldRef<"PaymentAuditEntry", 'String'>
    readonly paymentId: FieldRef<"PaymentAuditEntry", 'String'>
    readonly action: FieldRef<"PaymentAuditEntry", 'PaymentAuditActionType'>
    readonly details: FieldRef<"PaymentAuditEntry", 'String'>
    readonly actorId: FieldRef<"PaymentAuditEntry", 'String'>
    readonly occurredAt: FieldRef<"PaymentAuditEntry", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PaymentAuditEntry findUnique
   */
  export type PaymentAuditEntryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAuditEntry
     */
    select?: PaymentAuditEntrySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAuditEntryInclude<ExtArgs> | null
    /**
     * Filter, which PaymentAuditEntry to fetch.
     */
    where: PaymentAuditEntryWhereUniqueInput
  }

  /**
   * PaymentAuditEntry findUniqueOrThrow
   */
  export type PaymentAuditEntryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAuditEntry
     */
    select?: PaymentAuditEntrySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAuditEntryInclude<ExtArgs> | null
    /**
     * Filter, which PaymentAuditEntry to fetch.
     */
    where: PaymentAuditEntryWhereUniqueInput
  }

  /**
   * PaymentAuditEntry findFirst
   */
  export type PaymentAuditEntryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAuditEntry
     */
    select?: PaymentAuditEntrySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAuditEntryInclude<ExtArgs> | null
    /**
     * Filter, which PaymentAuditEntry to fetch.
     */
    where?: PaymentAuditEntryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PaymentAuditEntries to fetch.
     */
    orderBy?: PaymentAuditEntryOrderByWithRelationInput | PaymentAuditEntryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PaymentAuditEntries.
     */
    cursor?: PaymentAuditEntryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PaymentAuditEntries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PaymentAuditEntries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PaymentAuditEntries.
     */
    distinct?: PaymentAuditEntryScalarFieldEnum | PaymentAuditEntryScalarFieldEnum[]
  }

  /**
   * PaymentAuditEntry findFirstOrThrow
   */
  export type PaymentAuditEntryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAuditEntry
     */
    select?: PaymentAuditEntrySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAuditEntryInclude<ExtArgs> | null
    /**
     * Filter, which PaymentAuditEntry to fetch.
     */
    where?: PaymentAuditEntryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PaymentAuditEntries to fetch.
     */
    orderBy?: PaymentAuditEntryOrderByWithRelationInput | PaymentAuditEntryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PaymentAuditEntries.
     */
    cursor?: PaymentAuditEntryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PaymentAuditEntries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PaymentAuditEntries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PaymentAuditEntries.
     */
    distinct?: PaymentAuditEntryScalarFieldEnum | PaymentAuditEntryScalarFieldEnum[]
  }

  /**
   * PaymentAuditEntry findMany
   */
  export type PaymentAuditEntryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAuditEntry
     */
    select?: PaymentAuditEntrySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAuditEntryInclude<ExtArgs> | null
    /**
     * Filter, which PaymentAuditEntries to fetch.
     */
    where?: PaymentAuditEntryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PaymentAuditEntries to fetch.
     */
    orderBy?: PaymentAuditEntryOrderByWithRelationInput | PaymentAuditEntryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PaymentAuditEntries.
     */
    cursor?: PaymentAuditEntryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PaymentAuditEntries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PaymentAuditEntries.
     */
    skip?: number
    distinct?: PaymentAuditEntryScalarFieldEnum | PaymentAuditEntryScalarFieldEnum[]
  }

  /**
   * PaymentAuditEntry create
   */
  export type PaymentAuditEntryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAuditEntry
     */
    select?: PaymentAuditEntrySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAuditEntryInclude<ExtArgs> | null
    /**
     * The data needed to create a PaymentAuditEntry.
     */
    data: XOR<PaymentAuditEntryCreateInput, PaymentAuditEntryUncheckedCreateInput>
  }

  /**
   * PaymentAuditEntry createMany
   */
  export type PaymentAuditEntryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PaymentAuditEntries.
     */
    data: PaymentAuditEntryCreateManyInput | PaymentAuditEntryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PaymentAuditEntry createManyAndReturn
   */
  export type PaymentAuditEntryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAuditEntry
     */
    select?: PaymentAuditEntrySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many PaymentAuditEntries.
     */
    data: PaymentAuditEntryCreateManyInput | PaymentAuditEntryCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAuditEntryIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PaymentAuditEntry update
   */
  export type PaymentAuditEntryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAuditEntry
     */
    select?: PaymentAuditEntrySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAuditEntryInclude<ExtArgs> | null
    /**
     * The data needed to update a PaymentAuditEntry.
     */
    data: XOR<PaymentAuditEntryUpdateInput, PaymentAuditEntryUncheckedUpdateInput>
    /**
     * Choose, which PaymentAuditEntry to update.
     */
    where: PaymentAuditEntryWhereUniqueInput
  }

  /**
   * PaymentAuditEntry updateMany
   */
  export type PaymentAuditEntryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PaymentAuditEntries.
     */
    data: XOR<PaymentAuditEntryUpdateManyMutationInput, PaymentAuditEntryUncheckedUpdateManyInput>
    /**
     * Filter which PaymentAuditEntries to update
     */
    where?: PaymentAuditEntryWhereInput
  }

  /**
   * PaymentAuditEntry upsert
   */
  export type PaymentAuditEntryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAuditEntry
     */
    select?: PaymentAuditEntrySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAuditEntryInclude<ExtArgs> | null
    /**
     * The filter to search for the PaymentAuditEntry to update in case it exists.
     */
    where: PaymentAuditEntryWhereUniqueInput
    /**
     * In case the PaymentAuditEntry found by the `where` argument doesn't exist, create a new PaymentAuditEntry with this data.
     */
    create: XOR<PaymentAuditEntryCreateInput, PaymentAuditEntryUncheckedCreateInput>
    /**
     * In case the PaymentAuditEntry was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PaymentAuditEntryUpdateInput, PaymentAuditEntryUncheckedUpdateInput>
  }

  /**
   * PaymentAuditEntry delete
   */
  export type PaymentAuditEntryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAuditEntry
     */
    select?: PaymentAuditEntrySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAuditEntryInclude<ExtArgs> | null
    /**
     * Filter which PaymentAuditEntry to delete.
     */
    where: PaymentAuditEntryWhereUniqueInput
  }

  /**
   * PaymentAuditEntry deleteMany
   */
  export type PaymentAuditEntryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PaymentAuditEntries to delete
     */
    where?: PaymentAuditEntryWhereInput
  }

  /**
   * PaymentAuditEntry without action
   */
  export type PaymentAuditEntryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAuditEntry
     */
    select?: PaymentAuditEntrySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAuditEntryInclude<ExtArgs> | null
  }


  /**
   * Model OutboxEvent
   */

  export type AggregateOutboxEvent = {
    _count: OutboxEventCountAggregateOutputType | null
    _min: OutboxEventMinAggregateOutputType | null
    _max: OutboxEventMaxAggregateOutputType | null
  }

  export type OutboxEventMinAggregateOutputType = {
    id: string | null
    aggregateType: string | null
    aggregateId: string | null
    eventType: string | null
    status: string | null
    createdAt: Date | null
    processedAt: Date | null
  }

  export type OutboxEventMaxAggregateOutputType = {
    id: string | null
    aggregateType: string | null
    aggregateId: string | null
    eventType: string | null
    status: string | null
    createdAt: Date | null
    processedAt: Date | null
  }

  export type OutboxEventCountAggregateOutputType = {
    id: number
    aggregateType: number
    aggregateId: number
    eventType: number
    payload: number
    status: number
    createdAt: number
    processedAt: number
    _all: number
  }


  export type OutboxEventMinAggregateInputType = {
    id?: true
    aggregateType?: true
    aggregateId?: true
    eventType?: true
    status?: true
    createdAt?: true
    processedAt?: true
  }

  export type OutboxEventMaxAggregateInputType = {
    id?: true
    aggregateType?: true
    aggregateId?: true
    eventType?: true
    status?: true
    createdAt?: true
    processedAt?: true
  }

  export type OutboxEventCountAggregateInputType = {
    id?: true
    aggregateType?: true
    aggregateId?: true
    eventType?: true
    payload?: true
    status?: true
    createdAt?: true
    processedAt?: true
    _all?: true
  }

  export type OutboxEventAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OutboxEvent to aggregate.
     */
    where?: OutboxEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OutboxEvents to fetch.
     */
    orderBy?: OutboxEventOrderByWithRelationInput | OutboxEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OutboxEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OutboxEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OutboxEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned OutboxEvents
    **/
    _count?: true | OutboxEventCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OutboxEventMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OutboxEventMaxAggregateInputType
  }

  export type GetOutboxEventAggregateType<T extends OutboxEventAggregateArgs> = {
        [P in keyof T & keyof AggregateOutboxEvent]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOutboxEvent[P]>
      : GetScalarType<T[P], AggregateOutboxEvent[P]>
  }




  export type OutboxEventGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OutboxEventWhereInput
    orderBy?: OutboxEventOrderByWithAggregationInput | OutboxEventOrderByWithAggregationInput[]
    by: OutboxEventScalarFieldEnum[] | OutboxEventScalarFieldEnum
    having?: OutboxEventScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OutboxEventCountAggregateInputType | true
    _min?: OutboxEventMinAggregateInputType
    _max?: OutboxEventMaxAggregateInputType
  }

  export type OutboxEventGroupByOutputType = {
    id: string
    aggregateType: string
    aggregateId: string
    eventType: string
    payload: JsonValue
    status: string
    createdAt: Date
    processedAt: Date | null
    _count: OutboxEventCountAggregateOutputType | null
    _min: OutboxEventMinAggregateOutputType | null
    _max: OutboxEventMaxAggregateOutputType | null
  }

  type GetOutboxEventGroupByPayload<T extends OutboxEventGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OutboxEventGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OutboxEventGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OutboxEventGroupByOutputType[P]>
            : GetScalarType<T[P], OutboxEventGroupByOutputType[P]>
        }
      >
    >


  export type OutboxEventSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    aggregateType?: boolean
    aggregateId?: boolean
    eventType?: boolean
    payload?: boolean
    status?: boolean
    createdAt?: boolean
    processedAt?: boolean
  }, ExtArgs["result"]["outboxEvent"]>

  export type OutboxEventSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    aggregateType?: boolean
    aggregateId?: boolean
    eventType?: boolean
    payload?: boolean
    status?: boolean
    createdAt?: boolean
    processedAt?: boolean
  }, ExtArgs["result"]["outboxEvent"]>

  export type OutboxEventSelectScalar = {
    id?: boolean
    aggregateType?: boolean
    aggregateId?: boolean
    eventType?: boolean
    payload?: boolean
    status?: boolean
    createdAt?: boolean
    processedAt?: boolean
  }


  export type $OutboxEventPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "OutboxEvent"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      aggregateType: string
      aggregateId: string
      eventType: string
      payload: Prisma.JsonValue
      status: string
      createdAt: Date
      processedAt: Date | null
    }, ExtArgs["result"]["outboxEvent"]>
    composites: {}
  }

  type OutboxEventGetPayload<S extends boolean | null | undefined | OutboxEventDefaultArgs> = $Result.GetResult<Prisma.$OutboxEventPayload, S>

  type OutboxEventCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<OutboxEventFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: OutboxEventCountAggregateInputType | true
    }

  export interface OutboxEventDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['OutboxEvent'], meta: { name: 'OutboxEvent' } }
    /**
     * Find zero or one OutboxEvent that matches the filter.
     * @param {OutboxEventFindUniqueArgs} args - Arguments to find a OutboxEvent
     * @example
     * // Get one OutboxEvent
     * const outboxEvent = await prisma.outboxEvent.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OutboxEventFindUniqueArgs>(args: SelectSubset<T, OutboxEventFindUniqueArgs<ExtArgs>>): Prisma__OutboxEventClient<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one OutboxEvent that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {OutboxEventFindUniqueOrThrowArgs} args - Arguments to find a OutboxEvent
     * @example
     * // Get one OutboxEvent
     * const outboxEvent = await prisma.outboxEvent.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OutboxEventFindUniqueOrThrowArgs>(args: SelectSubset<T, OutboxEventFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OutboxEventClient<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first OutboxEvent that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutboxEventFindFirstArgs} args - Arguments to find a OutboxEvent
     * @example
     * // Get one OutboxEvent
     * const outboxEvent = await prisma.outboxEvent.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OutboxEventFindFirstArgs>(args?: SelectSubset<T, OutboxEventFindFirstArgs<ExtArgs>>): Prisma__OutboxEventClient<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first OutboxEvent that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutboxEventFindFirstOrThrowArgs} args - Arguments to find a OutboxEvent
     * @example
     * // Get one OutboxEvent
     * const outboxEvent = await prisma.outboxEvent.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OutboxEventFindFirstOrThrowArgs>(args?: SelectSubset<T, OutboxEventFindFirstOrThrowArgs<ExtArgs>>): Prisma__OutboxEventClient<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more OutboxEvents that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutboxEventFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all OutboxEvents
     * const outboxEvents = await prisma.outboxEvent.findMany()
     * 
     * // Get first 10 OutboxEvents
     * const outboxEvents = await prisma.outboxEvent.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const outboxEventWithIdOnly = await prisma.outboxEvent.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OutboxEventFindManyArgs>(args?: SelectSubset<T, OutboxEventFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a OutboxEvent.
     * @param {OutboxEventCreateArgs} args - Arguments to create a OutboxEvent.
     * @example
     * // Create one OutboxEvent
     * const OutboxEvent = await prisma.outboxEvent.create({
     *   data: {
     *     // ... data to create a OutboxEvent
     *   }
     * })
     * 
     */
    create<T extends OutboxEventCreateArgs>(args: SelectSubset<T, OutboxEventCreateArgs<ExtArgs>>): Prisma__OutboxEventClient<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many OutboxEvents.
     * @param {OutboxEventCreateManyArgs} args - Arguments to create many OutboxEvents.
     * @example
     * // Create many OutboxEvents
     * const outboxEvent = await prisma.outboxEvent.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OutboxEventCreateManyArgs>(args?: SelectSubset<T, OutboxEventCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many OutboxEvents and returns the data saved in the database.
     * @param {OutboxEventCreateManyAndReturnArgs} args - Arguments to create many OutboxEvents.
     * @example
     * // Create many OutboxEvents
     * const outboxEvent = await prisma.outboxEvent.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many OutboxEvents and only return the `id`
     * const outboxEventWithIdOnly = await prisma.outboxEvent.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OutboxEventCreateManyAndReturnArgs>(args?: SelectSubset<T, OutboxEventCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a OutboxEvent.
     * @param {OutboxEventDeleteArgs} args - Arguments to delete one OutboxEvent.
     * @example
     * // Delete one OutboxEvent
     * const OutboxEvent = await prisma.outboxEvent.delete({
     *   where: {
     *     // ... filter to delete one OutboxEvent
     *   }
     * })
     * 
     */
    delete<T extends OutboxEventDeleteArgs>(args: SelectSubset<T, OutboxEventDeleteArgs<ExtArgs>>): Prisma__OutboxEventClient<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one OutboxEvent.
     * @param {OutboxEventUpdateArgs} args - Arguments to update one OutboxEvent.
     * @example
     * // Update one OutboxEvent
     * const outboxEvent = await prisma.outboxEvent.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OutboxEventUpdateArgs>(args: SelectSubset<T, OutboxEventUpdateArgs<ExtArgs>>): Prisma__OutboxEventClient<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more OutboxEvents.
     * @param {OutboxEventDeleteManyArgs} args - Arguments to filter OutboxEvents to delete.
     * @example
     * // Delete a few OutboxEvents
     * const { count } = await prisma.outboxEvent.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OutboxEventDeleteManyArgs>(args?: SelectSubset<T, OutboxEventDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OutboxEvents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutboxEventUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many OutboxEvents
     * const outboxEvent = await prisma.outboxEvent.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OutboxEventUpdateManyArgs>(args: SelectSubset<T, OutboxEventUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one OutboxEvent.
     * @param {OutboxEventUpsertArgs} args - Arguments to update or create a OutboxEvent.
     * @example
     * // Update or create a OutboxEvent
     * const outboxEvent = await prisma.outboxEvent.upsert({
     *   create: {
     *     // ... data to create a OutboxEvent
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the OutboxEvent we want to update
     *   }
     * })
     */
    upsert<T extends OutboxEventUpsertArgs>(args: SelectSubset<T, OutboxEventUpsertArgs<ExtArgs>>): Prisma__OutboxEventClient<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of OutboxEvents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutboxEventCountArgs} args - Arguments to filter OutboxEvents to count.
     * @example
     * // Count the number of OutboxEvents
     * const count = await prisma.outboxEvent.count({
     *   where: {
     *     // ... the filter for the OutboxEvents we want to count
     *   }
     * })
    **/
    count<T extends OutboxEventCountArgs>(
      args?: Subset<T, OutboxEventCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OutboxEventCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a OutboxEvent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutboxEventAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends OutboxEventAggregateArgs>(args: Subset<T, OutboxEventAggregateArgs>): Prisma.PrismaPromise<GetOutboxEventAggregateType<T>>

    /**
     * Group by OutboxEvent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutboxEventGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends OutboxEventGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OutboxEventGroupByArgs['orderBy'] }
        : { orderBy?: OutboxEventGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, OutboxEventGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOutboxEventGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the OutboxEvent model
   */
  readonly fields: OutboxEventFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for OutboxEvent.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OutboxEventClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the OutboxEvent model
   */ 
  interface OutboxEventFieldRefs {
    readonly id: FieldRef<"OutboxEvent", 'String'>
    readonly aggregateType: FieldRef<"OutboxEvent", 'String'>
    readonly aggregateId: FieldRef<"OutboxEvent", 'String'>
    readonly eventType: FieldRef<"OutboxEvent", 'String'>
    readonly payload: FieldRef<"OutboxEvent", 'Json'>
    readonly status: FieldRef<"OutboxEvent", 'String'>
    readonly createdAt: FieldRef<"OutboxEvent", 'DateTime'>
    readonly processedAt: FieldRef<"OutboxEvent", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * OutboxEvent findUnique
   */
  export type OutboxEventFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * Filter, which OutboxEvent to fetch.
     */
    where: OutboxEventWhereUniqueInput
  }

  /**
   * OutboxEvent findUniqueOrThrow
   */
  export type OutboxEventFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * Filter, which OutboxEvent to fetch.
     */
    where: OutboxEventWhereUniqueInput
  }

  /**
   * OutboxEvent findFirst
   */
  export type OutboxEventFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * Filter, which OutboxEvent to fetch.
     */
    where?: OutboxEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OutboxEvents to fetch.
     */
    orderBy?: OutboxEventOrderByWithRelationInput | OutboxEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OutboxEvents.
     */
    cursor?: OutboxEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OutboxEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OutboxEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OutboxEvents.
     */
    distinct?: OutboxEventScalarFieldEnum | OutboxEventScalarFieldEnum[]
  }

  /**
   * OutboxEvent findFirstOrThrow
   */
  export type OutboxEventFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * Filter, which OutboxEvent to fetch.
     */
    where?: OutboxEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OutboxEvents to fetch.
     */
    orderBy?: OutboxEventOrderByWithRelationInput | OutboxEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OutboxEvents.
     */
    cursor?: OutboxEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OutboxEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OutboxEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OutboxEvents.
     */
    distinct?: OutboxEventScalarFieldEnum | OutboxEventScalarFieldEnum[]
  }

  /**
   * OutboxEvent findMany
   */
  export type OutboxEventFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * Filter, which OutboxEvents to fetch.
     */
    where?: OutboxEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OutboxEvents to fetch.
     */
    orderBy?: OutboxEventOrderByWithRelationInput | OutboxEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing OutboxEvents.
     */
    cursor?: OutboxEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OutboxEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OutboxEvents.
     */
    skip?: number
    distinct?: OutboxEventScalarFieldEnum | OutboxEventScalarFieldEnum[]
  }

  /**
   * OutboxEvent create
   */
  export type OutboxEventCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * The data needed to create a OutboxEvent.
     */
    data: XOR<OutboxEventCreateInput, OutboxEventUncheckedCreateInput>
  }

  /**
   * OutboxEvent createMany
   */
  export type OutboxEventCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many OutboxEvents.
     */
    data: OutboxEventCreateManyInput | OutboxEventCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * OutboxEvent createManyAndReturn
   */
  export type OutboxEventCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many OutboxEvents.
     */
    data: OutboxEventCreateManyInput | OutboxEventCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * OutboxEvent update
   */
  export type OutboxEventUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * The data needed to update a OutboxEvent.
     */
    data: XOR<OutboxEventUpdateInput, OutboxEventUncheckedUpdateInput>
    /**
     * Choose, which OutboxEvent to update.
     */
    where: OutboxEventWhereUniqueInput
  }

  /**
   * OutboxEvent updateMany
   */
  export type OutboxEventUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update OutboxEvents.
     */
    data: XOR<OutboxEventUpdateManyMutationInput, OutboxEventUncheckedUpdateManyInput>
    /**
     * Filter which OutboxEvents to update
     */
    where?: OutboxEventWhereInput
  }

  /**
   * OutboxEvent upsert
   */
  export type OutboxEventUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * The filter to search for the OutboxEvent to update in case it exists.
     */
    where: OutboxEventWhereUniqueInput
    /**
     * In case the OutboxEvent found by the `where` argument doesn't exist, create a new OutboxEvent with this data.
     */
    create: XOR<OutboxEventCreateInput, OutboxEventUncheckedCreateInput>
    /**
     * In case the OutboxEvent was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OutboxEventUpdateInput, OutboxEventUncheckedUpdateInput>
  }

  /**
   * OutboxEvent delete
   */
  export type OutboxEventDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * Filter which OutboxEvent to delete.
     */
    where: OutboxEventWhereUniqueInput
  }

  /**
   * OutboxEvent deleteMany
   */
  export type OutboxEventDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OutboxEvents to delete
     */
    where?: OutboxEventWhereInput
  }

  /**
   * OutboxEvent without action
   */
  export type OutboxEventDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const PaymentScalarFieldEnum: {
    id: 'id',
    orderId: 'orderId',
    customerId: 'customerId',
    version: 'version',
    authorizedAmount: 'authorizedAmount',
    capturedAmount: 'capturedAmount',
    refundedAmount: 'refundedAmount',
    currency: 'currency',
    status: 'status',
    manualPaymentRequestedAt: 'manualPaymentRequestedAt',
    manualPaymentConfirmedAt: 'manualPaymentConfirmedAt',
    manualPaymentConfirmedBy: 'manualPaymentConfirmedBy',
    manualPaymentRejectedAt: 'manualPaymentRejectedAt',
    manualPaymentRejectionReason: 'manualPaymentRejectionReason',
    remainingPaymentRequestedAt: 'remainingPaymentRequestedAt',
    remainingPaymentConfirmedAt: 'remainingPaymentConfirmedAt',
    remainingPaymentConfirmedBy: 'remainingPaymentConfirmedBy',
    remainingPaymentRejectedAt: 'remainingPaymentRejectedAt',
    remainingPaymentRejectionReason: 'remainingPaymentRejectionReason',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type PaymentScalarFieldEnum = (typeof PaymentScalarFieldEnum)[keyof typeof PaymentScalarFieldEnum]


  export const PaymentTransactionScalarFieldEnum: {
    id: 'id',
    paymentId: 'paymentId',
    type: 'type',
    method: 'method',
    walletPhone: 'walletPhone',
    instapayAddress: 'instapayAddress',
    senderName: 'senderName',
    screenshotUrls: 'screenshotUrls',
    reference: 'reference',
    submittedAt: 'submittedAt'
  };

  export type PaymentTransactionScalarFieldEnum = (typeof PaymentTransactionScalarFieldEnum)[keyof typeof PaymentTransactionScalarFieldEnum]


  export const RefundTransactionScalarFieldEnum: {
    id: 'id',
    paymentId: 'paymentId',
    amount: 'amount',
    reason: 'reason',
    status: 'status',
    processedAt: 'processedAt',
    createdAt: 'createdAt'
  };

  export type RefundTransactionScalarFieldEnum = (typeof RefundTransactionScalarFieldEnum)[keyof typeof RefundTransactionScalarFieldEnum]


  export const ManualPaymentSubmissionScalarFieldEnum: {
    id: 'id',
    paymentId: 'paymentId',
    type: 'type',
    method: 'method',
    amount: 'amount',
    walletPhone: 'walletPhone',
    screenshotUrls: 'screenshotUrls',
    status: 'status',
    submittedAt: 'submittedAt',
    processedAt: 'processedAt',
    processedBy: 'processedBy',
    rejectReason: 'rejectReason'
  };

  export type ManualPaymentSubmissionScalarFieldEnum = (typeof ManualPaymentSubmissionScalarFieldEnum)[keyof typeof ManualPaymentSubmissionScalarFieldEnum]


  export const PaymentAuditEntryScalarFieldEnum: {
    id: 'id',
    paymentId: 'paymentId',
    action: 'action',
    details: 'details',
    actorId: 'actorId',
    occurredAt: 'occurredAt'
  };

  export type PaymentAuditEntryScalarFieldEnum = (typeof PaymentAuditEntryScalarFieldEnum)[keyof typeof PaymentAuditEntryScalarFieldEnum]


  export const OutboxEventScalarFieldEnum: {
    id: 'id',
    aggregateType: 'aggregateType',
    aggregateId: 'aggregateId',
    eventType: 'eventType',
    payload: 'payload',
    status: 'status',
    createdAt: 'createdAt',
    processedAt: 'processedAt'
  };

  export type OutboxEventScalarFieldEnum = (typeof OutboxEventScalarFieldEnum)[keyof typeof OutboxEventScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const JsonNullValueInput: {
    JsonNull: typeof JsonNull
  };

  export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  /**
   * Field references 
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'BigInt'
   */
  export type BigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt'>
    


  /**
   * Reference to a field of type 'BigInt[]'
   */
  export type ListBigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt[]'>
    


  /**
   * Reference to a field of type 'PaymentStatus'
   */
  export type EnumPaymentStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PaymentStatus'>
    


  /**
   * Reference to a field of type 'PaymentStatus[]'
   */
  export type ListEnumPaymentStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PaymentStatus[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'PaymentTransactionType'
   */
  export type EnumPaymentTransactionTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PaymentTransactionType'>
    


  /**
   * Reference to a field of type 'PaymentTransactionType[]'
   */
  export type ListEnumPaymentTransactionTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PaymentTransactionType[]'>
    


  /**
   * Reference to a field of type 'ManualPaymentMethodType'
   */
  export type EnumManualPaymentMethodTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ManualPaymentMethodType'>
    


  /**
   * Reference to a field of type 'ManualPaymentMethodType[]'
   */
  export type ListEnumManualPaymentMethodTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ManualPaymentMethodType[]'>
    


  /**
   * Reference to a field of type 'PaymentAuditActionType'
   */
  export type EnumPaymentAuditActionTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PaymentAuditActionType'>
    


  /**
   * Reference to a field of type 'PaymentAuditActionType[]'
   */
  export type ListEnumPaymentAuditActionTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PaymentAuditActionType[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type PaymentWhereInput = {
    AND?: PaymentWhereInput | PaymentWhereInput[]
    OR?: PaymentWhereInput[]
    NOT?: PaymentWhereInput | PaymentWhereInput[]
    id?: StringFilter<"Payment"> | string
    orderId?: StringFilter<"Payment"> | string
    customerId?: StringFilter<"Payment"> | string
    version?: IntFilter<"Payment"> | number
    authorizedAmount?: BigIntFilter<"Payment"> | bigint | number
    capturedAmount?: BigIntFilter<"Payment"> | bigint | number
    refundedAmount?: BigIntFilter<"Payment"> | bigint | number
    currency?: StringFilter<"Payment"> | string
    status?: EnumPaymentStatusFilter<"Payment"> | $Enums.PaymentStatus
    manualPaymentRequestedAt?: DateTimeNullableFilter<"Payment"> | Date | string | null
    manualPaymentConfirmedAt?: DateTimeNullableFilter<"Payment"> | Date | string | null
    manualPaymentConfirmedBy?: StringNullableFilter<"Payment"> | string | null
    manualPaymentRejectedAt?: DateTimeNullableFilter<"Payment"> | Date | string | null
    manualPaymentRejectionReason?: StringNullableFilter<"Payment"> | string | null
    remainingPaymentRequestedAt?: DateTimeNullableFilter<"Payment"> | Date | string | null
    remainingPaymentConfirmedAt?: DateTimeNullableFilter<"Payment"> | Date | string | null
    remainingPaymentConfirmedBy?: StringNullableFilter<"Payment"> | string | null
    remainingPaymentRejectedAt?: DateTimeNullableFilter<"Payment"> | Date | string | null
    remainingPaymentRejectionReason?: StringNullableFilter<"Payment"> | string | null
    createdAt?: DateTimeFilter<"Payment"> | Date | string
    updatedAt?: DateTimeFilter<"Payment"> | Date | string
    transactions?: PaymentTransactionListRelationFilter
    refunds?: RefundTransactionListRelationFilter
    auditEntries?: PaymentAuditEntryListRelationFilter
    submissions?: ManualPaymentSubmissionListRelationFilter
  }

  export type PaymentOrderByWithRelationInput = {
    id?: SortOrder
    orderId?: SortOrder
    customerId?: SortOrder
    version?: SortOrder
    authorizedAmount?: SortOrder
    capturedAmount?: SortOrder
    refundedAmount?: SortOrder
    currency?: SortOrder
    status?: SortOrder
    manualPaymentRequestedAt?: SortOrderInput | SortOrder
    manualPaymentConfirmedAt?: SortOrderInput | SortOrder
    manualPaymentConfirmedBy?: SortOrderInput | SortOrder
    manualPaymentRejectedAt?: SortOrderInput | SortOrder
    manualPaymentRejectionReason?: SortOrderInput | SortOrder
    remainingPaymentRequestedAt?: SortOrderInput | SortOrder
    remainingPaymentConfirmedAt?: SortOrderInput | SortOrder
    remainingPaymentConfirmedBy?: SortOrderInput | SortOrder
    remainingPaymentRejectedAt?: SortOrderInput | SortOrder
    remainingPaymentRejectionReason?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    transactions?: PaymentTransactionOrderByRelationAggregateInput
    refunds?: RefundTransactionOrderByRelationAggregateInput
    auditEntries?: PaymentAuditEntryOrderByRelationAggregateInput
    submissions?: ManualPaymentSubmissionOrderByRelationAggregateInput
  }

  export type PaymentWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    orderId?: string
    AND?: PaymentWhereInput | PaymentWhereInput[]
    OR?: PaymentWhereInput[]
    NOT?: PaymentWhereInput | PaymentWhereInput[]
    customerId?: StringFilter<"Payment"> | string
    version?: IntFilter<"Payment"> | number
    authorizedAmount?: BigIntFilter<"Payment"> | bigint | number
    capturedAmount?: BigIntFilter<"Payment"> | bigint | number
    refundedAmount?: BigIntFilter<"Payment"> | bigint | number
    currency?: StringFilter<"Payment"> | string
    status?: EnumPaymentStatusFilter<"Payment"> | $Enums.PaymentStatus
    manualPaymentRequestedAt?: DateTimeNullableFilter<"Payment"> | Date | string | null
    manualPaymentConfirmedAt?: DateTimeNullableFilter<"Payment"> | Date | string | null
    manualPaymentConfirmedBy?: StringNullableFilter<"Payment"> | string | null
    manualPaymentRejectedAt?: DateTimeNullableFilter<"Payment"> | Date | string | null
    manualPaymentRejectionReason?: StringNullableFilter<"Payment"> | string | null
    remainingPaymentRequestedAt?: DateTimeNullableFilter<"Payment"> | Date | string | null
    remainingPaymentConfirmedAt?: DateTimeNullableFilter<"Payment"> | Date | string | null
    remainingPaymentConfirmedBy?: StringNullableFilter<"Payment"> | string | null
    remainingPaymentRejectedAt?: DateTimeNullableFilter<"Payment"> | Date | string | null
    remainingPaymentRejectionReason?: StringNullableFilter<"Payment"> | string | null
    createdAt?: DateTimeFilter<"Payment"> | Date | string
    updatedAt?: DateTimeFilter<"Payment"> | Date | string
    transactions?: PaymentTransactionListRelationFilter
    refunds?: RefundTransactionListRelationFilter
    auditEntries?: PaymentAuditEntryListRelationFilter
    submissions?: ManualPaymentSubmissionListRelationFilter
  }, "id" | "orderId">

  export type PaymentOrderByWithAggregationInput = {
    id?: SortOrder
    orderId?: SortOrder
    customerId?: SortOrder
    version?: SortOrder
    authorizedAmount?: SortOrder
    capturedAmount?: SortOrder
    refundedAmount?: SortOrder
    currency?: SortOrder
    status?: SortOrder
    manualPaymentRequestedAt?: SortOrderInput | SortOrder
    manualPaymentConfirmedAt?: SortOrderInput | SortOrder
    manualPaymentConfirmedBy?: SortOrderInput | SortOrder
    manualPaymentRejectedAt?: SortOrderInput | SortOrder
    manualPaymentRejectionReason?: SortOrderInput | SortOrder
    remainingPaymentRequestedAt?: SortOrderInput | SortOrder
    remainingPaymentConfirmedAt?: SortOrderInput | SortOrder
    remainingPaymentConfirmedBy?: SortOrderInput | SortOrder
    remainingPaymentRejectedAt?: SortOrderInput | SortOrder
    remainingPaymentRejectionReason?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: PaymentCountOrderByAggregateInput
    _avg?: PaymentAvgOrderByAggregateInput
    _max?: PaymentMaxOrderByAggregateInput
    _min?: PaymentMinOrderByAggregateInput
    _sum?: PaymentSumOrderByAggregateInput
  }

  export type PaymentScalarWhereWithAggregatesInput = {
    AND?: PaymentScalarWhereWithAggregatesInput | PaymentScalarWhereWithAggregatesInput[]
    OR?: PaymentScalarWhereWithAggregatesInput[]
    NOT?: PaymentScalarWhereWithAggregatesInput | PaymentScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Payment"> | string
    orderId?: StringWithAggregatesFilter<"Payment"> | string
    customerId?: StringWithAggregatesFilter<"Payment"> | string
    version?: IntWithAggregatesFilter<"Payment"> | number
    authorizedAmount?: BigIntWithAggregatesFilter<"Payment"> | bigint | number
    capturedAmount?: BigIntWithAggregatesFilter<"Payment"> | bigint | number
    refundedAmount?: BigIntWithAggregatesFilter<"Payment"> | bigint | number
    currency?: StringWithAggregatesFilter<"Payment"> | string
    status?: EnumPaymentStatusWithAggregatesFilter<"Payment"> | $Enums.PaymentStatus
    manualPaymentRequestedAt?: DateTimeNullableWithAggregatesFilter<"Payment"> | Date | string | null
    manualPaymentConfirmedAt?: DateTimeNullableWithAggregatesFilter<"Payment"> | Date | string | null
    manualPaymentConfirmedBy?: StringNullableWithAggregatesFilter<"Payment"> | string | null
    manualPaymentRejectedAt?: DateTimeNullableWithAggregatesFilter<"Payment"> | Date | string | null
    manualPaymentRejectionReason?: StringNullableWithAggregatesFilter<"Payment"> | string | null
    remainingPaymentRequestedAt?: DateTimeNullableWithAggregatesFilter<"Payment"> | Date | string | null
    remainingPaymentConfirmedAt?: DateTimeNullableWithAggregatesFilter<"Payment"> | Date | string | null
    remainingPaymentConfirmedBy?: StringNullableWithAggregatesFilter<"Payment"> | string | null
    remainingPaymentRejectedAt?: DateTimeNullableWithAggregatesFilter<"Payment"> | Date | string | null
    remainingPaymentRejectionReason?: StringNullableWithAggregatesFilter<"Payment"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Payment"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Payment"> | Date | string
  }

  export type PaymentTransactionWhereInput = {
    AND?: PaymentTransactionWhereInput | PaymentTransactionWhereInput[]
    OR?: PaymentTransactionWhereInput[]
    NOT?: PaymentTransactionWhereInput | PaymentTransactionWhereInput[]
    id?: StringFilter<"PaymentTransaction"> | string
    paymentId?: StringFilter<"PaymentTransaction"> | string
    type?: EnumPaymentTransactionTypeFilter<"PaymentTransaction"> | $Enums.PaymentTransactionType
    method?: EnumManualPaymentMethodTypeFilter<"PaymentTransaction"> | $Enums.ManualPaymentMethodType
    walletPhone?: StringNullableFilter<"PaymentTransaction"> | string | null
    instapayAddress?: StringNullableFilter<"PaymentTransaction"> | string | null
    senderName?: StringNullableFilter<"PaymentTransaction"> | string | null
    screenshotUrls?: StringNullableListFilter<"PaymentTransaction">
    reference?: StringNullableFilter<"PaymentTransaction"> | string | null
    submittedAt?: DateTimeFilter<"PaymentTransaction"> | Date | string
    payment?: XOR<PaymentRelationFilter, PaymentWhereInput>
  }

  export type PaymentTransactionOrderByWithRelationInput = {
    id?: SortOrder
    paymentId?: SortOrder
    type?: SortOrder
    method?: SortOrder
    walletPhone?: SortOrderInput | SortOrder
    instapayAddress?: SortOrderInput | SortOrder
    senderName?: SortOrderInput | SortOrder
    screenshotUrls?: SortOrder
    reference?: SortOrderInput | SortOrder
    submittedAt?: SortOrder
    payment?: PaymentOrderByWithRelationInput
  }

  export type PaymentTransactionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: PaymentTransactionWhereInput | PaymentTransactionWhereInput[]
    OR?: PaymentTransactionWhereInput[]
    NOT?: PaymentTransactionWhereInput | PaymentTransactionWhereInput[]
    paymentId?: StringFilter<"PaymentTransaction"> | string
    type?: EnumPaymentTransactionTypeFilter<"PaymentTransaction"> | $Enums.PaymentTransactionType
    method?: EnumManualPaymentMethodTypeFilter<"PaymentTransaction"> | $Enums.ManualPaymentMethodType
    walletPhone?: StringNullableFilter<"PaymentTransaction"> | string | null
    instapayAddress?: StringNullableFilter<"PaymentTransaction"> | string | null
    senderName?: StringNullableFilter<"PaymentTransaction"> | string | null
    screenshotUrls?: StringNullableListFilter<"PaymentTransaction">
    reference?: StringNullableFilter<"PaymentTransaction"> | string | null
    submittedAt?: DateTimeFilter<"PaymentTransaction"> | Date | string
    payment?: XOR<PaymentRelationFilter, PaymentWhereInput>
  }, "id">

  export type PaymentTransactionOrderByWithAggregationInput = {
    id?: SortOrder
    paymentId?: SortOrder
    type?: SortOrder
    method?: SortOrder
    walletPhone?: SortOrderInput | SortOrder
    instapayAddress?: SortOrderInput | SortOrder
    senderName?: SortOrderInput | SortOrder
    screenshotUrls?: SortOrder
    reference?: SortOrderInput | SortOrder
    submittedAt?: SortOrder
    _count?: PaymentTransactionCountOrderByAggregateInput
    _max?: PaymentTransactionMaxOrderByAggregateInput
    _min?: PaymentTransactionMinOrderByAggregateInput
  }

  export type PaymentTransactionScalarWhereWithAggregatesInput = {
    AND?: PaymentTransactionScalarWhereWithAggregatesInput | PaymentTransactionScalarWhereWithAggregatesInput[]
    OR?: PaymentTransactionScalarWhereWithAggregatesInput[]
    NOT?: PaymentTransactionScalarWhereWithAggregatesInput | PaymentTransactionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"PaymentTransaction"> | string
    paymentId?: StringWithAggregatesFilter<"PaymentTransaction"> | string
    type?: EnumPaymentTransactionTypeWithAggregatesFilter<"PaymentTransaction"> | $Enums.PaymentTransactionType
    method?: EnumManualPaymentMethodTypeWithAggregatesFilter<"PaymentTransaction"> | $Enums.ManualPaymentMethodType
    walletPhone?: StringNullableWithAggregatesFilter<"PaymentTransaction"> | string | null
    instapayAddress?: StringNullableWithAggregatesFilter<"PaymentTransaction"> | string | null
    senderName?: StringNullableWithAggregatesFilter<"PaymentTransaction"> | string | null
    screenshotUrls?: StringNullableListFilter<"PaymentTransaction">
    reference?: StringNullableWithAggregatesFilter<"PaymentTransaction"> | string | null
    submittedAt?: DateTimeWithAggregatesFilter<"PaymentTransaction"> | Date | string
  }

  export type RefundTransactionWhereInput = {
    AND?: RefundTransactionWhereInput | RefundTransactionWhereInput[]
    OR?: RefundTransactionWhereInput[]
    NOT?: RefundTransactionWhereInput | RefundTransactionWhereInput[]
    id?: StringFilter<"RefundTransaction"> | string
    paymentId?: StringFilter<"RefundTransaction"> | string
    amount?: BigIntFilter<"RefundTransaction"> | bigint | number
    reason?: StringFilter<"RefundTransaction"> | string
    status?: StringFilter<"RefundTransaction"> | string
    processedAt?: DateTimeNullableFilter<"RefundTransaction"> | Date | string | null
    createdAt?: DateTimeFilter<"RefundTransaction"> | Date | string
    payment?: XOR<PaymentRelationFilter, PaymentWhereInput>
  }

  export type RefundTransactionOrderByWithRelationInput = {
    id?: SortOrder
    paymentId?: SortOrder
    amount?: SortOrder
    reason?: SortOrder
    status?: SortOrder
    processedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    payment?: PaymentOrderByWithRelationInput
  }

  export type RefundTransactionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: RefundTransactionWhereInput | RefundTransactionWhereInput[]
    OR?: RefundTransactionWhereInput[]
    NOT?: RefundTransactionWhereInput | RefundTransactionWhereInput[]
    paymentId?: StringFilter<"RefundTransaction"> | string
    amount?: BigIntFilter<"RefundTransaction"> | bigint | number
    reason?: StringFilter<"RefundTransaction"> | string
    status?: StringFilter<"RefundTransaction"> | string
    processedAt?: DateTimeNullableFilter<"RefundTransaction"> | Date | string | null
    createdAt?: DateTimeFilter<"RefundTransaction"> | Date | string
    payment?: XOR<PaymentRelationFilter, PaymentWhereInput>
  }, "id">

  export type RefundTransactionOrderByWithAggregationInput = {
    id?: SortOrder
    paymentId?: SortOrder
    amount?: SortOrder
    reason?: SortOrder
    status?: SortOrder
    processedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: RefundTransactionCountOrderByAggregateInput
    _avg?: RefundTransactionAvgOrderByAggregateInput
    _max?: RefundTransactionMaxOrderByAggregateInput
    _min?: RefundTransactionMinOrderByAggregateInput
    _sum?: RefundTransactionSumOrderByAggregateInput
  }

  export type RefundTransactionScalarWhereWithAggregatesInput = {
    AND?: RefundTransactionScalarWhereWithAggregatesInput | RefundTransactionScalarWhereWithAggregatesInput[]
    OR?: RefundTransactionScalarWhereWithAggregatesInput[]
    NOT?: RefundTransactionScalarWhereWithAggregatesInput | RefundTransactionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"RefundTransaction"> | string
    paymentId?: StringWithAggregatesFilter<"RefundTransaction"> | string
    amount?: BigIntWithAggregatesFilter<"RefundTransaction"> | bigint | number
    reason?: StringWithAggregatesFilter<"RefundTransaction"> | string
    status?: StringWithAggregatesFilter<"RefundTransaction"> | string
    processedAt?: DateTimeNullableWithAggregatesFilter<"RefundTransaction"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"RefundTransaction"> | Date | string
  }

  export type ManualPaymentSubmissionWhereInput = {
    AND?: ManualPaymentSubmissionWhereInput | ManualPaymentSubmissionWhereInput[]
    OR?: ManualPaymentSubmissionWhereInput[]
    NOT?: ManualPaymentSubmissionWhereInput | ManualPaymentSubmissionWhereInput[]
    id?: StringFilter<"ManualPaymentSubmission"> | string
    paymentId?: StringFilter<"ManualPaymentSubmission"> | string
    type?: EnumPaymentTransactionTypeFilter<"ManualPaymentSubmission"> | $Enums.PaymentTransactionType
    method?: EnumManualPaymentMethodTypeFilter<"ManualPaymentSubmission"> | $Enums.ManualPaymentMethodType
    amount?: BigIntFilter<"ManualPaymentSubmission"> | bigint | number
    walletPhone?: StringNullableFilter<"ManualPaymentSubmission"> | string | null
    screenshotUrls?: StringNullableListFilter<"ManualPaymentSubmission">
    status?: StringFilter<"ManualPaymentSubmission"> | string
    submittedAt?: DateTimeFilter<"ManualPaymentSubmission"> | Date | string
    processedAt?: DateTimeNullableFilter<"ManualPaymentSubmission"> | Date | string | null
    processedBy?: StringNullableFilter<"ManualPaymentSubmission"> | string | null
    rejectReason?: StringNullableFilter<"ManualPaymentSubmission"> | string | null
    payment?: XOR<PaymentRelationFilter, PaymentWhereInput>
  }

  export type ManualPaymentSubmissionOrderByWithRelationInput = {
    id?: SortOrder
    paymentId?: SortOrder
    type?: SortOrder
    method?: SortOrder
    amount?: SortOrder
    walletPhone?: SortOrderInput | SortOrder
    screenshotUrls?: SortOrder
    status?: SortOrder
    submittedAt?: SortOrder
    processedAt?: SortOrderInput | SortOrder
    processedBy?: SortOrderInput | SortOrder
    rejectReason?: SortOrderInput | SortOrder
    payment?: PaymentOrderByWithRelationInput
  }

  export type ManualPaymentSubmissionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ManualPaymentSubmissionWhereInput | ManualPaymentSubmissionWhereInput[]
    OR?: ManualPaymentSubmissionWhereInput[]
    NOT?: ManualPaymentSubmissionWhereInput | ManualPaymentSubmissionWhereInput[]
    paymentId?: StringFilter<"ManualPaymentSubmission"> | string
    type?: EnumPaymentTransactionTypeFilter<"ManualPaymentSubmission"> | $Enums.PaymentTransactionType
    method?: EnumManualPaymentMethodTypeFilter<"ManualPaymentSubmission"> | $Enums.ManualPaymentMethodType
    amount?: BigIntFilter<"ManualPaymentSubmission"> | bigint | number
    walletPhone?: StringNullableFilter<"ManualPaymentSubmission"> | string | null
    screenshotUrls?: StringNullableListFilter<"ManualPaymentSubmission">
    status?: StringFilter<"ManualPaymentSubmission"> | string
    submittedAt?: DateTimeFilter<"ManualPaymentSubmission"> | Date | string
    processedAt?: DateTimeNullableFilter<"ManualPaymentSubmission"> | Date | string | null
    processedBy?: StringNullableFilter<"ManualPaymentSubmission"> | string | null
    rejectReason?: StringNullableFilter<"ManualPaymentSubmission"> | string | null
    payment?: XOR<PaymentRelationFilter, PaymentWhereInput>
  }, "id">

  export type ManualPaymentSubmissionOrderByWithAggregationInput = {
    id?: SortOrder
    paymentId?: SortOrder
    type?: SortOrder
    method?: SortOrder
    amount?: SortOrder
    walletPhone?: SortOrderInput | SortOrder
    screenshotUrls?: SortOrder
    status?: SortOrder
    submittedAt?: SortOrder
    processedAt?: SortOrderInput | SortOrder
    processedBy?: SortOrderInput | SortOrder
    rejectReason?: SortOrderInput | SortOrder
    _count?: ManualPaymentSubmissionCountOrderByAggregateInput
    _avg?: ManualPaymentSubmissionAvgOrderByAggregateInput
    _max?: ManualPaymentSubmissionMaxOrderByAggregateInput
    _min?: ManualPaymentSubmissionMinOrderByAggregateInput
    _sum?: ManualPaymentSubmissionSumOrderByAggregateInput
  }

  export type ManualPaymentSubmissionScalarWhereWithAggregatesInput = {
    AND?: ManualPaymentSubmissionScalarWhereWithAggregatesInput | ManualPaymentSubmissionScalarWhereWithAggregatesInput[]
    OR?: ManualPaymentSubmissionScalarWhereWithAggregatesInput[]
    NOT?: ManualPaymentSubmissionScalarWhereWithAggregatesInput | ManualPaymentSubmissionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ManualPaymentSubmission"> | string
    paymentId?: StringWithAggregatesFilter<"ManualPaymentSubmission"> | string
    type?: EnumPaymentTransactionTypeWithAggregatesFilter<"ManualPaymentSubmission"> | $Enums.PaymentTransactionType
    method?: EnumManualPaymentMethodTypeWithAggregatesFilter<"ManualPaymentSubmission"> | $Enums.ManualPaymentMethodType
    amount?: BigIntWithAggregatesFilter<"ManualPaymentSubmission"> | bigint | number
    walletPhone?: StringNullableWithAggregatesFilter<"ManualPaymentSubmission"> | string | null
    screenshotUrls?: StringNullableListFilter<"ManualPaymentSubmission">
    status?: StringWithAggregatesFilter<"ManualPaymentSubmission"> | string
    submittedAt?: DateTimeWithAggregatesFilter<"ManualPaymentSubmission"> | Date | string
    processedAt?: DateTimeNullableWithAggregatesFilter<"ManualPaymentSubmission"> | Date | string | null
    processedBy?: StringNullableWithAggregatesFilter<"ManualPaymentSubmission"> | string | null
    rejectReason?: StringNullableWithAggregatesFilter<"ManualPaymentSubmission"> | string | null
  }

  export type PaymentAuditEntryWhereInput = {
    AND?: PaymentAuditEntryWhereInput | PaymentAuditEntryWhereInput[]
    OR?: PaymentAuditEntryWhereInput[]
    NOT?: PaymentAuditEntryWhereInput | PaymentAuditEntryWhereInput[]
    id?: StringFilter<"PaymentAuditEntry"> | string
    paymentId?: StringFilter<"PaymentAuditEntry"> | string
    action?: EnumPaymentAuditActionTypeFilter<"PaymentAuditEntry"> | $Enums.PaymentAuditActionType
    details?: StringFilter<"PaymentAuditEntry"> | string
    actorId?: StringNullableFilter<"PaymentAuditEntry"> | string | null
    occurredAt?: DateTimeFilter<"PaymentAuditEntry"> | Date | string
    payment?: XOR<PaymentRelationFilter, PaymentWhereInput>
  }

  export type PaymentAuditEntryOrderByWithRelationInput = {
    id?: SortOrder
    paymentId?: SortOrder
    action?: SortOrder
    details?: SortOrder
    actorId?: SortOrderInput | SortOrder
    occurredAt?: SortOrder
    payment?: PaymentOrderByWithRelationInput
  }

  export type PaymentAuditEntryWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: PaymentAuditEntryWhereInput | PaymentAuditEntryWhereInput[]
    OR?: PaymentAuditEntryWhereInput[]
    NOT?: PaymentAuditEntryWhereInput | PaymentAuditEntryWhereInput[]
    paymentId?: StringFilter<"PaymentAuditEntry"> | string
    action?: EnumPaymentAuditActionTypeFilter<"PaymentAuditEntry"> | $Enums.PaymentAuditActionType
    details?: StringFilter<"PaymentAuditEntry"> | string
    actorId?: StringNullableFilter<"PaymentAuditEntry"> | string | null
    occurredAt?: DateTimeFilter<"PaymentAuditEntry"> | Date | string
    payment?: XOR<PaymentRelationFilter, PaymentWhereInput>
  }, "id">

  export type PaymentAuditEntryOrderByWithAggregationInput = {
    id?: SortOrder
    paymentId?: SortOrder
    action?: SortOrder
    details?: SortOrder
    actorId?: SortOrderInput | SortOrder
    occurredAt?: SortOrder
    _count?: PaymentAuditEntryCountOrderByAggregateInput
    _max?: PaymentAuditEntryMaxOrderByAggregateInput
    _min?: PaymentAuditEntryMinOrderByAggregateInput
  }

  export type PaymentAuditEntryScalarWhereWithAggregatesInput = {
    AND?: PaymentAuditEntryScalarWhereWithAggregatesInput | PaymentAuditEntryScalarWhereWithAggregatesInput[]
    OR?: PaymentAuditEntryScalarWhereWithAggregatesInput[]
    NOT?: PaymentAuditEntryScalarWhereWithAggregatesInput | PaymentAuditEntryScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"PaymentAuditEntry"> | string
    paymentId?: StringWithAggregatesFilter<"PaymentAuditEntry"> | string
    action?: EnumPaymentAuditActionTypeWithAggregatesFilter<"PaymentAuditEntry"> | $Enums.PaymentAuditActionType
    details?: StringWithAggregatesFilter<"PaymentAuditEntry"> | string
    actorId?: StringNullableWithAggregatesFilter<"PaymentAuditEntry"> | string | null
    occurredAt?: DateTimeWithAggregatesFilter<"PaymentAuditEntry"> | Date | string
  }

  export type OutboxEventWhereInput = {
    AND?: OutboxEventWhereInput | OutboxEventWhereInput[]
    OR?: OutboxEventWhereInput[]
    NOT?: OutboxEventWhereInput | OutboxEventWhereInput[]
    id?: StringFilter<"OutboxEvent"> | string
    aggregateType?: StringFilter<"OutboxEvent"> | string
    aggregateId?: StringFilter<"OutboxEvent"> | string
    eventType?: StringFilter<"OutboxEvent"> | string
    payload?: JsonFilter<"OutboxEvent">
    status?: StringFilter<"OutboxEvent"> | string
    createdAt?: DateTimeFilter<"OutboxEvent"> | Date | string
    processedAt?: DateTimeNullableFilter<"OutboxEvent"> | Date | string | null
  }

  export type OutboxEventOrderByWithRelationInput = {
    id?: SortOrder
    aggregateType?: SortOrder
    aggregateId?: SortOrder
    eventType?: SortOrder
    payload?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    processedAt?: SortOrderInput | SortOrder
  }

  export type OutboxEventWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: OutboxEventWhereInput | OutboxEventWhereInput[]
    OR?: OutboxEventWhereInput[]
    NOT?: OutboxEventWhereInput | OutboxEventWhereInput[]
    aggregateType?: StringFilter<"OutboxEvent"> | string
    aggregateId?: StringFilter<"OutboxEvent"> | string
    eventType?: StringFilter<"OutboxEvent"> | string
    payload?: JsonFilter<"OutboxEvent">
    status?: StringFilter<"OutboxEvent"> | string
    createdAt?: DateTimeFilter<"OutboxEvent"> | Date | string
    processedAt?: DateTimeNullableFilter<"OutboxEvent"> | Date | string | null
  }, "id">

  export type OutboxEventOrderByWithAggregationInput = {
    id?: SortOrder
    aggregateType?: SortOrder
    aggregateId?: SortOrder
    eventType?: SortOrder
    payload?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    processedAt?: SortOrderInput | SortOrder
    _count?: OutboxEventCountOrderByAggregateInput
    _max?: OutboxEventMaxOrderByAggregateInput
    _min?: OutboxEventMinOrderByAggregateInput
  }

  export type OutboxEventScalarWhereWithAggregatesInput = {
    AND?: OutboxEventScalarWhereWithAggregatesInput | OutboxEventScalarWhereWithAggregatesInput[]
    OR?: OutboxEventScalarWhereWithAggregatesInput[]
    NOT?: OutboxEventScalarWhereWithAggregatesInput | OutboxEventScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"OutboxEvent"> | string
    aggregateType?: StringWithAggregatesFilter<"OutboxEvent"> | string
    aggregateId?: StringWithAggregatesFilter<"OutboxEvent"> | string
    eventType?: StringWithAggregatesFilter<"OutboxEvent"> | string
    payload?: JsonWithAggregatesFilter<"OutboxEvent">
    status?: StringWithAggregatesFilter<"OutboxEvent"> | string
    createdAt?: DateTimeWithAggregatesFilter<"OutboxEvent"> | Date | string
    processedAt?: DateTimeNullableWithAggregatesFilter<"OutboxEvent"> | Date | string | null
  }

  export type PaymentCreateInput = {
    id: string
    orderId: string
    customerId: string
    version?: number
    authorizedAmount: bigint | number
    capturedAmount?: bigint | number
    refundedAmount?: bigint | number
    currency?: string
    status?: $Enums.PaymentStatus
    manualPaymentRequestedAt?: Date | string | null
    manualPaymentConfirmedAt?: Date | string | null
    manualPaymentConfirmedBy?: string | null
    manualPaymentRejectedAt?: Date | string | null
    manualPaymentRejectionReason?: string | null
    remainingPaymentRequestedAt?: Date | string | null
    remainingPaymentConfirmedAt?: Date | string | null
    remainingPaymentConfirmedBy?: string | null
    remainingPaymentRejectedAt?: Date | string | null
    remainingPaymentRejectionReason?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    transactions?: PaymentTransactionCreateNestedManyWithoutPaymentInput
    refunds?: RefundTransactionCreateNestedManyWithoutPaymentInput
    auditEntries?: PaymentAuditEntryCreateNestedManyWithoutPaymentInput
    submissions?: ManualPaymentSubmissionCreateNestedManyWithoutPaymentInput
  }

  export type PaymentUncheckedCreateInput = {
    id: string
    orderId: string
    customerId: string
    version?: number
    authorizedAmount: bigint | number
    capturedAmount?: bigint | number
    refundedAmount?: bigint | number
    currency?: string
    status?: $Enums.PaymentStatus
    manualPaymentRequestedAt?: Date | string | null
    manualPaymentConfirmedAt?: Date | string | null
    manualPaymentConfirmedBy?: string | null
    manualPaymentRejectedAt?: Date | string | null
    manualPaymentRejectionReason?: string | null
    remainingPaymentRequestedAt?: Date | string | null
    remainingPaymentConfirmedAt?: Date | string | null
    remainingPaymentConfirmedBy?: string | null
    remainingPaymentRejectedAt?: Date | string | null
    remainingPaymentRejectionReason?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    transactions?: PaymentTransactionUncheckedCreateNestedManyWithoutPaymentInput
    refunds?: RefundTransactionUncheckedCreateNestedManyWithoutPaymentInput
    auditEntries?: PaymentAuditEntryUncheckedCreateNestedManyWithoutPaymentInput
    submissions?: ManualPaymentSubmissionUncheckedCreateNestedManyWithoutPaymentInput
  }

  export type PaymentUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    customerId?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    authorizedAmount?: BigIntFieldUpdateOperationsInput | bigint | number
    capturedAmount?: BigIntFieldUpdateOperationsInput | bigint | number
    refundedAmount?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    status?: EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus
    manualPaymentRequestedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    manualPaymentConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    manualPaymentConfirmedBy?: NullableStringFieldUpdateOperationsInput | string | null
    manualPaymentRejectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    manualPaymentRejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
    remainingPaymentRequestedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remainingPaymentConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remainingPaymentConfirmedBy?: NullableStringFieldUpdateOperationsInput | string | null
    remainingPaymentRejectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remainingPaymentRejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transactions?: PaymentTransactionUpdateManyWithoutPaymentNestedInput
    refunds?: RefundTransactionUpdateManyWithoutPaymentNestedInput
    auditEntries?: PaymentAuditEntryUpdateManyWithoutPaymentNestedInput
    submissions?: ManualPaymentSubmissionUpdateManyWithoutPaymentNestedInput
  }

  export type PaymentUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    customerId?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    authorizedAmount?: BigIntFieldUpdateOperationsInput | bigint | number
    capturedAmount?: BigIntFieldUpdateOperationsInput | bigint | number
    refundedAmount?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    status?: EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus
    manualPaymentRequestedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    manualPaymentConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    manualPaymentConfirmedBy?: NullableStringFieldUpdateOperationsInput | string | null
    manualPaymentRejectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    manualPaymentRejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
    remainingPaymentRequestedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remainingPaymentConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remainingPaymentConfirmedBy?: NullableStringFieldUpdateOperationsInput | string | null
    remainingPaymentRejectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remainingPaymentRejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transactions?: PaymentTransactionUncheckedUpdateManyWithoutPaymentNestedInput
    refunds?: RefundTransactionUncheckedUpdateManyWithoutPaymentNestedInput
    auditEntries?: PaymentAuditEntryUncheckedUpdateManyWithoutPaymentNestedInput
    submissions?: ManualPaymentSubmissionUncheckedUpdateManyWithoutPaymentNestedInput
  }

  export type PaymentCreateManyInput = {
    id: string
    orderId: string
    customerId: string
    version?: number
    authorizedAmount: bigint | number
    capturedAmount?: bigint | number
    refundedAmount?: bigint | number
    currency?: string
    status?: $Enums.PaymentStatus
    manualPaymentRequestedAt?: Date | string | null
    manualPaymentConfirmedAt?: Date | string | null
    manualPaymentConfirmedBy?: string | null
    manualPaymentRejectedAt?: Date | string | null
    manualPaymentRejectionReason?: string | null
    remainingPaymentRequestedAt?: Date | string | null
    remainingPaymentConfirmedAt?: Date | string | null
    remainingPaymentConfirmedBy?: string | null
    remainingPaymentRejectedAt?: Date | string | null
    remainingPaymentRejectionReason?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PaymentUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    customerId?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    authorizedAmount?: BigIntFieldUpdateOperationsInput | bigint | number
    capturedAmount?: BigIntFieldUpdateOperationsInput | bigint | number
    refundedAmount?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    status?: EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus
    manualPaymentRequestedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    manualPaymentConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    manualPaymentConfirmedBy?: NullableStringFieldUpdateOperationsInput | string | null
    manualPaymentRejectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    manualPaymentRejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
    remainingPaymentRequestedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remainingPaymentConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remainingPaymentConfirmedBy?: NullableStringFieldUpdateOperationsInput | string | null
    remainingPaymentRejectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remainingPaymentRejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    customerId?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    authorizedAmount?: BigIntFieldUpdateOperationsInput | bigint | number
    capturedAmount?: BigIntFieldUpdateOperationsInput | bigint | number
    refundedAmount?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    status?: EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus
    manualPaymentRequestedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    manualPaymentConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    manualPaymentConfirmedBy?: NullableStringFieldUpdateOperationsInput | string | null
    manualPaymentRejectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    manualPaymentRejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
    remainingPaymentRequestedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remainingPaymentConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remainingPaymentConfirmedBy?: NullableStringFieldUpdateOperationsInput | string | null
    remainingPaymentRejectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remainingPaymentRejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentTransactionCreateInput = {
    id: string
    type: $Enums.PaymentTransactionType
    method: $Enums.ManualPaymentMethodType
    walletPhone?: string | null
    instapayAddress?: string | null
    senderName?: string | null
    screenshotUrls?: PaymentTransactionCreatescreenshotUrlsInput | string[]
    reference?: string | null
    submittedAt?: Date | string
    payment: PaymentCreateNestedOneWithoutTransactionsInput
  }

  export type PaymentTransactionUncheckedCreateInput = {
    id: string
    paymentId: string
    type: $Enums.PaymentTransactionType
    method: $Enums.ManualPaymentMethodType
    walletPhone?: string | null
    instapayAddress?: string | null
    senderName?: string | null
    screenshotUrls?: PaymentTransactionCreatescreenshotUrlsInput | string[]
    reference?: string | null
    submittedAt?: Date | string
  }

  export type PaymentTransactionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumPaymentTransactionTypeFieldUpdateOperationsInput | $Enums.PaymentTransactionType
    method?: EnumManualPaymentMethodTypeFieldUpdateOperationsInput | $Enums.ManualPaymentMethodType
    walletPhone?: NullableStringFieldUpdateOperationsInput | string | null
    instapayAddress?: NullableStringFieldUpdateOperationsInput | string | null
    senderName?: NullableStringFieldUpdateOperationsInput | string | null
    screenshotUrls?: PaymentTransactionUpdatescreenshotUrlsInput | string[]
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    payment?: PaymentUpdateOneRequiredWithoutTransactionsNestedInput
  }

  export type PaymentTransactionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    paymentId?: StringFieldUpdateOperationsInput | string
    type?: EnumPaymentTransactionTypeFieldUpdateOperationsInput | $Enums.PaymentTransactionType
    method?: EnumManualPaymentMethodTypeFieldUpdateOperationsInput | $Enums.ManualPaymentMethodType
    walletPhone?: NullableStringFieldUpdateOperationsInput | string | null
    instapayAddress?: NullableStringFieldUpdateOperationsInput | string | null
    senderName?: NullableStringFieldUpdateOperationsInput | string | null
    screenshotUrls?: PaymentTransactionUpdatescreenshotUrlsInput | string[]
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentTransactionCreateManyInput = {
    id: string
    paymentId: string
    type: $Enums.PaymentTransactionType
    method: $Enums.ManualPaymentMethodType
    walletPhone?: string | null
    instapayAddress?: string | null
    senderName?: string | null
    screenshotUrls?: PaymentTransactionCreatescreenshotUrlsInput | string[]
    reference?: string | null
    submittedAt?: Date | string
  }

  export type PaymentTransactionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumPaymentTransactionTypeFieldUpdateOperationsInput | $Enums.PaymentTransactionType
    method?: EnumManualPaymentMethodTypeFieldUpdateOperationsInput | $Enums.ManualPaymentMethodType
    walletPhone?: NullableStringFieldUpdateOperationsInput | string | null
    instapayAddress?: NullableStringFieldUpdateOperationsInput | string | null
    senderName?: NullableStringFieldUpdateOperationsInput | string | null
    screenshotUrls?: PaymentTransactionUpdatescreenshotUrlsInput | string[]
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentTransactionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    paymentId?: StringFieldUpdateOperationsInput | string
    type?: EnumPaymentTransactionTypeFieldUpdateOperationsInput | $Enums.PaymentTransactionType
    method?: EnumManualPaymentMethodTypeFieldUpdateOperationsInput | $Enums.ManualPaymentMethodType
    walletPhone?: NullableStringFieldUpdateOperationsInput | string | null
    instapayAddress?: NullableStringFieldUpdateOperationsInput | string | null
    senderName?: NullableStringFieldUpdateOperationsInput | string | null
    screenshotUrls?: PaymentTransactionUpdatescreenshotUrlsInput | string[]
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RefundTransactionCreateInput = {
    id: string
    amount: bigint | number
    reason: string
    status?: string
    processedAt?: Date | string | null
    createdAt?: Date | string
    payment: PaymentCreateNestedOneWithoutRefundsInput
  }

  export type RefundTransactionUncheckedCreateInput = {
    id: string
    paymentId: string
    amount: bigint | number
    reason: string
    status?: string
    processedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type RefundTransactionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    amount?: BigIntFieldUpdateOperationsInput | bigint | number
    reason?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    payment?: PaymentUpdateOneRequiredWithoutRefundsNestedInput
  }

  export type RefundTransactionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    paymentId?: StringFieldUpdateOperationsInput | string
    amount?: BigIntFieldUpdateOperationsInput | bigint | number
    reason?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RefundTransactionCreateManyInput = {
    id: string
    paymentId: string
    amount: bigint | number
    reason: string
    status?: string
    processedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type RefundTransactionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    amount?: BigIntFieldUpdateOperationsInput | bigint | number
    reason?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RefundTransactionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    paymentId?: StringFieldUpdateOperationsInput | string
    amount?: BigIntFieldUpdateOperationsInput | bigint | number
    reason?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ManualPaymentSubmissionCreateInput = {
    id: string
    type: $Enums.PaymentTransactionType
    method: $Enums.ManualPaymentMethodType
    amount: bigint | number
    walletPhone?: string | null
    screenshotUrls?: ManualPaymentSubmissionCreatescreenshotUrlsInput | string[]
    status?: string
    submittedAt?: Date | string
    processedAt?: Date | string | null
    processedBy?: string | null
    rejectReason?: string | null
    payment: PaymentCreateNestedOneWithoutSubmissionsInput
  }

  export type ManualPaymentSubmissionUncheckedCreateInput = {
    id: string
    paymentId: string
    type: $Enums.PaymentTransactionType
    method: $Enums.ManualPaymentMethodType
    amount: bigint | number
    walletPhone?: string | null
    screenshotUrls?: ManualPaymentSubmissionCreatescreenshotUrlsInput | string[]
    status?: string
    submittedAt?: Date | string
    processedAt?: Date | string | null
    processedBy?: string | null
    rejectReason?: string | null
  }

  export type ManualPaymentSubmissionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumPaymentTransactionTypeFieldUpdateOperationsInput | $Enums.PaymentTransactionType
    method?: EnumManualPaymentMethodTypeFieldUpdateOperationsInput | $Enums.ManualPaymentMethodType
    amount?: BigIntFieldUpdateOperationsInput | bigint | number
    walletPhone?: NullableStringFieldUpdateOperationsInput | string | null
    screenshotUrls?: ManualPaymentSubmissionUpdatescreenshotUrlsInput | string[]
    status?: StringFieldUpdateOperationsInput | string
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processedBy?: NullableStringFieldUpdateOperationsInput | string | null
    rejectReason?: NullableStringFieldUpdateOperationsInput | string | null
    payment?: PaymentUpdateOneRequiredWithoutSubmissionsNestedInput
  }

  export type ManualPaymentSubmissionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    paymentId?: StringFieldUpdateOperationsInput | string
    type?: EnumPaymentTransactionTypeFieldUpdateOperationsInput | $Enums.PaymentTransactionType
    method?: EnumManualPaymentMethodTypeFieldUpdateOperationsInput | $Enums.ManualPaymentMethodType
    amount?: BigIntFieldUpdateOperationsInput | bigint | number
    walletPhone?: NullableStringFieldUpdateOperationsInput | string | null
    screenshotUrls?: ManualPaymentSubmissionUpdatescreenshotUrlsInput | string[]
    status?: StringFieldUpdateOperationsInput | string
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processedBy?: NullableStringFieldUpdateOperationsInput | string | null
    rejectReason?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ManualPaymentSubmissionCreateManyInput = {
    id: string
    paymentId: string
    type: $Enums.PaymentTransactionType
    method: $Enums.ManualPaymentMethodType
    amount: bigint | number
    walletPhone?: string | null
    screenshotUrls?: ManualPaymentSubmissionCreatescreenshotUrlsInput | string[]
    status?: string
    submittedAt?: Date | string
    processedAt?: Date | string | null
    processedBy?: string | null
    rejectReason?: string | null
  }

  export type ManualPaymentSubmissionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumPaymentTransactionTypeFieldUpdateOperationsInput | $Enums.PaymentTransactionType
    method?: EnumManualPaymentMethodTypeFieldUpdateOperationsInput | $Enums.ManualPaymentMethodType
    amount?: BigIntFieldUpdateOperationsInput | bigint | number
    walletPhone?: NullableStringFieldUpdateOperationsInput | string | null
    screenshotUrls?: ManualPaymentSubmissionUpdatescreenshotUrlsInput | string[]
    status?: StringFieldUpdateOperationsInput | string
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processedBy?: NullableStringFieldUpdateOperationsInput | string | null
    rejectReason?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ManualPaymentSubmissionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    paymentId?: StringFieldUpdateOperationsInput | string
    type?: EnumPaymentTransactionTypeFieldUpdateOperationsInput | $Enums.PaymentTransactionType
    method?: EnumManualPaymentMethodTypeFieldUpdateOperationsInput | $Enums.ManualPaymentMethodType
    amount?: BigIntFieldUpdateOperationsInput | bigint | number
    walletPhone?: NullableStringFieldUpdateOperationsInput | string | null
    screenshotUrls?: ManualPaymentSubmissionUpdatescreenshotUrlsInput | string[]
    status?: StringFieldUpdateOperationsInput | string
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processedBy?: NullableStringFieldUpdateOperationsInput | string | null
    rejectReason?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type PaymentAuditEntryCreateInput = {
    id: string
    action: $Enums.PaymentAuditActionType
    details: string
    actorId?: string | null
    occurredAt?: Date | string
    payment: PaymentCreateNestedOneWithoutAuditEntriesInput
  }

  export type PaymentAuditEntryUncheckedCreateInput = {
    id: string
    paymentId: string
    action: $Enums.PaymentAuditActionType
    details: string
    actorId?: string | null
    occurredAt?: Date | string
  }

  export type PaymentAuditEntryUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: EnumPaymentAuditActionTypeFieldUpdateOperationsInput | $Enums.PaymentAuditActionType
    details?: StringFieldUpdateOperationsInput | string
    actorId?: NullableStringFieldUpdateOperationsInput | string | null
    occurredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    payment?: PaymentUpdateOneRequiredWithoutAuditEntriesNestedInput
  }

  export type PaymentAuditEntryUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    paymentId?: StringFieldUpdateOperationsInput | string
    action?: EnumPaymentAuditActionTypeFieldUpdateOperationsInput | $Enums.PaymentAuditActionType
    details?: StringFieldUpdateOperationsInput | string
    actorId?: NullableStringFieldUpdateOperationsInput | string | null
    occurredAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentAuditEntryCreateManyInput = {
    id: string
    paymentId: string
    action: $Enums.PaymentAuditActionType
    details: string
    actorId?: string | null
    occurredAt?: Date | string
  }

  export type PaymentAuditEntryUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: EnumPaymentAuditActionTypeFieldUpdateOperationsInput | $Enums.PaymentAuditActionType
    details?: StringFieldUpdateOperationsInput | string
    actorId?: NullableStringFieldUpdateOperationsInput | string | null
    occurredAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentAuditEntryUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    paymentId?: StringFieldUpdateOperationsInput | string
    action?: EnumPaymentAuditActionTypeFieldUpdateOperationsInput | $Enums.PaymentAuditActionType
    details?: StringFieldUpdateOperationsInput | string
    actorId?: NullableStringFieldUpdateOperationsInput | string | null
    occurredAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OutboxEventCreateInput = {
    id?: string
    aggregateType: string
    aggregateId: string
    eventType: string
    payload: JsonNullValueInput | InputJsonValue
    status?: string
    createdAt?: Date | string
    processedAt?: Date | string | null
  }

  export type OutboxEventUncheckedCreateInput = {
    id?: string
    aggregateType: string
    aggregateId: string
    eventType: string
    payload: JsonNullValueInput | InputJsonValue
    status?: string
    createdAt?: Date | string
    processedAt?: Date | string | null
  }

  export type OutboxEventUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    aggregateType?: StringFieldUpdateOperationsInput | string
    aggregateId?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    payload?: JsonNullValueInput | InputJsonValue
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type OutboxEventUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    aggregateType?: StringFieldUpdateOperationsInput | string
    aggregateId?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    payload?: JsonNullValueInput | InputJsonValue
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type OutboxEventCreateManyInput = {
    id?: string
    aggregateType: string
    aggregateId: string
    eventType: string
    payload: JsonNullValueInput | InputJsonValue
    status?: string
    createdAt?: Date | string
    processedAt?: Date | string | null
  }

  export type OutboxEventUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    aggregateType?: StringFieldUpdateOperationsInput | string
    aggregateId?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    payload?: JsonNullValueInput | InputJsonValue
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type OutboxEventUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    aggregateType?: StringFieldUpdateOperationsInput | string
    aggregateId?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    payload?: JsonNullValueInput | InputJsonValue
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type BigIntFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntFilter<$PrismaModel> | bigint | number
  }

  export type EnumPaymentStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentStatus | EnumPaymentStatusFieldRefInput<$PrismaModel>
    in?: $Enums.PaymentStatus[] | ListEnumPaymentStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.PaymentStatus[] | ListEnumPaymentStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumPaymentStatusFilter<$PrismaModel> | $Enums.PaymentStatus
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type PaymentTransactionListRelationFilter = {
    every?: PaymentTransactionWhereInput
    some?: PaymentTransactionWhereInput
    none?: PaymentTransactionWhereInput
  }

  export type RefundTransactionListRelationFilter = {
    every?: RefundTransactionWhereInput
    some?: RefundTransactionWhereInput
    none?: RefundTransactionWhereInput
  }

  export type PaymentAuditEntryListRelationFilter = {
    every?: PaymentAuditEntryWhereInput
    some?: PaymentAuditEntryWhereInput
    none?: PaymentAuditEntryWhereInput
  }

  export type ManualPaymentSubmissionListRelationFilter = {
    every?: ManualPaymentSubmissionWhereInput
    some?: ManualPaymentSubmissionWhereInput
    none?: ManualPaymentSubmissionWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type PaymentTransactionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RefundTransactionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PaymentAuditEntryOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ManualPaymentSubmissionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PaymentCountOrderByAggregateInput = {
    id?: SortOrder
    orderId?: SortOrder
    customerId?: SortOrder
    version?: SortOrder
    authorizedAmount?: SortOrder
    capturedAmount?: SortOrder
    refundedAmount?: SortOrder
    currency?: SortOrder
    status?: SortOrder
    manualPaymentRequestedAt?: SortOrder
    manualPaymentConfirmedAt?: SortOrder
    manualPaymentConfirmedBy?: SortOrder
    manualPaymentRejectedAt?: SortOrder
    manualPaymentRejectionReason?: SortOrder
    remainingPaymentRequestedAt?: SortOrder
    remainingPaymentConfirmedAt?: SortOrder
    remainingPaymentConfirmedBy?: SortOrder
    remainingPaymentRejectedAt?: SortOrder
    remainingPaymentRejectionReason?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PaymentAvgOrderByAggregateInput = {
    version?: SortOrder
    authorizedAmount?: SortOrder
    capturedAmount?: SortOrder
    refundedAmount?: SortOrder
  }

  export type PaymentMaxOrderByAggregateInput = {
    id?: SortOrder
    orderId?: SortOrder
    customerId?: SortOrder
    version?: SortOrder
    authorizedAmount?: SortOrder
    capturedAmount?: SortOrder
    refundedAmount?: SortOrder
    currency?: SortOrder
    status?: SortOrder
    manualPaymentRequestedAt?: SortOrder
    manualPaymentConfirmedAt?: SortOrder
    manualPaymentConfirmedBy?: SortOrder
    manualPaymentRejectedAt?: SortOrder
    manualPaymentRejectionReason?: SortOrder
    remainingPaymentRequestedAt?: SortOrder
    remainingPaymentConfirmedAt?: SortOrder
    remainingPaymentConfirmedBy?: SortOrder
    remainingPaymentRejectedAt?: SortOrder
    remainingPaymentRejectionReason?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PaymentMinOrderByAggregateInput = {
    id?: SortOrder
    orderId?: SortOrder
    customerId?: SortOrder
    version?: SortOrder
    authorizedAmount?: SortOrder
    capturedAmount?: SortOrder
    refundedAmount?: SortOrder
    currency?: SortOrder
    status?: SortOrder
    manualPaymentRequestedAt?: SortOrder
    manualPaymentConfirmedAt?: SortOrder
    manualPaymentConfirmedBy?: SortOrder
    manualPaymentRejectedAt?: SortOrder
    manualPaymentRejectionReason?: SortOrder
    remainingPaymentRequestedAt?: SortOrder
    remainingPaymentConfirmedAt?: SortOrder
    remainingPaymentConfirmedBy?: SortOrder
    remainingPaymentRejectedAt?: SortOrder
    remainingPaymentRejectionReason?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PaymentSumOrderByAggregateInput = {
    version?: SortOrder
    authorizedAmount?: SortOrder
    capturedAmount?: SortOrder
    refundedAmount?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type BigIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntWithAggregatesFilter<$PrismaModel> | bigint | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedBigIntFilter<$PrismaModel>
    _min?: NestedBigIntFilter<$PrismaModel>
    _max?: NestedBigIntFilter<$PrismaModel>
  }

  export type EnumPaymentStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentStatus | EnumPaymentStatusFieldRefInput<$PrismaModel>
    in?: $Enums.PaymentStatus[] | ListEnumPaymentStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.PaymentStatus[] | ListEnumPaymentStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumPaymentStatusWithAggregatesFilter<$PrismaModel> | $Enums.PaymentStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPaymentStatusFilter<$PrismaModel>
    _max?: NestedEnumPaymentStatusFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type EnumPaymentTransactionTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentTransactionType | EnumPaymentTransactionTypeFieldRefInput<$PrismaModel>
    in?: $Enums.PaymentTransactionType[] | ListEnumPaymentTransactionTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.PaymentTransactionType[] | ListEnumPaymentTransactionTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumPaymentTransactionTypeFilter<$PrismaModel> | $Enums.PaymentTransactionType
  }

  export type EnumManualPaymentMethodTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.ManualPaymentMethodType | EnumManualPaymentMethodTypeFieldRefInput<$PrismaModel>
    in?: $Enums.ManualPaymentMethodType[] | ListEnumManualPaymentMethodTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ManualPaymentMethodType[] | ListEnumManualPaymentMethodTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumManualPaymentMethodTypeFilter<$PrismaModel> | $Enums.ManualPaymentMethodType
  }

  export type StringNullableListFilter<$PrismaModel = never> = {
    equals?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    has?: string | StringFieldRefInput<$PrismaModel> | null
    hasEvery?: string[] | ListStringFieldRefInput<$PrismaModel>
    hasSome?: string[] | ListStringFieldRefInput<$PrismaModel>
    isEmpty?: boolean
  }

  export type PaymentRelationFilter = {
    is?: PaymentWhereInput
    isNot?: PaymentWhereInput
  }

  export type PaymentTransactionCountOrderByAggregateInput = {
    id?: SortOrder
    paymentId?: SortOrder
    type?: SortOrder
    method?: SortOrder
    walletPhone?: SortOrder
    instapayAddress?: SortOrder
    senderName?: SortOrder
    screenshotUrls?: SortOrder
    reference?: SortOrder
    submittedAt?: SortOrder
  }

  export type PaymentTransactionMaxOrderByAggregateInput = {
    id?: SortOrder
    paymentId?: SortOrder
    type?: SortOrder
    method?: SortOrder
    walletPhone?: SortOrder
    instapayAddress?: SortOrder
    senderName?: SortOrder
    reference?: SortOrder
    submittedAt?: SortOrder
  }

  export type PaymentTransactionMinOrderByAggregateInput = {
    id?: SortOrder
    paymentId?: SortOrder
    type?: SortOrder
    method?: SortOrder
    walletPhone?: SortOrder
    instapayAddress?: SortOrder
    senderName?: SortOrder
    reference?: SortOrder
    submittedAt?: SortOrder
  }

  export type EnumPaymentTransactionTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentTransactionType | EnumPaymentTransactionTypeFieldRefInput<$PrismaModel>
    in?: $Enums.PaymentTransactionType[] | ListEnumPaymentTransactionTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.PaymentTransactionType[] | ListEnumPaymentTransactionTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumPaymentTransactionTypeWithAggregatesFilter<$PrismaModel> | $Enums.PaymentTransactionType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPaymentTransactionTypeFilter<$PrismaModel>
    _max?: NestedEnumPaymentTransactionTypeFilter<$PrismaModel>
  }

  export type EnumManualPaymentMethodTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ManualPaymentMethodType | EnumManualPaymentMethodTypeFieldRefInput<$PrismaModel>
    in?: $Enums.ManualPaymentMethodType[] | ListEnumManualPaymentMethodTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ManualPaymentMethodType[] | ListEnumManualPaymentMethodTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumManualPaymentMethodTypeWithAggregatesFilter<$PrismaModel> | $Enums.ManualPaymentMethodType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumManualPaymentMethodTypeFilter<$PrismaModel>
    _max?: NestedEnumManualPaymentMethodTypeFilter<$PrismaModel>
  }

  export type RefundTransactionCountOrderByAggregateInput = {
    id?: SortOrder
    paymentId?: SortOrder
    amount?: SortOrder
    reason?: SortOrder
    status?: SortOrder
    processedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type RefundTransactionAvgOrderByAggregateInput = {
    amount?: SortOrder
  }

  export type RefundTransactionMaxOrderByAggregateInput = {
    id?: SortOrder
    paymentId?: SortOrder
    amount?: SortOrder
    reason?: SortOrder
    status?: SortOrder
    processedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type RefundTransactionMinOrderByAggregateInput = {
    id?: SortOrder
    paymentId?: SortOrder
    amount?: SortOrder
    reason?: SortOrder
    status?: SortOrder
    processedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type RefundTransactionSumOrderByAggregateInput = {
    amount?: SortOrder
  }

  export type ManualPaymentSubmissionCountOrderByAggregateInput = {
    id?: SortOrder
    paymentId?: SortOrder
    type?: SortOrder
    method?: SortOrder
    amount?: SortOrder
    walletPhone?: SortOrder
    screenshotUrls?: SortOrder
    status?: SortOrder
    submittedAt?: SortOrder
    processedAt?: SortOrder
    processedBy?: SortOrder
    rejectReason?: SortOrder
  }

  export type ManualPaymentSubmissionAvgOrderByAggregateInput = {
    amount?: SortOrder
  }

  export type ManualPaymentSubmissionMaxOrderByAggregateInput = {
    id?: SortOrder
    paymentId?: SortOrder
    type?: SortOrder
    method?: SortOrder
    amount?: SortOrder
    walletPhone?: SortOrder
    status?: SortOrder
    submittedAt?: SortOrder
    processedAt?: SortOrder
    processedBy?: SortOrder
    rejectReason?: SortOrder
  }

  export type ManualPaymentSubmissionMinOrderByAggregateInput = {
    id?: SortOrder
    paymentId?: SortOrder
    type?: SortOrder
    method?: SortOrder
    amount?: SortOrder
    walletPhone?: SortOrder
    status?: SortOrder
    submittedAt?: SortOrder
    processedAt?: SortOrder
    processedBy?: SortOrder
    rejectReason?: SortOrder
  }

  export type ManualPaymentSubmissionSumOrderByAggregateInput = {
    amount?: SortOrder
  }

  export type EnumPaymentAuditActionTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentAuditActionType | EnumPaymentAuditActionTypeFieldRefInput<$PrismaModel>
    in?: $Enums.PaymentAuditActionType[] | ListEnumPaymentAuditActionTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.PaymentAuditActionType[] | ListEnumPaymentAuditActionTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumPaymentAuditActionTypeFilter<$PrismaModel> | $Enums.PaymentAuditActionType
  }

  export type PaymentAuditEntryCountOrderByAggregateInput = {
    id?: SortOrder
    paymentId?: SortOrder
    action?: SortOrder
    details?: SortOrder
    actorId?: SortOrder
    occurredAt?: SortOrder
  }

  export type PaymentAuditEntryMaxOrderByAggregateInput = {
    id?: SortOrder
    paymentId?: SortOrder
    action?: SortOrder
    details?: SortOrder
    actorId?: SortOrder
    occurredAt?: SortOrder
  }

  export type PaymentAuditEntryMinOrderByAggregateInput = {
    id?: SortOrder
    paymentId?: SortOrder
    action?: SortOrder
    details?: SortOrder
    actorId?: SortOrder
    occurredAt?: SortOrder
  }

  export type EnumPaymentAuditActionTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentAuditActionType | EnumPaymentAuditActionTypeFieldRefInput<$PrismaModel>
    in?: $Enums.PaymentAuditActionType[] | ListEnumPaymentAuditActionTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.PaymentAuditActionType[] | ListEnumPaymentAuditActionTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumPaymentAuditActionTypeWithAggregatesFilter<$PrismaModel> | $Enums.PaymentAuditActionType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPaymentAuditActionTypeFilter<$PrismaModel>
    _max?: NestedEnumPaymentAuditActionTypeFilter<$PrismaModel>
  }
  export type JsonFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type OutboxEventCountOrderByAggregateInput = {
    id?: SortOrder
    aggregateType?: SortOrder
    aggregateId?: SortOrder
    eventType?: SortOrder
    payload?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    processedAt?: SortOrder
  }

  export type OutboxEventMaxOrderByAggregateInput = {
    id?: SortOrder
    aggregateType?: SortOrder
    aggregateId?: SortOrder
    eventType?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    processedAt?: SortOrder
  }

  export type OutboxEventMinOrderByAggregateInput = {
    id?: SortOrder
    aggregateType?: SortOrder
    aggregateId?: SortOrder
    eventType?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    processedAt?: SortOrder
  }
  export type JsonWithAggregatesFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
  }

  export type PaymentTransactionCreateNestedManyWithoutPaymentInput = {
    create?: XOR<PaymentTransactionCreateWithoutPaymentInput, PaymentTransactionUncheckedCreateWithoutPaymentInput> | PaymentTransactionCreateWithoutPaymentInput[] | PaymentTransactionUncheckedCreateWithoutPaymentInput[]
    connectOrCreate?: PaymentTransactionCreateOrConnectWithoutPaymentInput | PaymentTransactionCreateOrConnectWithoutPaymentInput[]
    createMany?: PaymentTransactionCreateManyPaymentInputEnvelope
    connect?: PaymentTransactionWhereUniqueInput | PaymentTransactionWhereUniqueInput[]
  }

  export type RefundTransactionCreateNestedManyWithoutPaymentInput = {
    create?: XOR<RefundTransactionCreateWithoutPaymentInput, RefundTransactionUncheckedCreateWithoutPaymentInput> | RefundTransactionCreateWithoutPaymentInput[] | RefundTransactionUncheckedCreateWithoutPaymentInput[]
    connectOrCreate?: RefundTransactionCreateOrConnectWithoutPaymentInput | RefundTransactionCreateOrConnectWithoutPaymentInput[]
    createMany?: RefundTransactionCreateManyPaymentInputEnvelope
    connect?: RefundTransactionWhereUniqueInput | RefundTransactionWhereUniqueInput[]
  }

  export type PaymentAuditEntryCreateNestedManyWithoutPaymentInput = {
    create?: XOR<PaymentAuditEntryCreateWithoutPaymentInput, PaymentAuditEntryUncheckedCreateWithoutPaymentInput> | PaymentAuditEntryCreateWithoutPaymentInput[] | PaymentAuditEntryUncheckedCreateWithoutPaymentInput[]
    connectOrCreate?: PaymentAuditEntryCreateOrConnectWithoutPaymentInput | PaymentAuditEntryCreateOrConnectWithoutPaymentInput[]
    createMany?: PaymentAuditEntryCreateManyPaymentInputEnvelope
    connect?: PaymentAuditEntryWhereUniqueInput | PaymentAuditEntryWhereUniqueInput[]
  }

  export type ManualPaymentSubmissionCreateNestedManyWithoutPaymentInput = {
    create?: XOR<ManualPaymentSubmissionCreateWithoutPaymentInput, ManualPaymentSubmissionUncheckedCreateWithoutPaymentInput> | ManualPaymentSubmissionCreateWithoutPaymentInput[] | ManualPaymentSubmissionUncheckedCreateWithoutPaymentInput[]
    connectOrCreate?: ManualPaymentSubmissionCreateOrConnectWithoutPaymentInput | ManualPaymentSubmissionCreateOrConnectWithoutPaymentInput[]
    createMany?: ManualPaymentSubmissionCreateManyPaymentInputEnvelope
    connect?: ManualPaymentSubmissionWhereUniqueInput | ManualPaymentSubmissionWhereUniqueInput[]
  }

  export type PaymentTransactionUncheckedCreateNestedManyWithoutPaymentInput = {
    create?: XOR<PaymentTransactionCreateWithoutPaymentInput, PaymentTransactionUncheckedCreateWithoutPaymentInput> | PaymentTransactionCreateWithoutPaymentInput[] | PaymentTransactionUncheckedCreateWithoutPaymentInput[]
    connectOrCreate?: PaymentTransactionCreateOrConnectWithoutPaymentInput | PaymentTransactionCreateOrConnectWithoutPaymentInput[]
    createMany?: PaymentTransactionCreateManyPaymentInputEnvelope
    connect?: PaymentTransactionWhereUniqueInput | PaymentTransactionWhereUniqueInput[]
  }

  export type RefundTransactionUncheckedCreateNestedManyWithoutPaymentInput = {
    create?: XOR<RefundTransactionCreateWithoutPaymentInput, RefundTransactionUncheckedCreateWithoutPaymentInput> | RefundTransactionCreateWithoutPaymentInput[] | RefundTransactionUncheckedCreateWithoutPaymentInput[]
    connectOrCreate?: RefundTransactionCreateOrConnectWithoutPaymentInput | RefundTransactionCreateOrConnectWithoutPaymentInput[]
    createMany?: RefundTransactionCreateManyPaymentInputEnvelope
    connect?: RefundTransactionWhereUniqueInput | RefundTransactionWhereUniqueInput[]
  }

  export type PaymentAuditEntryUncheckedCreateNestedManyWithoutPaymentInput = {
    create?: XOR<PaymentAuditEntryCreateWithoutPaymentInput, PaymentAuditEntryUncheckedCreateWithoutPaymentInput> | PaymentAuditEntryCreateWithoutPaymentInput[] | PaymentAuditEntryUncheckedCreateWithoutPaymentInput[]
    connectOrCreate?: PaymentAuditEntryCreateOrConnectWithoutPaymentInput | PaymentAuditEntryCreateOrConnectWithoutPaymentInput[]
    createMany?: PaymentAuditEntryCreateManyPaymentInputEnvelope
    connect?: PaymentAuditEntryWhereUniqueInput | PaymentAuditEntryWhereUniqueInput[]
  }

  export type ManualPaymentSubmissionUncheckedCreateNestedManyWithoutPaymentInput = {
    create?: XOR<ManualPaymentSubmissionCreateWithoutPaymentInput, ManualPaymentSubmissionUncheckedCreateWithoutPaymentInput> | ManualPaymentSubmissionCreateWithoutPaymentInput[] | ManualPaymentSubmissionUncheckedCreateWithoutPaymentInput[]
    connectOrCreate?: ManualPaymentSubmissionCreateOrConnectWithoutPaymentInput | ManualPaymentSubmissionCreateOrConnectWithoutPaymentInput[]
    createMany?: ManualPaymentSubmissionCreateManyPaymentInputEnvelope
    connect?: ManualPaymentSubmissionWhereUniqueInput | ManualPaymentSubmissionWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type BigIntFieldUpdateOperationsInput = {
    set?: bigint | number
    increment?: bigint | number
    decrement?: bigint | number
    multiply?: bigint | number
    divide?: bigint | number
  }

  export type EnumPaymentStatusFieldUpdateOperationsInput = {
    set?: $Enums.PaymentStatus
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type PaymentTransactionUpdateManyWithoutPaymentNestedInput = {
    create?: XOR<PaymentTransactionCreateWithoutPaymentInput, PaymentTransactionUncheckedCreateWithoutPaymentInput> | PaymentTransactionCreateWithoutPaymentInput[] | PaymentTransactionUncheckedCreateWithoutPaymentInput[]
    connectOrCreate?: PaymentTransactionCreateOrConnectWithoutPaymentInput | PaymentTransactionCreateOrConnectWithoutPaymentInput[]
    upsert?: PaymentTransactionUpsertWithWhereUniqueWithoutPaymentInput | PaymentTransactionUpsertWithWhereUniqueWithoutPaymentInput[]
    createMany?: PaymentTransactionCreateManyPaymentInputEnvelope
    set?: PaymentTransactionWhereUniqueInput | PaymentTransactionWhereUniqueInput[]
    disconnect?: PaymentTransactionWhereUniqueInput | PaymentTransactionWhereUniqueInput[]
    delete?: PaymentTransactionWhereUniqueInput | PaymentTransactionWhereUniqueInput[]
    connect?: PaymentTransactionWhereUniqueInput | PaymentTransactionWhereUniqueInput[]
    update?: PaymentTransactionUpdateWithWhereUniqueWithoutPaymentInput | PaymentTransactionUpdateWithWhereUniqueWithoutPaymentInput[]
    updateMany?: PaymentTransactionUpdateManyWithWhereWithoutPaymentInput | PaymentTransactionUpdateManyWithWhereWithoutPaymentInput[]
    deleteMany?: PaymentTransactionScalarWhereInput | PaymentTransactionScalarWhereInput[]
  }

  export type RefundTransactionUpdateManyWithoutPaymentNestedInput = {
    create?: XOR<RefundTransactionCreateWithoutPaymentInput, RefundTransactionUncheckedCreateWithoutPaymentInput> | RefundTransactionCreateWithoutPaymentInput[] | RefundTransactionUncheckedCreateWithoutPaymentInput[]
    connectOrCreate?: RefundTransactionCreateOrConnectWithoutPaymentInput | RefundTransactionCreateOrConnectWithoutPaymentInput[]
    upsert?: RefundTransactionUpsertWithWhereUniqueWithoutPaymentInput | RefundTransactionUpsertWithWhereUniqueWithoutPaymentInput[]
    createMany?: RefundTransactionCreateManyPaymentInputEnvelope
    set?: RefundTransactionWhereUniqueInput | RefundTransactionWhereUniqueInput[]
    disconnect?: RefundTransactionWhereUniqueInput | RefundTransactionWhereUniqueInput[]
    delete?: RefundTransactionWhereUniqueInput | RefundTransactionWhereUniqueInput[]
    connect?: RefundTransactionWhereUniqueInput | RefundTransactionWhereUniqueInput[]
    update?: RefundTransactionUpdateWithWhereUniqueWithoutPaymentInput | RefundTransactionUpdateWithWhereUniqueWithoutPaymentInput[]
    updateMany?: RefundTransactionUpdateManyWithWhereWithoutPaymentInput | RefundTransactionUpdateManyWithWhereWithoutPaymentInput[]
    deleteMany?: RefundTransactionScalarWhereInput | RefundTransactionScalarWhereInput[]
  }

  export type PaymentAuditEntryUpdateManyWithoutPaymentNestedInput = {
    create?: XOR<PaymentAuditEntryCreateWithoutPaymentInput, PaymentAuditEntryUncheckedCreateWithoutPaymentInput> | PaymentAuditEntryCreateWithoutPaymentInput[] | PaymentAuditEntryUncheckedCreateWithoutPaymentInput[]
    connectOrCreate?: PaymentAuditEntryCreateOrConnectWithoutPaymentInput | PaymentAuditEntryCreateOrConnectWithoutPaymentInput[]
    upsert?: PaymentAuditEntryUpsertWithWhereUniqueWithoutPaymentInput | PaymentAuditEntryUpsertWithWhereUniqueWithoutPaymentInput[]
    createMany?: PaymentAuditEntryCreateManyPaymentInputEnvelope
    set?: PaymentAuditEntryWhereUniqueInput | PaymentAuditEntryWhereUniqueInput[]
    disconnect?: PaymentAuditEntryWhereUniqueInput | PaymentAuditEntryWhereUniqueInput[]
    delete?: PaymentAuditEntryWhereUniqueInput | PaymentAuditEntryWhereUniqueInput[]
    connect?: PaymentAuditEntryWhereUniqueInput | PaymentAuditEntryWhereUniqueInput[]
    update?: PaymentAuditEntryUpdateWithWhereUniqueWithoutPaymentInput | PaymentAuditEntryUpdateWithWhereUniqueWithoutPaymentInput[]
    updateMany?: PaymentAuditEntryUpdateManyWithWhereWithoutPaymentInput | PaymentAuditEntryUpdateManyWithWhereWithoutPaymentInput[]
    deleteMany?: PaymentAuditEntryScalarWhereInput | PaymentAuditEntryScalarWhereInput[]
  }

  export type ManualPaymentSubmissionUpdateManyWithoutPaymentNestedInput = {
    create?: XOR<ManualPaymentSubmissionCreateWithoutPaymentInput, ManualPaymentSubmissionUncheckedCreateWithoutPaymentInput> | ManualPaymentSubmissionCreateWithoutPaymentInput[] | ManualPaymentSubmissionUncheckedCreateWithoutPaymentInput[]
    connectOrCreate?: ManualPaymentSubmissionCreateOrConnectWithoutPaymentInput | ManualPaymentSubmissionCreateOrConnectWithoutPaymentInput[]
    upsert?: ManualPaymentSubmissionUpsertWithWhereUniqueWithoutPaymentInput | ManualPaymentSubmissionUpsertWithWhereUniqueWithoutPaymentInput[]
    createMany?: ManualPaymentSubmissionCreateManyPaymentInputEnvelope
    set?: ManualPaymentSubmissionWhereUniqueInput | ManualPaymentSubmissionWhereUniqueInput[]
    disconnect?: ManualPaymentSubmissionWhereUniqueInput | ManualPaymentSubmissionWhereUniqueInput[]
    delete?: ManualPaymentSubmissionWhereUniqueInput | ManualPaymentSubmissionWhereUniqueInput[]
    connect?: ManualPaymentSubmissionWhereUniqueInput | ManualPaymentSubmissionWhereUniqueInput[]
    update?: ManualPaymentSubmissionUpdateWithWhereUniqueWithoutPaymentInput | ManualPaymentSubmissionUpdateWithWhereUniqueWithoutPaymentInput[]
    updateMany?: ManualPaymentSubmissionUpdateManyWithWhereWithoutPaymentInput | ManualPaymentSubmissionUpdateManyWithWhereWithoutPaymentInput[]
    deleteMany?: ManualPaymentSubmissionScalarWhereInput | ManualPaymentSubmissionScalarWhereInput[]
  }

  export type PaymentTransactionUncheckedUpdateManyWithoutPaymentNestedInput = {
    create?: XOR<PaymentTransactionCreateWithoutPaymentInput, PaymentTransactionUncheckedCreateWithoutPaymentInput> | PaymentTransactionCreateWithoutPaymentInput[] | PaymentTransactionUncheckedCreateWithoutPaymentInput[]
    connectOrCreate?: PaymentTransactionCreateOrConnectWithoutPaymentInput | PaymentTransactionCreateOrConnectWithoutPaymentInput[]
    upsert?: PaymentTransactionUpsertWithWhereUniqueWithoutPaymentInput | PaymentTransactionUpsertWithWhereUniqueWithoutPaymentInput[]
    createMany?: PaymentTransactionCreateManyPaymentInputEnvelope
    set?: PaymentTransactionWhereUniqueInput | PaymentTransactionWhereUniqueInput[]
    disconnect?: PaymentTransactionWhereUniqueInput | PaymentTransactionWhereUniqueInput[]
    delete?: PaymentTransactionWhereUniqueInput | PaymentTransactionWhereUniqueInput[]
    connect?: PaymentTransactionWhereUniqueInput | PaymentTransactionWhereUniqueInput[]
    update?: PaymentTransactionUpdateWithWhereUniqueWithoutPaymentInput | PaymentTransactionUpdateWithWhereUniqueWithoutPaymentInput[]
    updateMany?: PaymentTransactionUpdateManyWithWhereWithoutPaymentInput | PaymentTransactionUpdateManyWithWhereWithoutPaymentInput[]
    deleteMany?: PaymentTransactionScalarWhereInput | PaymentTransactionScalarWhereInput[]
  }

  export type RefundTransactionUncheckedUpdateManyWithoutPaymentNestedInput = {
    create?: XOR<RefundTransactionCreateWithoutPaymentInput, RefundTransactionUncheckedCreateWithoutPaymentInput> | RefundTransactionCreateWithoutPaymentInput[] | RefundTransactionUncheckedCreateWithoutPaymentInput[]
    connectOrCreate?: RefundTransactionCreateOrConnectWithoutPaymentInput | RefundTransactionCreateOrConnectWithoutPaymentInput[]
    upsert?: RefundTransactionUpsertWithWhereUniqueWithoutPaymentInput | RefundTransactionUpsertWithWhereUniqueWithoutPaymentInput[]
    createMany?: RefundTransactionCreateManyPaymentInputEnvelope
    set?: RefundTransactionWhereUniqueInput | RefundTransactionWhereUniqueInput[]
    disconnect?: RefundTransactionWhereUniqueInput | RefundTransactionWhereUniqueInput[]
    delete?: RefundTransactionWhereUniqueInput | RefundTransactionWhereUniqueInput[]
    connect?: RefundTransactionWhereUniqueInput | RefundTransactionWhereUniqueInput[]
    update?: RefundTransactionUpdateWithWhereUniqueWithoutPaymentInput | RefundTransactionUpdateWithWhereUniqueWithoutPaymentInput[]
    updateMany?: RefundTransactionUpdateManyWithWhereWithoutPaymentInput | RefundTransactionUpdateManyWithWhereWithoutPaymentInput[]
    deleteMany?: RefundTransactionScalarWhereInput | RefundTransactionScalarWhereInput[]
  }

  export type PaymentAuditEntryUncheckedUpdateManyWithoutPaymentNestedInput = {
    create?: XOR<PaymentAuditEntryCreateWithoutPaymentInput, PaymentAuditEntryUncheckedCreateWithoutPaymentInput> | PaymentAuditEntryCreateWithoutPaymentInput[] | PaymentAuditEntryUncheckedCreateWithoutPaymentInput[]
    connectOrCreate?: PaymentAuditEntryCreateOrConnectWithoutPaymentInput | PaymentAuditEntryCreateOrConnectWithoutPaymentInput[]
    upsert?: PaymentAuditEntryUpsertWithWhereUniqueWithoutPaymentInput | PaymentAuditEntryUpsertWithWhereUniqueWithoutPaymentInput[]
    createMany?: PaymentAuditEntryCreateManyPaymentInputEnvelope
    set?: PaymentAuditEntryWhereUniqueInput | PaymentAuditEntryWhereUniqueInput[]
    disconnect?: PaymentAuditEntryWhereUniqueInput | PaymentAuditEntryWhereUniqueInput[]
    delete?: PaymentAuditEntryWhereUniqueInput | PaymentAuditEntryWhereUniqueInput[]
    connect?: PaymentAuditEntryWhereUniqueInput | PaymentAuditEntryWhereUniqueInput[]
    update?: PaymentAuditEntryUpdateWithWhereUniqueWithoutPaymentInput | PaymentAuditEntryUpdateWithWhereUniqueWithoutPaymentInput[]
    updateMany?: PaymentAuditEntryUpdateManyWithWhereWithoutPaymentInput | PaymentAuditEntryUpdateManyWithWhereWithoutPaymentInput[]
    deleteMany?: PaymentAuditEntryScalarWhereInput | PaymentAuditEntryScalarWhereInput[]
  }

  export type ManualPaymentSubmissionUncheckedUpdateManyWithoutPaymentNestedInput = {
    create?: XOR<ManualPaymentSubmissionCreateWithoutPaymentInput, ManualPaymentSubmissionUncheckedCreateWithoutPaymentInput> | ManualPaymentSubmissionCreateWithoutPaymentInput[] | ManualPaymentSubmissionUncheckedCreateWithoutPaymentInput[]
    connectOrCreate?: ManualPaymentSubmissionCreateOrConnectWithoutPaymentInput | ManualPaymentSubmissionCreateOrConnectWithoutPaymentInput[]
    upsert?: ManualPaymentSubmissionUpsertWithWhereUniqueWithoutPaymentInput | ManualPaymentSubmissionUpsertWithWhereUniqueWithoutPaymentInput[]
    createMany?: ManualPaymentSubmissionCreateManyPaymentInputEnvelope
    set?: ManualPaymentSubmissionWhereUniqueInput | ManualPaymentSubmissionWhereUniqueInput[]
    disconnect?: ManualPaymentSubmissionWhereUniqueInput | ManualPaymentSubmissionWhereUniqueInput[]
    delete?: ManualPaymentSubmissionWhereUniqueInput | ManualPaymentSubmissionWhereUniqueInput[]
    connect?: ManualPaymentSubmissionWhereUniqueInput | ManualPaymentSubmissionWhereUniqueInput[]
    update?: ManualPaymentSubmissionUpdateWithWhereUniqueWithoutPaymentInput | ManualPaymentSubmissionUpdateWithWhereUniqueWithoutPaymentInput[]
    updateMany?: ManualPaymentSubmissionUpdateManyWithWhereWithoutPaymentInput | ManualPaymentSubmissionUpdateManyWithWhereWithoutPaymentInput[]
    deleteMany?: ManualPaymentSubmissionScalarWhereInput | ManualPaymentSubmissionScalarWhereInput[]
  }

  export type PaymentTransactionCreatescreenshotUrlsInput = {
    set: string[]
  }

  export type PaymentCreateNestedOneWithoutTransactionsInput = {
    create?: XOR<PaymentCreateWithoutTransactionsInput, PaymentUncheckedCreateWithoutTransactionsInput>
    connectOrCreate?: PaymentCreateOrConnectWithoutTransactionsInput
    connect?: PaymentWhereUniqueInput
  }

  export type EnumPaymentTransactionTypeFieldUpdateOperationsInput = {
    set?: $Enums.PaymentTransactionType
  }

  export type EnumManualPaymentMethodTypeFieldUpdateOperationsInput = {
    set?: $Enums.ManualPaymentMethodType
  }

  export type PaymentTransactionUpdatescreenshotUrlsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type PaymentUpdateOneRequiredWithoutTransactionsNestedInput = {
    create?: XOR<PaymentCreateWithoutTransactionsInput, PaymentUncheckedCreateWithoutTransactionsInput>
    connectOrCreate?: PaymentCreateOrConnectWithoutTransactionsInput
    upsert?: PaymentUpsertWithoutTransactionsInput
    connect?: PaymentWhereUniqueInput
    update?: XOR<XOR<PaymentUpdateToOneWithWhereWithoutTransactionsInput, PaymentUpdateWithoutTransactionsInput>, PaymentUncheckedUpdateWithoutTransactionsInput>
  }

  export type PaymentCreateNestedOneWithoutRefundsInput = {
    create?: XOR<PaymentCreateWithoutRefundsInput, PaymentUncheckedCreateWithoutRefundsInput>
    connectOrCreate?: PaymentCreateOrConnectWithoutRefundsInput
    connect?: PaymentWhereUniqueInput
  }

  export type PaymentUpdateOneRequiredWithoutRefundsNestedInput = {
    create?: XOR<PaymentCreateWithoutRefundsInput, PaymentUncheckedCreateWithoutRefundsInput>
    connectOrCreate?: PaymentCreateOrConnectWithoutRefundsInput
    upsert?: PaymentUpsertWithoutRefundsInput
    connect?: PaymentWhereUniqueInput
    update?: XOR<XOR<PaymentUpdateToOneWithWhereWithoutRefundsInput, PaymentUpdateWithoutRefundsInput>, PaymentUncheckedUpdateWithoutRefundsInput>
  }

  export type ManualPaymentSubmissionCreatescreenshotUrlsInput = {
    set: string[]
  }

  export type PaymentCreateNestedOneWithoutSubmissionsInput = {
    create?: XOR<PaymentCreateWithoutSubmissionsInput, PaymentUncheckedCreateWithoutSubmissionsInput>
    connectOrCreate?: PaymentCreateOrConnectWithoutSubmissionsInput
    connect?: PaymentWhereUniqueInput
  }

  export type ManualPaymentSubmissionUpdatescreenshotUrlsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type PaymentUpdateOneRequiredWithoutSubmissionsNestedInput = {
    create?: XOR<PaymentCreateWithoutSubmissionsInput, PaymentUncheckedCreateWithoutSubmissionsInput>
    connectOrCreate?: PaymentCreateOrConnectWithoutSubmissionsInput
    upsert?: PaymentUpsertWithoutSubmissionsInput
    connect?: PaymentWhereUniqueInput
    update?: XOR<XOR<PaymentUpdateToOneWithWhereWithoutSubmissionsInput, PaymentUpdateWithoutSubmissionsInput>, PaymentUncheckedUpdateWithoutSubmissionsInput>
  }

  export type PaymentCreateNestedOneWithoutAuditEntriesInput = {
    create?: XOR<PaymentCreateWithoutAuditEntriesInput, PaymentUncheckedCreateWithoutAuditEntriesInput>
    connectOrCreate?: PaymentCreateOrConnectWithoutAuditEntriesInput
    connect?: PaymentWhereUniqueInput
  }

  export type EnumPaymentAuditActionTypeFieldUpdateOperationsInput = {
    set?: $Enums.PaymentAuditActionType
  }

  export type PaymentUpdateOneRequiredWithoutAuditEntriesNestedInput = {
    create?: XOR<PaymentCreateWithoutAuditEntriesInput, PaymentUncheckedCreateWithoutAuditEntriesInput>
    connectOrCreate?: PaymentCreateOrConnectWithoutAuditEntriesInput
    upsert?: PaymentUpsertWithoutAuditEntriesInput
    connect?: PaymentWhereUniqueInput
    update?: XOR<XOR<PaymentUpdateToOneWithWhereWithoutAuditEntriesInput, PaymentUpdateWithoutAuditEntriesInput>, PaymentUncheckedUpdateWithoutAuditEntriesInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedBigIntFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntFilter<$PrismaModel> | bigint | number
  }

  export type NestedEnumPaymentStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentStatus | EnumPaymentStatusFieldRefInput<$PrismaModel>
    in?: $Enums.PaymentStatus[] | ListEnumPaymentStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.PaymentStatus[] | ListEnumPaymentStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumPaymentStatusFilter<$PrismaModel> | $Enums.PaymentStatus
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedBigIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntWithAggregatesFilter<$PrismaModel> | bigint | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedBigIntFilter<$PrismaModel>
    _min?: NestedBigIntFilter<$PrismaModel>
    _max?: NestedBigIntFilter<$PrismaModel>
  }

  export type NestedEnumPaymentStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentStatus | EnumPaymentStatusFieldRefInput<$PrismaModel>
    in?: $Enums.PaymentStatus[] | ListEnumPaymentStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.PaymentStatus[] | ListEnumPaymentStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumPaymentStatusWithAggregatesFilter<$PrismaModel> | $Enums.PaymentStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPaymentStatusFilter<$PrismaModel>
    _max?: NestedEnumPaymentStatusFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedEnumPaymentTransactionTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentTransactionType | EnumPaymentTransactionTypeFieldRefInput<$PrismaModel>
    in?: $Enums.PaymentTransactionType[] | ListEnumPaymentTransactionTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.PaymentTransactionType[] | ListEnumPaymentTransactionTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumPaymentTransactionTypeFilter<$PrismaModel> | $Enums.PaymentTransactionType
  }

  export type NestedEnumManualPaymentMethodTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.ManualPaymentMethodType | EnumManualPaymentMethodTypeFieldRefInput<$PrismaModel>
    in?: $Enums.ManualPaymentMethodType[] | ListEnumManualPaymentMethodTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ManualPaymentMethodType[] | ListEnumManualPaymentMethodTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumManualPaymentMethodTypeFilter<$PrismaModel> | $Enums.ManualPaymentMethodType
  }

  export type NestedEnumPaymentTransactionTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentTransactionType | EnumPaymentTransactionTypeFieldRefInput<$PrismaModel>
    in?: $Enums.PaymentTransactionType[] | ListEnumPaymentTransactionTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.PaymentTransactionType[] | ListEnumPaymentTransactionTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumPaymentTransactionTypeWithAggregatesFilter<$PrismaModel> | $Enums.PaymentTransactionType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPaymentTransactionTypeFilter<$PrismaModel>
    _max?: NestedEnumPaymentTransactionTypeFilter<$PrismaModel>
  }

  export type NestedEnumManualPaymentMethodTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ManualPaymentMethodType | EnumManualPaymentMethodTypeFieldRefInput<$PrismaModel>
    in?: $Enums.ManualPaymentMethodType[] | ListEnumManualPaymentMethodTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ManualPaymentMethodType[] | ListEnumManualPaymentMethodTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumManualPaymentMethodTypeWithAggregatesFilter<$PrismaModel> | $Enums.ManualPaymentMethodType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumManualPaymentMethodTypeFilter<$PrismaModel>
    _max?: NestedEnumManualPaymentMethodTypeFilter<$PrismaModel>
  }

  export type NestedEnumPaymentAuditActionTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentAuditActionType | EnumPaymentAuditActionTypeFieldRefInput<$PrismaModel>
    in?: $Enums.PaymentAuditActionType[] | ListEnumPaymentAuditActionTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.PaymentAuditActionType[] | ListEnumPaymentAuditActionTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumPaymentAuditActionTypeFilter<$PrismaModel> | $Enums.PaymentAuditActionType
  }

  export type NestedEnumPaymentAuditActionTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentAuditActionType | EnumPaymentAuditActionTypeFieldRefInput<$PrismaModel>
    in?: $Enums.PaymentAuditActionType[] | ListEnumPaymentAuditActionTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.PaymentAuditActionType[] | ListEnumPaymentAuditActionTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumPaymentAuditActionTypeWithAggregatesFilter<$PrismaModel> | $Enums.PaymentAuditActionType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPaymentAuditActionTypeFilter<$PrismaModel>
    _max?: NestedEnumPaymentAuditActionTypeFilter<$PrismaModel>
  }
  export type NestedJsonFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type PaymentTransactionCreateWithoutPaymentInput = {
    id: string
    type: $Enums.PaymentTransactionType
    method: $Enums.ManualPaymentMethodType
    walletPhone?: string | null
    instapayAddress?: string | null
    senderName?: string | null
    screenshotUrls?: PaymentTransactionCreatescreenshotUrlsInput | string[]
    reference?: string | null
    submittedAt?: Date | string
  }

  export type PaymentTransactionUncheckedCreateWithoutPaymentInput = {
    id: string
    type: $Enums.PaymentTransactionType
    method: $Enums.ManualPaymentMethodType
    walletPhone?: string | null
    instapayAddress?: string | null
    senderName?: string | null
    screenshotUrls?: PaymentTransactionCreatescreenshotUrlsInput | string[]
    reference?: string | null
    submittedAt?: Date | string
  }

  export type PaymentTransactionCreateOrConnectWithoutPaymentInput = {
    where: PaymentTransactionWhereUniqueInput
    create: XOR<PaymentTransactionCreateWithoutPaymentInput, PaymentTransactionUncheckedCreateWithoutPaymentInput>
  }

  export type PaymentTransactionCreateManyPaymentInputEnvelope = {
    data: PaymentTransactionCreateManyPaymentInput | PaymentTransactionCreateManyPaymentInput[]
    skipDuplicates?: boolean
  }

  export type RefundTransactionCreateWithoutPaymentInput = {
    id: string
    amount: bigint | number
    reason: string
    status?: string
    processedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type RefundTransactionUncheckedCreateWithoutPaymentInput = {
    id: string
    amount: bigint | number
    reason: string
    status?: string
    processedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type RefundTransactionCreateOrConnectWithoutPaymentInput = {
    where: RefundTransactionWhereUniqueInput
    create: XOR<RefundTransactionCreateWithoutPaymentInput, RefundTransactionUncheckedCreateWithoutPaymentInput>
  }

  export type RefundTransactionCreateManyPaymentInputEnvelope = {
    data: RefundTransactionCreateManyPaymentInput | RefundTransactionCreateManyPaymentInput[]
    skipDuplicates?: boolean
  }

  export type PaymentAuditEntryCreateWithoutPaymentInput = {
    id: string
    action: $Enums.PaymentAuditActionType
    details: string
    actorId?: string | null
    occurredAt?: Date | string
  }

  export type PaymentAuditEntryUncheckedCreateWithoutPaymentInput = {
    id: string
    action: $Enums.PaymentAuditActionType
    details: string
    actorId?: string | null
    occurredAt?: Date | string
  }

  export type PaymentAuditEntryCreateOrConnectWithoutPaymentInput = {
    where: PaymentAuditEntryWhereUniqueInput
    create: XOR<PaymentAuditEntryCreateWithoutPaymentInput, PaymentAuditEntryUncheckedCreateWithoutPaymentInput>
  }

  export type PaymentAuditEntryCreateManyPaymentInputEnvelope = {
    data: PaymentAuditEntryCreateManyPaymentInput | PaymentAuditEntryCreateManyPaymentInput[]
    skipDuplicates?: boolean
  }

  export type ManualPaymentSubmissionCreateWithoutPaymentInput = {
    id: string
    type: $Enums.PaymentTransactionType
    method: $Enums.ManualPaymentMethodType
    amount: bigint | number
    walletPhone?: string | null
    screenshotUrls?: ManualPaymentSubmissionCreatescreenshotUrlsInput | string[]
    status?: string
    submittedAt?: Date | string
    processedAt?: Date | string | null
    processedBy?: string | null
    rejectReason?: string | null
  }

  export type ManualPaymentSubmissionUncheckedCreateWithoutPaymentInput = {
    id: string
    type: $Enums.PaymentTransactionType
    method: $Enums.ManualPaymentMethodType
    amount: bigint | number
    walletPhone?: string | null
    screenshotUrls?: ManualPaymentSubmissionCreatescreenshotUrlsInput | string[]
    status?: string
    submittedAt?: Date | string
    processedAt?: Date | string | null
    processedBy?: string | null
    rejectReason?: string | null
  }

  export type ManualPaymentSubmissionCreateOrConnectWithoutPaymentInput = {
    where: ManualPaymentSubmissionWhereUniqueInput
    create: XOR<ManualPaymentSubmissionCreateWithoutPaymentInput, ManualPaymentSubmissionUncheckedCreateWithoutPaymentInput>
  }

  export type ManualPaymentSubmissionCreateManyPaymentInputEnvelope = {
    data: ManualPaymentSubmissionCreateManyPaymentInput | ManualPaymentSubmissionCreateManyPaymentInput[]
    skipDuplicates?: boolean
  }

  export type PaymentTransactionUpsertWithWhereUniqueWithoutPaymentInput = {
    where: PaymentTransactionWhereUniqueInput
    update: XOR<PaymentTransactionUpdateWithoutPaymentInput, PaymentTransactionUncheckedUpdateWithoutPaymentInput>
    create: XOR<PaymentTransactionCreateWithoutPaymentInput, PaymentTransactionUncheckedCreateWithoutPaymentInput>
  }

  export type PaymentTransactionUpdateWithWhereUniqueWithoutPaymentInput = {
    where: PaymentTransactionWhereUniqueInput
    data: XOR<PaymentTransactionUpdateWithoutPaymentInput, PaymentTransactionUncheckedUpdateWithoutPaymentInput>
  }

  export type PaymentTransactionUpdateManyWithWhereWithoutPaymentInput = {
    where: PaymentTransactionScalarWhereInput
    data: XOR<PaymentTransactionUpdateManyMutationInput, PaymentTransactionUncheckedUpdateManyWithoutPaymentInput>
  }

  export type PaymentTransactionScalarWhereInput = {
    AND?: PaymentTransactionScalarWhereInput | PaymentTransactionScalarWhereInput[]
    OR?: PaymentTransactionScalarWhereInput[]
    NOT?: PaymentTransactionScalarWhereInput | PaymentTransactionScalarWhereInput[]
    id?: StringFilter<"PaymentTransaction"> | string
    paymentId?: StringFilter<"PaymentTransaction"> | string
    type?: EnumPaymentTransactionTypeFilter<"PaymentTransaction"> | $Enums.PaymentTransactionType
    method?: EnumManualPaymentMethodTypeFilter<"PaymentTransaction"> | $Enums.ManualPaymentMethodType
    walletPhone?: StringNullableFilter<"PaymentTransaction"> | string | null
    instapayAddress?: StringNullableFilter<"PaymentTransaction"> | string | null
    senderName?: StringNullableFilter<"PaymentTransaction"> | string | null
    screenshotUrls?: StringNullableListFilter<"PaymentTransaction">
    reference?: StringNullableFilter<"PaymentTransaction"> | string | null
    submittedAt?: DateTimeFilter<"PaymentTransaction"> | Date | string
  }

  export type RefundTransactionUpsertWithWhereUniqueWithoutPaymentInput = {
    where: RefundTransactionWhereUniqueInput
    update: XOR<RefundTransactionUpdateWithoutPaymentInput, RefundTransactionUncheckedUpdateWithoutPaymentInput>
    create: XOR<RefundTransactionCreateWithoutPaymentInput, RefundTransactionUncheckedCreateWithoutPaymentInput>
  }

  export type RefundTransactionUpdateWithWhereUniqueWithoutPaymentInput = {
    where: RefundTransactionWhereUniqueInput
    data: XOR<RefundTransactionUpdateWithoutPaymentInput, RefundTransactionUncheckedUpdateWithoutPaymentInput>
  }

  export type RefundTransactionUpdateManyWithWhereWithoutPaymentInput = {
    where: RefundTransactionScalarWhereInput
    data: XOR<RefundTransactionUpdateManyMutationInput, RefundTransactionUncheckedUpdateManyWithoutPaymentInput>
  }

  export type RefundTransactionScalarWhereInput = {
    AND?: RefundTransactionScalarWhereInput | RefundTransactionScalarWhereInput[]
    OR?: RefundTransactionScalarWhereInput[]
    NOT?: RefundTransactionScalarWhereInput | RefundTransactionScalarWhereInput[]
    id?: StringFilter<"RefundTransaction"> | string
    paymentId?: StringFilter<"RefundTransaction"> | string
    amount?: BigIntFilter<"RefundTransaction"> | bigint | number
    reason?: StringFilter<"RefundTransaction"> | string
    status?: StringFilter<"RefundTransaction"> | string
    processedAt?: DateTimeNullableFilter<"RefundTransaction"> | Date | string | null
    createdAt?: DateTimeFilter<"RefundTransaction"> | Date | string
  }

  export type PaymentAuditEntryUpsertWithWhereUniqueWithoutPaymentInput = {
    where: PaymentAuditEntryWhereUniqueInput
    update: XOR<PaymentAuditEntryUpdateWithoutPaymentInput, PaymentAuditEntryUncheckedUpdateWithoutPaymentInput>
    create: XOR<PaymentAuditEntryCreateWithoutPaymentInput, PaymentAuditEntryUncheckedCreateWithoutPaymentInput>
  }

  export type PaymentAuditEntryUpdateWithWhereUniqueWithoutPaymentInput = {
    where: PaymentAuditEntryWhereUniqueInput
    data: XOR<PaymentAuditEntryUpdateWithoutPaymentInput, PaymentAuditEntryUncheckedUpdateWithoutPaymentInput>
  }

  export type PaymentAuditEntryUpdateManyWithWhereWithoutPaymentInput = {
    where: PaymentAuditEntryScalarWhereInput
    data: XOR<PaymentAuditEntryUpdateManyMutationInput, PaymentAuditEntryUncheckedUpdateManyWithoutPaymentInput>
  }

  export type PaymentAuditEntryScalarWhereInput = {
    AND?: PaymentAuditEntryScalarWhereInput | PaymentAuditEntryScalarWhereInput[]
    OR?: PaymentAuditEntryScalarWhereInput[]
    NOT?: PaymentAuditEntryScalarWhereInput | PaymentAuditEntryScalarWhereInput[]
    id?: StringFilter<"PaymentAuditEntry"> | string
    paymentId?: StringFilter<"PaymentAuditEntry"> | string
    action?: EnumPaymentAuditActionTypeFilter<"PaymentAuditEntry"> | $Enums.PaymentAuditActionType
    details?: StringFilter<"PaymentAuditEntry"> | string
    actorId?: StringNullableFilter<"PaymentAuditEntry"> | string | null
    occurredAt?: DateTimeFilter<"PaymentAuditEntry"> | Date | string
  }

  export type ManualPaymentSubmissionUpsertWithWhereUniqueWithoutPaymentInput = {
    where: ManualPaymentSubmissionWhereUniqueInput
    update: XOR<ManualPaymentSubmissionUpdateWithoutPaymentInput, ManualPaymentSubmissionUncheckedUpdateWithoutPaymentInput>
    create: XOR<ManualPaymentSubmissionCreateWithoutPaymentInput, ManualPaymentSubmissionUncheckedCreateWithoutPaymentInput>
  }

  export type ManualPaymentSubmissionUpdateWithWhereUniqueWithoutPaymentInput = {
    where: ManualPaymentSubmissionWhereUniqueInput
    data: XOR<ManualPaymentSubmissionUpdateWithoutPaymentInput, ManualPaymentSubmissionUncheckedUpdateWithoutPaymentInput>
  }

  export type ManualPaymentSubmissionUpdateManyWithWhereWithoutPaymentInput = {
    where: ManualPaymentSubmissionScalarWhereInput
    data: XOR<ManualPaymentSubmissionUpdateManyMutationInput, ManualPaymentSubmissionUncheckedUpdateManyWithoutPaymentInput>
  }

  export type ManualPaymentSubmissionScalarWhereInput = {
    AND?: ManualPaymentSubmissionScalarWhereInput | ManualPaymentSubmissionScalarWhereInput[]
    OR?: ManualPaymentSubmissionScalarWhereInput[]
    NOT?: ManualPaymentSubmissionScalarWhereInput | ManualPaymentSubmissionScalarWhereInput[]
    id?: StringFilter<"ManualPaymentSubmission"> | string
    paymentId?: StringFilter<"ManualPaymentSubmission"> | string
    type?: EnumPaymentTransactionTypeFilter<"ManualPaymentSubmission"> | $Enums.PaymentTransactionType
    method?: EnumManualPaymentMethodTypeFilter<"ManualPaymentSubmission"> | $Enums.ManualPaymentMethodType
    amount?: BigIntFilter<"ManualPaymentSubmission"> | bigint | number
    walletPhone?: StringNullableFilter<"ManualPaymentSubmission"> | string | null
    screenshotUrls?: StringNullableListFilter<"ManualPaymentSubmission">
    status?: StringFilter<"ManualPaymentSubmission"> | string
    submittedAt?: DateTimeFilter<"ManualPaymentSubmission"> | Date | string
    processedAt?: DateTimeNullableFilter<"ManualPaymentSubmission"> | Date | string | null
    processedBy?: StringNullableFilter<"ManualPaymentSubmission"> | string | null
    rejectReason?: StringNullableFilter<"ManualPaymentSubmission"> | string | null
  }

  export type PaymentCreateWithoutTransactionsInput = {
    id: string
    orderId: string
    customerId: string
    version?: number
    authorizedAmount: bigint | number
    capturedAmount?: bigint | number
    refundedAmount?: bigint | number
    currency?: string
    status?: $Enums.PaymentStatus
    manualPaymentRequestedAt?: Date | string | null
    manualPaymentConfirmedAt?: Date | string | null
    manualPaymentConfirmedBy?: string | null
    manualPaymentRejectedAt?: Date | string | null
    manualPaymentRejectionReason?: string | null
    remainingPaymentRequestedAt?: Date | string | null
    remainingPaymentConfirmedAt?: Date | string | null
    remainingPaymentConfirmedBy?: string | null
    remainingPaymentRejectedAt?: Date | string | null
    remainingPaymentRejectionReason?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    refunds?: RefundTransactionCreateNestedManyWithoutPaymentInput
    auditEntries?: PaymentAuditEntryCreateNestedManyWithoutPaymentInput
    submissions?: ManualPaymentSubmissionCreateNestedManyWithoutPaymentInput
  }

  export type PaymentUncheckedCreateWithoutTransactionsInput = {
    id: string
    orderId: string
    customerId: string
    version?: number
    authorizedAmount: bigint | number
    capturedAmount?: bigint | number
    refundedAmount?: bigint | number
    currency?: string
    status?: $Enums.PaymentStatus
    manualPaymentRequestedAt?: Date | string | null
    manualPaymentConfirmedAt?: Date | string | null
    manualPaymentConfirmedBy?: string | null
    manualPaymentRejectedAt?: Date | string | null
    manualPaymentRejectionReason?: string | null
    remainingPaymentRequestedAt?: Date | string | null
    remainingPaymentConfirmedAt?: Date | string | null
    remainingPaymentConfirmedBy?: string | null
    remainingPaymentRejectedAt?: Date | string | null
    remainingPaymentRejectionReason?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    refunds?: RefundTransactionUncheckedCreateNestedManyWithoutPaymentInput
    auditEntries?: PaymentAuditEntryUncheckedCreateNestedManyWithoutPaymentInput
    submissions?: ManualPaymentSubmissionUncheckedCreateNestedManyWithoutPaymentInput
  }

  export type PaymentCreateOrConnectWithoutTransactionsInput = {
    where: PaymentWhereUniqueInput
    create: XOR<PaymentCreateWithoutTransactionsInput, PaymentUncheckedCreateWithoutTransactionsInput>
  }

  export type PaymentUpsertWithoutTransactionsInput = {
    update: XOR<PaymentUpdateWithoutTransactionsInput, PaymentUncheckedUpdateWithoutTransactionsInput>
    create: XOR<PaymentCreateWithoutTransactionsInput, PaymentUncheckedCreateWithoutTransactionsInput>
    where?: PaymentWhereInput
  }

  export type PaymentUpdateToOneWithWhereWithoutTransactionsInput = {
    where?: PaymentWhereInput
    data: XOR<PaymentUpdateWithoutTransactionsInput, PaymentUncheckedUpdateWithoutTransactionsInput>
  }

  export type PaymentUpdateWithoutTransactionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    customerId?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    authorizedAmount?: BigIntFieldUpdateOperationsInput | bigint | number
    capturedAmount?: BigIntFieldUpdateOperationsInput | bigint | number
    refundedAmount?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    status?: EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus
    manualPaymentRequestedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    manualPaymentConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    manualPaymentConfirmedBy?: NullableStringFieldUpdateOperationsInput | string | null
    manualPaymentRejectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    manualPaymentRejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
    remainingPaymentRequestedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remainingPaymentConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remainingPaymentConfirmedBy?: NullableStringFieldUpdateOperationsInput | string | null
    remainingPaymentRejectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remainingPaymentRejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    refunds?: RefundTransactionUpdateManyWithoutPaymentNestedInput
    auditEntries?: PaymentAuditEntryUpdateManyWithoutPaymentNestedInput
    submissions?: ManualPaymentSubmissionUpdateManyWithoutPaymentNestedInput
  }

  export type PaymentUncheckedUpdateWithoutTransactionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    customerId?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    authorizedAmount?: BigIntFieldUpdateOperationsInput | bigint | number
    capturedAmount?: BigIntFieldUpdateOperationsInput | bigint | number
    refundedAmount?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    status?: EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus
    manualPaymentRequestedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    manualPaymentConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    manualPaymentConfirmedBy?: NullableStringFieldUpdateOperationsInput | string | null
    manualPaymentRejectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    manualPaymentRejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
    remainingPaymentRequestedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remainingPaymentConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remainingPaymentConfirmedBy?: NullableStringFieldUpdateOperationsInput | string | null
    remainingPaymentRejectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remainingPaymentRejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    refunds?: RefundTransactionUncheckedUpdateManyWithoutPaymentNestedInput
    auditEntries?: PaymentAuditEntryUncheckedUpdateManyWithoutPaymentNestedInput
    submissions?: ManualPaymentSubmissionUncheckedUpdateManyWithoutPaymentNestedInput
  }

  export type PaymentCreateWithoutRefundsInput = {
    id: string
    orderId: string
    customerId: string
    version?: number
    authorizedAmount: bigint | number
    capturedAmount?: bigint | number
    refundedAmount?: bigint | number
    currency?: string
    status?: $Enums.PaymentStatus
    manualPaymentRequestedAt?: Date | string | null
    manualPaymentConfirmedAt?: Date | string | null
    manualPaymentConfirmedBy?: string | null
    manualPaymentRejectedAt?: Date | string | null
    manualPaymentRejectionReason?: string | null
    remainingPaymentRequestedAt?: Date | string | null
    remainingPaymentConfirmedAt?: Date | string | null
    remainingPaymentConfirmedBy?: string | null
    remainingPaymentRejectedAt?: Date | string | null
    remainingPaymentRejectionReason?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    transactions?: PaymentTransactionCreateNestedManyWithoutPaymentInput
    auditEntries?: PaymentAuditEntryCreateNestedManyWithoutPaymentInput
    submissions?: ManualPaymentSubmissionCreateNestedManyWithoutPaymentInput
  }

  export type PaymentUncheckedCreateWithoutRefundsInput = {
    id: string
    orderId: string
    customerId: string
    version?: number
    authorizedAmount: bigint | number
    capturedAmount?: bigint | number
    refundedAmount?: bigint | number
    currency?: string
    status?: $Enums.PaymentStatus
    manualPaymentRequestedAt?: Date | string | null
    manualPaymentConfirmedAt?: Date | string | null
    manualPaymentConfirmedBy?: string | null
    manualPaymentRejectedAt?: Date | string | null
    manualPaymentRejectionReason?: string | null
    remainingPaymentRequestedAt?: Date | string | null
    remainingPaymentConfirmedAt?: Date | string | null
    remainingPaymentConfirmedBy?: string | null
    remainingPaymentRejectedAt?: Date | string | null
    remainingPaymentRejectionReason?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    transactions?: PaymentTransactionUncheckedCreateNestedManyWithoutPaymentInput
    auditEntries?: PaymentAuditEntryUncheckedCreateNestedManyWithoutPaymentInput
    submissions?: ManualPaymentSubmissionUncheckedCreateNestedManyWithoutPaymentInput
  }

  export type PaymentCreateOrConnectWithoutRefundsInput = {
    where: PaymentWhereUniqueInput
    create: XOR<PaymentCreateWithoutRefundsInput, PaymentUncheckedCreateWithoutRefundsInput>
  }

  export type PaymentUpsertWithoutRefundsInput = {
    update: XOR<PaymentUpdateWithoutRefundsInput, PaymentUncheckedUpdateWithoutRefundsInput>
    create: XOR<PaymentCreateWithoutRefundsInput, PaymentUncheckedCreateWithoutRefundsInput>
    where?: PaymentWhereInput
  }

  export type PaymentUpdateToOneWithWhereWithoutRefundsInput = {
    where?: PaymentWhereInput
    data: XOR<PaymentUpdateWithoutRefundsInput, PaymentUncheckedUpdateWithoutRefundsInput>
  }

  export type PaymentUpdateWithoutRefundsInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    customerId?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    authorizedAmount?: BigIntFieldUpdateOperationsInput | bigint | number
    capturedAmount?: BigIntFieldUpdateOperationsInput | bigint | number
    refundedAmount?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    status?: EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus
    manualPaymentRequestedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    manualPaymentConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    manualPaymentConfirmedBy?: NullableStringFieldUpdateOperationsInput | string | null
    manualPaymentRejectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    manualPaymentRejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
    remainingPaymentRequestedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remainingPaymentConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remainingPaymentConfirmedBy?: NullableStringFieldUpdateOperationsInput | string | null
    remainingPaymentRejectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remainingPaymentRejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transactions?: PaymentTransactionUpdateManyWithoutPaymentNestedInput
    auditEntries?: PaymentAuditEntryUpdateManyWithoutPaymentNestedInput
    submissions?: ManualPaymentSubmissionUpdateManyWithoutPaymentNestedInput
  }

  export type PaymentUncheckedUpdateWithoutRefundsInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    customerId?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    authorizedAmount?: BigIntFieldUpdateOperationsInput | bigint | number
    capturedAmount?: BigIntFieldUpdateOperationsInput | bigint | number
    refundedAmount?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    status?: EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus
    manualPaymentRequestedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    manualPaymentConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    manualPaymentConfirmedBy?: NullableStringFieldUpdateOperationsInput | string | null
    manualPaymentRejectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    manualPaymentRejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
    remainingPaymentRequestedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remainingPaymentConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remainingPaymentConfirmedBy?: NullableStringFieldUpdateOperationsInput | string | null
    remainingPaymentRejectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remainingPaymentRejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transactions?: PaymentTransactionUncheckedUpdateManyWithoutPaymentNestedInput
    auditEntries?: PaymentAuditEntryUncheckedUpdateManyWithoutPaymentNestedInput
    submissions?: ManualPaymentSubmissionUncheckedUpdateManyWithoutPaymentNestedInput
  }

  export type PaymentCreateWithoutSubmissionsInput = {
    id: string
    orderId: string
    customerId: string
    version?: number
    authorizedAmount: bigint | number
    capturedAmount?: bigint | number
    refundedAmount?: bigint | number
    currency?: string
    status?: $Enums.PaymentStatus
    manualPaymentRequestedAt?: Date | string | null
    manualPaymentConfirmedAt?: Date | string | null
    manualPaymentConfirmedBy?: string | null
    manualPaymentRejectedAt?: Date | string | null
    manualPaymentRejectionReason?: string | null
    remainingPaymentRequestedAt?: Date | string | null
    remainingPaymentConfirmedAt?: Date | string | null
    remainingPaymentConfirmedBy?: string | null
    remainingPaymentRejectedAt?: Date | string | null
    remainingPaymentRejectionReason?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    transactions?: PaymentTransactionCreateNestedManyWithoutPaymentInput
    refunds?: RefundTransactionCreateNestedManyWithoutPaymentInput
    auditEntries?: PaymentAuditEntryCreateNestedManyWithoutPaymentInput
  }

  export type PaymentUncheckedCreateWithoutSubmissionsInput = {
    id: string
    orderId: string
    customerId: string
    version?: number
    authorizedAmount: bigint | number
    capturedAmount?: bigint | number
    refundedAmount?: bigint | number
    currency?: string
    status?: $Enums.PaymentStatus
    manualPaymentRequestedAt?: Date | string | null
    manualPaymentConfirmedAt?: Date | string | null
    manualPaymentConfirmedBy?: string | null
    manualPaymentRejectedAt?: Date | string | null
    manualPaymentRejectionReason?: string | null
    remainingPaymentRequestedAt?: Date | string | null
    remainingPaymentConfirmedAt?: Date | string | null
    remainingPaymentConfirmedBy?: string | null
    remainingPaymentRejectedAt?: Date | string | null
    remainingPaymentRejectionReason?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    transactions?: PaymentTransactionUncheckedCreateNestedManyWithoutPaymentInput
    refunds?: RefundTransactionUncheckedCreateNestedManyWithoutPaymentInput
    auditEntries?: PaymentAuditEntryUncheckedCreateNestedManyWithoutPaymentInput
  }

  export type PaymentCreateOrConnectWithoutSubmissionsInput = {
    where: PaymentWhereUniqueInput
    create: XOR<PaymentCreateWithoutSubmissionsInput, PaymentUncheckedCreateWithoutSubmissionsInput>
  }

  export type PaymentUpsertWithoutSubmissionsInput = {
    update: XOR<PaymentUpdateWithoutSubmissionsInput, PaymentUncheckedUpdateWithoutSubmissionsInput>
    create: XOR<PaymentCreateWithoutSubmissionsInput, PaymentUncheckedCreateWithoutSubmissionsInput>
    where?: PaymentWhereInput
  }

  export type PaymentUpdateToOneWithWhereWithoutSubmissionsInput = {
    where?: PaymentWhereInput
    data: XOR<PaymentUpdateWithoutSubmissionsInput, PaymentUncheckedUpdateWithoutSubmissionsInput>
  }

  export type PaymentUpdateWithoutSubmissionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    customerId?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    authorizedAmount?: BigIntFieldUpdateOperationsInput | bigint | number
    capturedAmount?: BigIntFieldUpdateOperationsInput | bigint | number
    refundedAmount?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    status?: EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus
    manualPaymentRequestedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    manualPaymentConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    manualPaymentConfirmedBy?: NullableStringFieldUpdateOperationsInput | string | null
    manualPaymentRejectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    manualPaymentRejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
    remainingPaymentRequestedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remainingPaymentConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remainingPaymentConfirmedBy?: NullableStringFieldUpdateOperationsInput | string | null
    remainingPaymentRejectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remainingPaymentRejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transactions?: PaymentTransactionUpdateManyWithoutPaymentNestedInput
    refunds?: RefundTransactionUpdateManyWithoutPaymentNestedInput
    auditEntries?: PaymentAuditEntryUpdateManyWithoutPaymentNestedInput
  }

  export type PaymentUncheckedUpdateWithoutSubmissionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    customerId?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    authorizedAmount?: BigIntFieldUpdateOperationsInput | bigint | number
    capturedAmount?: BigIntFieldUpdateOperationsInput | bigint | number
    refundedAmount?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    status?: EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus
    manualPaymentRequestedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    manualPaymentConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    manualPaymentConfirmedBy?: NullableStringFieldUpdateOperationsInput | string | null
    manualPaymentRejectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    manualPaymentRejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
    remainingPaymentRequestedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remainingPaymentConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remainingPaymentConfirmedBy?: NullableStringFieldUpdateOperationsInput | string | null
    remainingPaymentRejectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remainingPaymentRejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transactions?: PaymentTransactionUncheckedUpdateManyWithoutPaymentNestedInput
    refunds?: RefundTransactionUncheckedUpdateManyWithoutPaymentNestedInput
    auditEntries?: PaymentAuditEntryUncheckedUpdateManyWithoutPaymentNestedInput
  }

  export type PaymentCreateWithoutAuditEntriesInput = {
    id: string
    orderId: string
    customerId: string
    version?: number
    authorizedAmount: bigint | number
    capturedAmount?: bigint | number
    refundedAmount?: bigint | number
    currency?: string
    status?: $Enums.PaymentStatus
    manualPaymentRequestedAt?: Date | string | null
    manualPaymentConfirmedAt?: Date | string | null
    manualPaymentConfirmedBy?: string | null
    manualPaymentRejectedAt?: Date | string | null
    manualPaymentRejectionReason?: string | null
    remainingPaymentRequestedAt?: Date | string | null
    remainingPaymentConfirmedAt?: Date | string | null
    remainingPaymentConfirmedBy?: string | null
    remainingPaymentRejectedAt?: Date | string | null
    remainingPaymentRejectionReason?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    transactions?: PaymentTransactionCreateNestedManyWithoutPaymentInput
    refunds?: RefundTransactionCreateNestedManyWithoutPaymentInput
    submissions?: ManualPaymentSubmissionCreateNestedManyWithoutPaymentInput
  }

  export type PaymentUncheckedCreateWithoutAuditEntriesInput = {
    id: string
    orderId: string
    customerId: string
    version?: number
    authorizedAmount: bigint | number
    capturedAmount?: bigint | number
    refundedAmount?: bigint | number
    currency?: string
    status?: $Enums.PaymentStatus
    manualPaymentRequestedAt?: Date | string | null
    manualPaymentConfirmedAt?: Date | string | null
    manualPaymentConfirmedBy?: string | null
    manualPaymentRejectedAt?: Date | string | null
    manualPaymentRejectionReason?: string | null
    remainingPaymentRequestedAt?: Date | string | null
    remainingPaymentConfirmedAt?: Date | string | null
    remainingPaymentConfirmedBy?: string | null
    remainingPaymentRejectedAt?: Date | string | null
    remainingPaymentRejectionReason?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    transactions?: PaymentTransactionUncheckedCreateNestedManyWithoutPaymentInput
    refunds?: RefundTransactionUncheckedCreateNestedManyWithoutPaymentInput
    submissions?: ManualPaymentSubmissionUncheckedCreateNestedManyWithoutPaymentInput
  }

  export type PaymentCreateOrConnectWithoutAuditEntriesInput = {
    where: PaymentWhereUniqueInput
    create: XOR<PaymentCreateWithoutAuditEntriesInput, PaymentUncheckedCreateWithoutAuditEntriesInput>
  }

  export type PaymentUpsertWithoutAuditEntriesInput = {
    update: XOR<PaymentUpdateWithoutAuditEntriesInput, PaymentUncheckedUpdateWithoutAuditEntriesInput>
    create: XOR<PaymentCreateWithoutAuditEntriesInput, PaymentUncheckedCreateWithoutAuditEntriesInput>
    where?: PaymentWhereInput
  }

  export type PaymentUpdateToOneWithWhereWithoutAuditEntriesInput = {
    where?: PaymentWhereInput
    data: XOR<PaymentUpdateWithoutAuditEntriesInput, PaymentUncheckedUpdateWithoutAuditEntriesInput>
  }

  export type PaymentUpdateWithoutAuditEntriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    customerId?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    authorizedAmount?: BigIntFieldUpdateOperationsInput | bigint | number
    capturedAmount?: BigIntFieldUpdateOperationsInput | bigint | number
    refundedAmount?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    status?: EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus
    manualPaymentRequestedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    manualPaymentConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    manualPaymentConfirmedBy?: NullableStringFieldUpdateOperationsInput | string | null
    manualPaymentRejectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    manualPaymentRejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
    remainingPaymentRequestedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remainingPaymentConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remainingPaymentConfirmedBy?: NullableStringFieldUpdateOperationsInput | string | null
    remainingPaymentRejectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remainingPaymentRejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transactions?: PaymentTransactionUpdateManyWithoutPaymentNestedInput
    refunds?: RefundTransactionUpdateManyWithoutPaymentNestedInput
    submissions?: ManualPaymentSubmissionUpdateManyWithoutPaymentNestedInput
  }

  export type PaymentUncheckedUpdateWithoutAuditEntriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    customerId?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    authorizedAmount?: BigIntFieldUpdateOperationsInput | bigint | number
    capturedAmount?: BigIntFieldUpdateOperationsInput | bigint | number
    refundedAmount?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    status?: EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus
    manualPaymentRequestedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    manualPaymentConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    manualPaymentConfirmedBy?: NullableStringFieldUpdateOperationsInput | string | null
    manualPaymentRejectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    manualPaymentRejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
    remainingPaymentRequestedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remainingPaymentConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remainingPaymentConfirmedBy?: NullableStringFieldUpdateOperationsInput | string | null
    remainingPaymentRejectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remainingPaymentRejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transactions?: PaymentTransactionUncheckedUpdateManyWithoutPaymentNestedInput
    refunds?: RefundTransactionUncheckedUpdateManyWithoutPaymentNestedInput
    submissions?: ManualPaymentSubmissionUncheckedUpdateManyWithoutPaymentNestedInput
  }

  export type PaymentTransactionCreateManyPaymentInput = {
    id: string
    type: $Enums.PaymentTransactionType
    method: $Enums.ManualPaymentMethodType
    walletPhone?: string | null
    instapayAddress?: string | null
    senderName?: string | null
    screenshotUrls?: PaymentTransactionCreatescreenshotUrlsInput | string[]
    reference?: string | null
    submittedAt?: Date | string
  }

  export type RefundTransactionCreateManyPaymentInput = {
    id: string
    amount: bigint | number
    reason: string
    status?: string
    processedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type PaymentAuditEntryCreateManyPaymentInput = {
    id: string
    action: $Enums.PaymentAuditActionType
    details: string
    actorId?: string | null
    occurredAt?: Date | string
  }

  export type ManualPaymentSubmissionCreateManyPaymentInput = {
    id: string
    type: $Enums.PaymentTransactionType
    method: $Enums.ManualPaymentMethodType
    amount: bigint | number
    walletPhone?: string | null
    screenshotUrls?: ManualPaymentSubmissionCreatescreenshotUrlsInput | string[]
    status?: string
    submittedAt?: Date | string
    processedAt?: Date | string | null
    processedBy?: string | null
    rejectReason?: string | null
  }

  export type PaymentTransactionUpdateWithoutPaymentInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumPaymentTransactionTypeFieldUpdateOperationsInput | $Enums.PaymentTransactionType
    method?: EnumManualPaymentMethodTypeFieldUpdateOperationsInput | $Enums.ManualPaymentMethodType
    walletPhone?: NullableStringFieldUpdateOperationsInput | string | null
    instapayAddress?: NullableStringFieldUpdateOperationsInput | string | null
    senderName?: NullableStringFieldUpdateOperationsInput | string | null
    screenshotUrls?: PaymentTransactionUpdatescreenshotUrlsInput | string[]
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentTransactionUncheckedUpdateWithoutPaymentInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumPaymentTransactionTypeFieldUpdateOperationsInput | $Enums.PaymentTransactionType
    method?: EnumManualPaymentMethodTypeFieldUpdateOperationsInput | $Enums.ManualPaymentMethodType
    walletPhone?: NullableStringFieldUpdateOperationsInput | string | null
    instapayAddress?: NullableStringFieldUpdateOperationsInput | string | null
    senderName?: NullableStringFieldUpdateOperationsInput | string | null
    screenshotUrls?: PaymentTransactionUpdatescreenshotUrlsInput | string[]
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentTransactionUncheckedUpdateManyWithoutPaymentInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumPaymentTransactionTypeFieldUpdateOperationsInput | $Enums.PaymentTransactionType
    method?: EnumManualPaymentMethodTypeFieldUpdateOperationsInput | $Enums.ManualPaymentMethodType
    walletPhone?: NullableStringFieldUpdateOperationsInput | string | null
    instapayAddress?: NullableStringFieldUpdateOperationsInput | string | null
    senderName?: NullableStringFieldUpdateOperationsInput | string | null
    screenshotUrls?: PaymentTransactionUpdatescreenshotUrlsInput | string[]
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RefundTransactionUpdateWithoutPaymentInput = {
    id?: StringFieldUpdateOperationsInput | string
    amount?: BigIntFieldUpdateOperationsInput | bigint | number
    reason?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RefundTransactionUncheckedUpdateWithoutPaymentInput = {
    id?: StringFieldUpdateOperationsInput | string
    amount?: BigIntFieldUpdateOperationsInput | bigint | number
    reason?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RefundTransactionUncheckedUpdateManyWithoutPaymentInput = {
    id?: StringFieldUpdateOperationsInput | string
    amount?: BigIntFieldUpdateOperationsInput | bigint | number
    reason?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentAuditEntryUpdateWithoutPaymentInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: EnumPaymentAuditActionTypeFieldUpdateOperationsInput | $Enums.PaymentAuditActionType
    details?: StringFieldUpdateOperationsInput | string
    actorId?: NullableStringFieldUpdateOperationsInput | string | null
    occurredAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentAuditEntryUncheckedUpdateWithoutPaymentInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: EnumPaymentAuditActionTypeFieldUpdateOperationsInput | $Enums.PaymentAuditActionType
    details?: StringFieldUpdateOperationsInput | string
    actorId?: NullableStringFieldUpdateOperationsInput | string | null
    occurredAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentAuditEntryUncheckedUpdateManyWithoutPaymentInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: EnumPaymentAuditActionTypeFieldUpdateOperationsInput | $Enums.PaymentAuditActionType
    details?: StringFieldUpdateOperationsInput | string
    actorId?: NullableStringFieldUpdateOperationsInput | string | null
    occurredAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ManualPaymentSubmissionUpdateWithoutPaymentInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumPaymentTransactionTypeFieldUpdateOperationsInput | $Enums.PaymentTransactionType
    method?: EnumManualPaymentMethodTypeFieldUpdateOperationsInput | $Enums.ManualPaymentMethodType
    amount?: BigIntFieldUpdateOperationsInput | bigint | number
    walletPhone?: NullableStringFieldUpdateOperationsInput | string | null
    screenshotUrls?: ManualPaymentSubmissionUpdatescreenshotUrlsInput | string[]
    status?: StringFieldUpdateOperationsInput | string
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processedBy?: NullableStringFieldUpdateOperationsInput | string | null
    rejectReason?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ManualPaymentSubmissionUncheckedUpdateWithoutPaymentInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumPaymentTransactionTypeFieldUpdateOperationsInput | $Enums.PaymentTransactionType
    method?: EnumManualPaymentMethodTypeFieldUpdateOperationsInput | $Enums.ManualPaymentMethodType
    amount?: BigIntFieldUpdateOperationsInput | bigint | number
    walletPhone?: NullableStringFieldUpdateOperationsInput | string | null
    screenshotUrls?: ManualPaymentSubmissionUpdatescreenshotUrlsInput | string[]
    status?: StringFieldUpdateOperationsInput | string
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processedBy?: NullableStringFieldUpdateOperationsInput | string | null
    rejectReason?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ManualPaymentSubmissionUncheckedUpdateManyWithoutPaymentInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumPaymentTransactionTypeFieldUpdateOperationsInput | $Enums.PaymentTransactionType
    method?: EnumManualPaymentMethodTypeFieldUpdateOperationsInput | $Enums.ManualPaymentMethodType
    amount?: BigIntFieldUpdateOperationsInput | bigint | number
    walletPhone?: NullableStringFieldUpdateOperationsInput | string | null
    screenshotUrls?: ManualPaymentSubmissionUpdatescreenshotUrlsInput | string[]
    status?: StringFieldUpdateOperationsInput | string
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processedBy?: NullableStringFieldUpdateOperationsInput | string | null
    rejectReason?: NullableStringFieldUpdateOperationsInput | string | null
  }



  /**
   * Aliases for legacy arg types
   */
    /**
     * @deprecated Use PaymentCountOutputTypeDefaultArgs instead
     */
    export type PaymentCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = PaymentCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use PaymentDefaultArgs instead
     */
    export type PaymentArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = PaymentDefaultArgs<ExtArgs>
    /**
     * @deprecated Use PaymentTransactionDefaultArgs instead
     */
    export type PaymentTransactionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = PaymentTransactionDefaultArgs<ExtArgs>
    /**
     * @deprecated Use RefundTransactionDefaultArgs instead
     */
    export type RefundTransactionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = RefundTransactionDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ManualPaymentSubmissionDefaultArgs instead
     */
    export type ManualPaymentSubmissionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ManualPaymentSubmissionDefaultArgs<ExtArgs>
    /**
     * @deprecated Use PaymentAuditEntryDefaultArgs instead
     */
    export type PaymentAuditEntryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = PaymentAuditEntryDefaultArgs<ExtArgs>
    /**
     * @deprecated Use OutboxEventDefaultArgs instead
     */
    export type OutboxEventArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = OutboxEventDefaultArgs<ExtArgs>

  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}