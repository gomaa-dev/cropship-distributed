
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
 * Model Admin
 * 
 */
export type Admin = $Result.DefaultSelection<Prisma.$AdminPayload>
/**
 * Model AdminDepartment
 * 
 */
export type AdminDepartment = $Result.DefaultSelection<Prisma.$AdminDepartmentPayload>
/**
 * Model AdminCase
 * 
 */
export type AdminCase = $Result.DefaultSelection<Prisma.$AdminCasePayload>
/**
 * Model CaseComment
 * 
 */
export type CaseComment = $Result.DefaultSelection<Prisma.$CaseCommentPayload>
/**
 * Model CaseStatusHistory
 * 
 */
export type CaseStatusHistory = $Result.DefaultSelection<Prisma.$CaseStatusHistoryPayload>
/**
 * Model AdminAction
 * 
 */
export type AdminAction = $Result.DefaultSelection<Prisma.$AdminActionPayload>
/**
 * Model SystemConfig
 * 
 */
export type SystemConfig = $Result.DefaultSelection<Prisma.$SystemConfigPayload>
/**
 * Model LegalDocument
 * 
 */
export type LegalDocument = $Result.DefaultSelection<Prisma.$LegalDocumentPayload>
/**
 * Model OutboxEvent
 * 
 */
export type OutboxEvent = $Result.DefaultSelection<Prisma.$OutboxEventPayload>

/**
 * ##  Prisma Client ʲˢ
 * 
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Admins
 * const admins = await prisma.admin.findMany()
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
   * // Fetch zero or more Admins
   * const admins = await prisma.admin.findMany()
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
   * `prisma.admin`: Exposes CRUD operations for the **Admin** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Admins
    * const admins = await prisma.admin.findMany()
    * ```
    */
  get admin(): Prisma.AdminDelegate<ExtArgs>;

  /**
   * `prisma.adminDepartment`: Exposes CRUD operations for the **AdminDepartment** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AdminDepartments
    * const adminDepartments = await prisma.adminDepartment.findMany()
    * ```
    */
  get adminDepartment(): Prisma.AdminDepartmentDelegate<ExtArgs>;

  /**
   * `prisma.adminCase`: Exposes CRUD operations for the **AdminCase** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AdminCases
    * const adminCases = await prisma.adminCase.findMany()
    * ```
    */
  get adminCase(): Prisma.AdminCaseDelegate<ExtArgs>;

  /**
   * `prisma.caseComment`: Exposes CRUD operations for the **CaseComment** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CaseComments
    * const caseComments = await prisma.caseComment.findMany()
    * ```
    */
  get caseComment(): Prisma.CaseCommentDelegate<ExtArgs>;

  /**
   * `prisma.caseStatusHistory`: Exposes CRUD operations for the **CaseStatusHistory** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CaseStatusHistories
    * const caseStatusHistories = await prisma.caseStatusHistory.findMany()
    * ```
    */
  get caseStatusHistory(): Prisma.CaseStatusHistoryDelegate<ExtArgs>;

  /**
   * `prisma.adminAction`: Exposes CRUD operations for the **AdminAction** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AdminActions
    * const adminActions = await prisma.adminAction.findMany()
    * ```
    */
  get adminAction(): Prisma.AdminActionDelegate<ExtArgs>;

  /**
   * `prisma.systemConfig`: Exposes CRUD operations for the **SystemConfig** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SystemConfigs
    * const systemConfigs = await prisma.systemConfig.findMany()
    * ```
    */
  get systemConfig(): Prisma.SystemConfigDelegate<ExtArgs>;

  /**
   * `prisma.legalDocument`: Exposes CRUD operations for the **LegalDocument** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more LegalDocuments
    * const legalDocuments = await prisma.legalDocument.findMany()
    * ```
    */
  get legalDocument(): Prisma.LegalDocumentDelegate<ExtArgs>;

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
    Admin: 'Admin',
    AdminDepartment: 'AdminDepartment',
    AdminCase: 'AdminCase',
    CaseComment: 'CaseComment',
    CaseStatusHistory: 'CaseStatusHistory',
    AdminAction: 'AdminAction',
    SystemConfig: 'SystemConfig',
    LegalDocument: 'LegalDocument',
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
      modelProps: "admin" | "adminDepartment" | "adminCase" | "caseComment" | "caseStatusHistory" | "adminAction" | "systemConfig" | "legalDocument" | "outboxEvent"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Admin: {
        payload: Prisma.$AdminPayload<ExtArgs>
        fields: Prisma.AdminFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AdminFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AdminFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload>
          }
          findFirst: {
            args: Prisma.AdminFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AdminFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload>
          }
          findMany: {
            args: Prisma.AdminFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload>[]
          }
          create: {
            args: Prisma.AdminCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload>
          }
          createMany: {
            args: Prisma.AdminCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AdminCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload>[]
          }
          delete: {
            args: Prisma.AdminDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload>
          }
          update: {
            args: Prisma.AdminUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload>
          }
          deleteMany: {
            args: Prisma.AdminDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AdminUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.AdminUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload>
          }
          aggregate: {
            args: Prisma.AdminAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAdmin>
          }
          groupBy: {
            args: Prisma.AdminGroupByArgs<ExtArgs>
            result: $Utils.Optional<AdminGroupByOutputType>[]
          }
          count: {
            args: Prisma.AdminCountArgs<ExtArgs>
            result: $Utils.Optional<AdminCountAggregateOutputType> | number
          }
        }
      }
      AdminDepartment: {
        payload: Prisma.$AdminDepartmentPayload<ExtArgs>
        fields: Prisma.AdminDepartmentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AdminDepartmentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminDepartmentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AdminDepartmentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminDepartmentPayload>
          }
          findFirst: {
            args: Prisma.AdminDepartmentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminDepartmentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AdminDepartmentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminDepartmentPayload>
          }
          findMany: {
            args: Prisma.AdminDepartmentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminDepartmentPayload>[]
          }
          create: {
            args: Prisma.AdminDepartmentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminDepartmentPayload>
          }
          createMany: {
            args: Prisma.AdminDepartmentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AdminDepartmentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminDepartmentPayload>[]
          }
          delete: {
            args: Prisma.AdminDepartmentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminDepartmentPayload>
          }
          update: {
            args: Prisma.AdminDepartmentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminDepartmentPayload>
          }
          deleteMany: {
            args: Prisma.AdminDepartmentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AdminDepartmentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.AdminDepartmentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminDepartmentPayload>
          }
          aggregate: {
            args: Prisma.AdminDepartmentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAdminDepartment>
          }
          groupBy: {
            args: Prisma.AdminDepartmentGroupByArgs<ExtArgs>
            result: $Utils.Optional<AdminDepartmentGroupByOutputType>[]
          }
          count: {
            args: Prisma.AdminDepartmentCountArgs<ExtArgs>
            result: $Utils.Optional<AdminDepartmentCountAggregateOutputType> | number
          }
        }
      }
      AdminCase: {
        payload: Prisma.$AdminCasePayload<ExtArgs>
        fields: Prisma.AdminCaseFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AdminCaseFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminCasePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AdminCaseFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminCasePayload>
          }
          findFirst: {
            args: Prisma.AdminCaseFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminCasePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AdminCaseFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminCasePayload>
          }
          findMany: {
            args: Prisma.AdminCaseFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminCasePayload>[]
          }
          create: {
            args: Prisma.AdminCaseCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminCasePayload>
          }
          createMany: {
            args: Prisma.AdminCaseCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AdminCaseCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminCasePayload>[]
          }
          delete: {
            args: Prisma.AdminCaseDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminCasePayload>
          }
          update: {
            args: Prisma.AdminCaseUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminCasePayload>
          }
          deleteMany: {
            args: Prisma.AdminCaseDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AdminCaseUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.AdminCaseUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminCasePayload>
          }
          aggregate: {
            args: Prisma.AdminCaseAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAdminCase>
          }
          groupBy: {
            args: Prisma.AdminCaseGroupByArgs<ExtArgs>
            result: $Utils.Optional<AdminCaseGroupByOutputType>[]
          }
          count: {
            args: Prisma.AdminCaseCountArgs<ExtArgs>
            result: $Utils.Optional<AdminCaseCountAggregateOutputType> | number
          }
        }
      }
      CaseComment: {
        payload: Prisma.$CaseCommentPayload<ExtArgs>
        fields: Prisma.CaseCommentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CaseCommentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CaseCommentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CaseCommentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CaseCommentPayload>
          }
          findFirst: {
            args: Prisma.CaseCommentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CaseCommentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CaseCommentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CaseCommentPayload>
          }
          findMany: {
            args: Prisma.CaseCommentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CaseCommentPayload>[]
          }
          create: {
            args: Prisma.CaseCommentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CaseCommentPayload>
          }
          createMany: {
            args: Prisma.CaseCommentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CaseCommentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CaseCommentPayload>[]
          }
          delete: {
            args: Prisma.CaseCommentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CaseCommentPayload>
          }
          update: {
            args: Prisma.CaseCommentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CaseCommentPayload>
          }
          deleteMany: {
            args: Prisma.CaseCommentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CaseCommentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.CaseCommentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CaseCommentPayload>
          }
          aggregate: {
            args: Prisma.CaseCommentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCaseComment>
          }
          groupBy: {
            args: Prisma.CaseCommentGroupByArgs<ExtArgs>
            result: $Utils.Optional<CaseCommentGroupByOutputType>[]
          }
          count: {
            args: Prisma.CaseCommentCountArgs<ExtArgs>
            result: $Utils.Optional<CaseCommentCountAggregateOutputType> | number
          }
        }
      }
      CaseStatusHistory: {
        payload: Prisma.$CaseStatusHistoryPayload<ExtArgs>
        fields: Prisma.CaseStatusHistoryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CaseStatusHistoryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CaseStatusHistoryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CaseStatusHistoryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CaseStatusHistoryPayload>
          }
          findFirst: {
            args: Prisma.CaseStatusHistoryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CaseStatusHistoryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CaseStatusHistoryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CaseStatusHistoryPayload>
          }
          findMany: {
            args: Prisma.CaseStatusHistoryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CaseStatusHistoryPayload>[]
          }
          create: {
            args: Prisma.CaseStatusHistoryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CaseStatusHistoryPayload>
          }
          createMany: {
            args: Prisma.CaseStatusHistoryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CaseStatusHistoryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CaseStatusHistoryPayload>[]
          }
          delete: {
            args: Prisma.CaseStatusHistoryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CaseStatusHistoryPayload>
          }
          update: {
            args: Prisma.CaseStatusHistoryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CaseStatusHistoryPayload>
          }
          deleteMany: {
            args: Prisma.CaseStatusHistoryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CaseStatusHistoryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.CaseStatusHistoryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CaseStatusHistoryPayload>
          }
          aggregate: {
            args: Prisma.CaseStatusHistoryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCaseStatusHistory>
          }
          groupBy: {
            args: Prisma.CaseStatusHistoryGroupByArgs<ExtArgs>
            result: $Utils.Optional<CaseStatusHistoryGroupByOutputType>[]
          }
          count: {
            args: Prisma.CaseStatusHistoryCountArgs<ExtArgs>
            result: $Utils.Optional<CaseStatusHistoryCountAggregateOutputType> | number
          }
        }
      }
      AdminAction: {
        payload: Prisma.$AdminActionPayload<ExtArgs>
        fields: Prisma.AdminActionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AdminActionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminActionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AdminActionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminActionPayload>
          }
          findFirst: {
            args: Prisma.AdminActionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminActionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AdminActionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminActionPayload>
          }
          findMany: {
            args: Prisma.AdminActionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminActionPayload>[]
          }
          create: {
            args: Prisma.AdminActionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminActionPayload>
          }
          createMany: {
            args: Prisma.AdminActionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AdminActionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminActionPayload>[]
          }
          delete: {
            args: Prisma.AdminActionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminActionPayload>
          }
          update: {
            args: Prisma.AdminActionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminActionPayload>
          }
          deleteMany: {
            args: Prisma.AdminActionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AdminActionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.AdminActionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminActionPayload>
          }
          aggregate: {
            args: Prisma.AdminActionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAdminAction>
          }
          groupBy: {
            args: Prisma.AdminActionGroupByArgs<ExtArgs>
            result: $Utils.Optional<AdminActionGroupByOutputType>[]
          }
          count: {
            args: Prisma.AdminActionCountArgs<ExtArgs>
            result: $Utils.Optional<AdminActionCountAggregateOutputType> | number
          }
        }
      }
      SystemConfig: {
        payload: Prisma.$SystemConfigPayload<ExtArgs>
        fields: Prisma.SystemConfigFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SystemConfigFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemConfigPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SystemConfigFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemConfigPayload>
          }
          findFirst: {
            args: Prisma.SystemConfigFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemConfigPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SystemConfigFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemConfigPayload>
          }
          findMany: {
            args: Prisma.SystemConfigFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemConfigPayload>[]
          }
          create: {
            args: Prisma.SystemConfigCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemConfigPayload>
          }
          createMany: {
            args: Prisma.SystemConfigCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SystemConfigCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemConfigPayload>[]
          }
          delete: {
            args: Prisma.SystemConfigDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemConfigPayload>
          }
          update: {
            args: Prisma.SystemConfigUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemConfigPayload>
          }
          deleteMany: {
            args: Prisma.SystemConfigDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SystemConfigUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.SystemConfigUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemConfigPayload>
          }
          aggregate: {
            args: Prisma.SystemConfigAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSystemConfig>
          }
          groupBy: {
            args: Prisma.SystemConfigGroupByArgs<ExtArgs>
            result: $Utils.Optional<SystemConfigGroupByOutputType>[]
          }
          count: {
            args: Prisma.SystemConfigCountArgs<ExtArgs>
            result: $Utils.Optional<SystemConfigCountAggregateOutputType> | number
          }
        }
      }
      LegalDocument: {
        payload: Prisma.$LegalDocumentPayload<ExtArgs>
        fields: Prisma.LegalDocumentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.LegalDocumentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LegalDocumentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.LegalDocumentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LegalDocumentPayload>
          }
          findFirst: {
            args: Prisma.LegalDocumentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LegalDocumentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.LegalDocumentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LegalDocumentPayload>
          }
          findMany: {
            args: Prisma.LegalDocumentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LegalDocumentPayload>[]
          }
          create: {
            args: Prisma.LegalDocumentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LegalDocumentPayload>
          }
          createMany: {
            args: Prisma.LegalDocumentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.LegalDocumentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LegalDocumentPayload>[]
          }
          delete: {
            args: Prisma.LegalDocumentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LegalDocumentPayload>
          }
          update: {
            args: Prisma.LegalDocumentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LegalDocumentPayload>
          }
          deleteMany: {
            args: Prisma.LegalDocumentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.LegalDocumentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.LegalDocumentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LegalDocumentPayload>
          }
          aggregate: {
            args: Prisma.LegalDocumentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateLegalDocument>
          }
          groupBy: {
            args: Prisma.LegalDocumentGroupByArgs<ExtArgs>
            result: $Utils.Optional<LegalDocumentGroupByOutputType>[]
          }
          count: {
            args: Prisma.LegalDocumentCountArgs<ExtArgs>
            result: $Utils.Optional<LegalDocumentCountAggregateOutputType> | number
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
   * Count Type AdminCountOutputType
   */

  export type AdminCountOutputType = {
    subordinates: number
    assignedCases: number
    createdCases: number
    actions: number
  }

  export type AdminCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    subordinates?: boolean | AdminCountOutputTypeCountSubordinatesArgs
    assignedCases?: boolean | AdminCountOutputTypeCountAssignedCasesArgs
    createdCases?: boolean | AdminCountOutputTypeCountCreatedCasesArgs
    actions?: boolean | AdminCountOutputTypeCountActionsArgs
  }

  // Custom InputTypes
  /**
   * AdminCountOutputType without action
   */
  export type AdminCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminCountOutputType
     */
    select?: AdminCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * AdminCountOutputType without action
   */
  export type AdminCountOutputTypeCountSubordinatesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AdminWhereInput
  }

  /**
   * AdminCountOutputType without action
   */
  export type AdminCountOutputTypeCountAssignedCasesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AdminCaseWhereInput
  }

  /**
   * AdminCountOutputType without action
   */
  export type AdminCountOutputTypeCountCreatedCasesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AdminCaseWhereInput
  }

  /**
   * AdminCountOutputType without action
   */
  export type AdminCountOutputTypeCountActionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AdminActionWhereInput
  }


  /**
   * Count Type AdminDepartmentCountOutputType
   */

  export type AdminDepartmentCountOutputType = {
    admins: number
    cases: number
  }

  export type AdminDepartmentCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    admins?: boolean | AdminDepartmentCountOutputTypeCountAdminsArgs
    cases?: boolean | AdminDepartmentCountOutputTypeCountCasesArgs
  }

  // Custom InputTypes
  /**
   * AdminDepartmentCountOutputType without action
   */
  export type AdminDepartmentCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminDepartmentCountOutputType
     */
    select?: AdminDepartmentCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * AdminDepartmentCountOutputType without action
   */
  export type AdminDepartmentCountOutputTypeCountAdminsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AdminWhereInput
  }

  /**
   * AdminDepartmentCountOutputType without action
   */
  export type AdminDepartmentCountOutputTypeCountCasesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AdminCaseWhereInput
  }


  /**
   * Count Type AdminCaseCountOutputType
   */

  export type AdminCaseCountOutputType = {
    comments: number
    statusHistory: number
  }

  export type AdminCaseCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    comments?: boolean | AdminCaseCountOutputTypeCountCommentsArgs
    statusHistory?: boolean | AdminCaseCountOutputTypeCountStatusHistoryArgs
  }

  // Custom InputTypes
  /**
   * AdminCaseCountOutputType without action
   */
  export type AdminCaseCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminCaseCountOutputType
     */
    select?: AdminCaseCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * AdminCaseCountOutputType without action
   */
  export type AdminCaseCountOutputTypeCountCommentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CaseCommentWhereInput
  }

  /**
   * AdminCaseCountOutputType without action
   */
  export type AdminCaseCountOutputTypeCountStatusHistoryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CaseStatusHistoryWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Admin
   */

  export type AggregateAdmin = {
    _count: AdminCountAggregateOutputType | null
    _avg: AdminAvgAggregateOutputType | null
    _sum: AdminSumAggregateOutputType | null
    _min: AdminMinAggregateOutputType | null
    _max: AdminMaxAggregateOutputType | null
  }

  export type AdminAvgAggregateOutputType = {
    version: number | null
  }

  export type AdminSumAggregateOutputType = {
    version: number | null
  }

  export type AdminMinAggregateOutputType = {
    id: string | null
    userId: string | null
    displayName: string | null
    avatarUrl: string | null
    role: string | null
    departmentId: string | null
    reportsToId: string | null
    isActive: boolean | null
    lastActiveAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
    deactivatedAt: Date | null
    deactivatedBy: string | null
    version: number | null
  }

  export type AdminMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    displayName: string | null
    avatarUrl: string | null
    role: string | null
    departmentId: string | null
    reportsToId: string | null
    isActive: boolean | null
    lastActiveAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
    deactivatedAt: Date | null
    deactivatedBy: string | null
    version: number | null
  }

  export type AdminCountAggregateOutputType = {
    id: number
    userId: number
    displayName: number
    avatarUrl: number
    role: number
    permissions: number
    departmentId: number
    reportsToId: number
    isActive: number
    lastActiveAt: number
    createdAt: number
    updatedAt: number
    deactivatedAt: number
    deactivatedBy: number
    version: number
    _all: number
  }


  export type AdminAvgAggregateInputType = {
    version?: true
  }

  export type AdminSumAggregateInputType = {
    version?: true
  }

  export type AdminMinAggregateInputType = {
    id?: true
    userId?: true
    displayName?: true
    avatarUrl?: true
    role?: true
    departmentId?: true
    reportsToId?: true
    isActive?: true
    lastActiveAt?: true
    createdAt?: true
    updatedAt?: true
    deactivatedAt?: true
    deactivatedBy?: true
    version?: true
  }

  export type AdminMaxAggregateInputType = {
    id?: true
    userId?: true
    displayName?: true
    avatarUrl?: true
    role?: true
    departmentId?: true
    reportsToId?: true
    isActive?: true
    lastActiveAt?: true
    createdAt?: true
    updatedAt?: true
    deactivatedAt?: true
    deactivatedBy?: true
    version?: true
  }

  export type AdminCountAggregateInputType = {
    id?: true
    userId?: true
    displayName?: true
    avatarUrl?: true
    role?: true
    permissions?: true
    departmentId?: true
    reportsToId?: true
    isActive?: true
    lastActiveAt?: true
    createdAt?: true
    updatedAt?: true
    deactivatedAt?: true
    deactivatedBy?: true
    version?: true
    _all?: true
  }

  export type AdminAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Admin to aggregate.
     */
    where?: AdminWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Admins to fetch.
     */
    orderBy?: AdminOrderByWithRelationInput | AdminOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AdminWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Admins from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Admins.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Admins
    **/
    _count?: true | AdminCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AdminAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AdminSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AdminMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AdminMaxAggregateInputType
  }

  export type GetAdminAggregateType<T extends AdminAggregateArgs> = {
        [P in keyof T & keyof AggregateAdmin]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAdmin[P]>
      : GetScalarType<T[P], AggregateAdmin[P]>
  }




  export type AdminGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AdminWhereInput
    orderBy?: AdminOrderByWithAggregationInput | AdminOrderByWithAggregationInput[]
    by: AdminScalarFieldEnum[] | AdminScalarFieldEnum
    having?: AdminScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AdminCountAggregateInputType | true
    _avg?: AdminAvgAggregateInputType
    _sum?: AdminSumAggregateInputType
    _min?: AdminMinAggregateInputType
    _max?: AdminMaxAggregateInputType
  }

  export type AdminGroupByOutputType = {
    id: string
    userId: string
    displayName: string
    avatarUrl: string | null
    role: string
    permissions: string[]
    departmentId: string | null
    reportsToId: string | null
    isActive: boolean
    lastActiveAt: Date | null
    createdAt: Date
    updatedAt: Date
    deactivatedAt: Date | null
    deactivatedBy: string | null
    version: number
    _count: AdminCountAggregateOutputType | null
    _avg: AdminAvgAggregateOutputType | null
    _sum: AdminSumAggregateOutputType | null
    _min: AdminMinAggregateOutputType | null
    _max: AdminMaxAggregateOutputType | null
  }

  type GetAdminGroupByPayload<T extends AdminGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AdminGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AdminGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AdminGroupByOutputType[P]>
            : GetScalarType<T[P], AdminGroupByOutputType[P]>
        }
      >
    >


  export type AdminSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    displayName?: boolean
    avatarUrl?: boolean
    role?: boolean
    permissions?: boolean
    departmentId?: boolean
    reportsToId?: boolean
    isActive?: boolean
    lastActiveAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deactivatedAt?: boolean
    deactivatedBy?: boolean
    version?: boolean
    department?: boolean | Admin$departmentArgs<ExtArgs>
    reportsTo?: boolean | Admin$reportsToArgs<ExtArgs>
    subordinates?: boolean | Admin$subordinatesArgs<ExtArgs>
    assignedCases?: boolean | Admin$assignedCasesArgs<ExtArgs>
    createdCases?: boolean | Admin$createdCasesArgs<ExtArgs>
    actions?: boolean | Admin$actionsArgs<ExtArgs>
    _count?: boolean | AdminCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["admin"]>

  export type AdminSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    displayName?: boolean
    avatarUrl?: boolean
    role?: boolean
    permissions?: boolean
    departmentId?: boolean
    reportsToId?: boolean
    isActive?: boolean
    lastActiveAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deactivatedAt?: boolean
    deactivatedBy?: boolean
    version?: boolean
    department?: boolean | Admin$departmentArgs<ExtArgs>
    reportsTo?: boolean | Admin$reportsToArgs<ExtArgs>
  }, ExtArgs["result"]["admin"]>

  export type AdminSelectScalar = {
    id?: boolean
    userId?: boolean
    displayName?: boolean
    avatarUrl?: boolean
    role?: boolean
    permissions?: boolean
    departmentId?: boolean
    reportsToId?: boolean
    isActive?: boolean
    lastActiveAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deactivatedAt?: boolean
    deactivatedBy?: boolean
    version?: boolean
  }

  export type AdminInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    department?: boolean | Admin$departmentArgs<ExtArgs>
    reportsTo?: boolean | Admin$reportsToArgs<ExtArgs>
    subordinates?: boolean | Admin$subordinatesArgs<ExtArgs>
    assignedCases?: boolean | Admin$assignedCasesArgs<ExtArgs>
    createdCases?: boolean | Admin$createdCasesArgs<ExtArgs>
    actions?: boolean | Admin$actionsArgs<ExtArgs>
    _count?: boolean | AdminCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type AdminIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    department?: boolean | Admin$departmentArgs<ExtArgs>
    reportsTo?: boolean | Admin$reportsToArgs<ExtArgs>
  }

  export type $AdminPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Admin"
    objects: {
      department: Prisma.$AdminDepartmentPayload<ExtArgs> | null
      reportsTo: Prisma.$AdminPayload<ExtArgs> | null
      subordinates: Prisma.$AdminPayload<ExtArgs>[]
      assignedCases: Prisma.$AdminCasePayload<ExtArgs>[]
      createdCases: Prisma.$AdminCasePayload<ExtArgs>[]
      actions: Prisma.$AdminActionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      displayName: string
      avatarUrl: string | null
      role: string
      permissions: string[]
      departmentId: string | null
      reportsToId: string | null
      isActive: boolean
      lastActiveAt: Date | null
      createdAt: Date
      updatedAt: Date
      deactivatedAt: Date | null
      deactivatedBy: string | null
      version: number
    }, ExtArgs["result"]["admin"]>
    composites: {}
  }

  type AdminGetPayload<S extends boolean | null | undefined | AdminDefaultArgs> = $Result.GetResult<Prisma.$AdminPayload, S>

  type AdminCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<AdminFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: AdminCountAggregateInputType | true
    }

  export interface AdminDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Admin'], meta: { name: 'Admin' } }
    /**
     * Find zero or one Admin that matches the filter.
     * @param {AdminFindUniqueArgs} args - Arguments to find a Admin
     * @example
     * // Get one Admin
     * const admin = await prisma.admin.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AdminFindUniqueArgs>(args: SelectSubset<T, AdminFindUniqueArgs<ExtArgs>>): Prisma__AdminClient<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Admin that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {AdminFindUniqueOrThrowArgs} args - Arguments to find a Admin
     * @example
     * // Get one Admin
     * const admin = await prisma.admin.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AdminFindUniqueOrThrowArgs>(args: SelectSubset<T, AdminFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AdminClient<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Admin that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminFindFirstArgs} args - Arguments to find a Admin
     * @example
     * // Get one Admin
     * const admin = await prisma.admin.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AdminFindFirstArgs>(args?: SelectSubset<T, AdminFindFirstArgs<ExtArgs>>): Prisma__AdminClient<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Admin that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminFindFirstOrThrowArgs} args - Arguments to find a Admin
     * @example
     * // Get one Admin
     * const admin = await prisma.admin.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AdminFindFirstOrThrowArgs>(args?: SelectSubset<T, AdminFindFirstOrThrowArgs<ExtArgs>>): Prisma__AdminClient<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Admins that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Admins
     * const admins = await prisma.admin.findMany()
     * 
     * // Get first 10 Admins
     * const admins = await prisma.admin.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const adminWithIdOnly = await prisma.admin.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AdminFindManyArgs>(args?: SelectSubset<T, AdminFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Admin.
     * @param {AdminCreateArgs} args - Arguments to create a Admin.
     * @example
     * // Create one Admin
     * const Admin = await prisma.admin.create({
     *   data: {
     *     // ... data to create a Admin
     *   }
     * })
     * 
     */
    create<T extends AdminCreateArgs>(args: SelectSubset<T, AdminCreateArgs<ExtArgs>>): Prisma__AdminClient<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Admins.
     * @param {AdminCreateManyArgs} args - Arguments to create many Admins.
     * @example
     * // Create many Admins
     * const admin = await prisma.admin.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AdminCreateManyArgs>(args?: SelectSubset<T, AdminCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Admins and returns the data saved in the database.
     * @param {AdminCreateManyAndReturnArgs} args - Arguments to create many Admins.
     * @example
     * // Create many Admins
     * const admin = await prisma.admin.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Admins and only return the `id`
     * const adminWithIdOnly = await prisma.admin.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AdminCreateManyAndReturnArgs>(args?: SelectSubset<T, AdminCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Admin.
     * @param {AdminDeleteArgs} args - Arguments to delete one Admin.
     * @example
     * // Delete one Admin
     * const Admin = await prisma.admin.delete({
     *   where: {
     *     // ... filter to delete one Admin
     *   }
     * })
     * 
     */
    delete<T extends AdminDeleteArgs>(args: SelectSubset<T, AdminDeleteArgs<ExtArgs>>): Prisma__AdminClient<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Admin.
     * @param {AdminUpdateArgs} args - Arguments to update one Admin.
     * @example
     * // Update one Admin
     * const admin = await prisma.admin.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AdminUpdateArgs>(args: SelectSubset<T, AdminUpdateArgs<ExtArgs>>): Prisma__AdminClient<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Admins.
     * @param {AdminDeleteManyArgs} args - Arguments to filter Admins to delete.
     * @example
     * // Delete a few Admins
     * const { count } = await prisma.admin.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AdminDeleteManyArgs>(args?: SelectSubset<T, AdminDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Admins.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Admins
     * const admin = await prisma.admin.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AdminUpdateManyArgs>(args: SelectSubset<T, AdminUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Admin.
     * @param {AdminUpsertArgs} args - Arguments to update or create a Admin.
     * @example
     * // Update or create a Admin
     * const admin = await prisma.admin.upsert({
     *   create: {
     *     // ... data to create a Admin
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Admin we want to update
     *   }
     * })
     */
    upsert<T extends AdminUpsertArgs>(args: SelectSubset<T, AdminUpsertArgs<ExtArgs>>): Prisma__AdminClient<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Admins.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminCountArgs} args - Arguments to filter Admins to count.
     * @example
     * // Count the number of Admins
     * const count = await prisma.admin.count({
     *   where: {
     *     // ... the filter for the Admins we want to count
     *   }
     * })
    **/
    count<T extends AdminCountArgs>(
      args?: Subset<T, AdminCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AdminCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Admin.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AdminAggregateArgs>(args: Subset<T, AdminAggregateArgs>): Prisma.PrismaPromise<GetAdminAggregateType<T>>

    /**
     * Group by Admin.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminGroupByArgs} args - Group by arguments.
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
      T extends AdminGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AdminGroupByArgs['orderBy'] }
        : { orderBy?: AdminGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, AdminGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAdminGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Admin model
   */
  readonly fields: AdminFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Admin.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AdminClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    department<T extends Admin$departmentArgs<ExtArgs> = {}>(args?: Subset<T, Admin$departmentArgs<ExtArgs>>): Prisma__AdminDepartmentClient<$Result.GetResult<Prisma.$AdminDepartmentPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    reportsTo<T extends Admin$reportsToArgs<ExtArgs> = {}>(args?: Subset<T, Admin$reportsToArgs<ExtArgs>>): Prisma__AdminClient<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    subordinates<T extends Admin$subordinatesArgs<ExtArgs> = {}>(args?: Subset<T, Admin$subordinatesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "findMany"> | Null>
    assignedCases<T extends Admin$assignedCasesArgs<ExtArgs> = {}>(args?: Subset<T, Admin$assignedCasesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdminCasePayload<ExtArgs>, T, "findMany"> | Null>
    createdCases<T extends Admin$createdCasesArgs<ExtArgs> = {}>(args?: Subset<T, Admin$createdCasesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdminCasePayload<ExtArgs>, T, "findMany"> | Null>
    actions<T extends Admin$actionsArgs<ExtArgs> = {}>(args?: Subset<T, Admin$actionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdminActionPayload<ExtArgs>, T, "findMany"> | Null>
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
   * Fields of the Admin model
   */ 
  interface AdminFieldRefs {
    readonly id: FieldRef<"Admin", 'String'>
    readonly userId: FieldRef<"Admin", 'String'>
    readonly displayName: FieldRef<"Admin", 'String'>
    readonly avatarUrl: FieldRef<"Admin", 'String'>
    readonly role: FieldRef<"Admin", 'String'>
    readonly permissions: FieldRef<"Admin", 'String[]'>
    readonly departmentId: FieldRef<"Admin", 'String'>
    readonly reportsToId: FieldRef<"Admin", 'String'>
    readonly isActive: FieldRef<"Admin", 'Boolean'>
    readonly lastActiveAt: FieldRef<"Admin", 'DateTime'>
    readonly createdAt: FieldRef<"Admin", 'DateTime'>
    readonly updatedAt: FieldRef<"Admin", 'DateTime'>
    readonly deactivatedAt: FieldRef<"Admin", 'DateTime'>
    readonly deactivatedBy: FieldRef<"Admin", 'String'>
    readonly version: FieldRef<"Admin", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Admin findUnique
   */
  export type AdminFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminInclude<ExtArgs> | null
    /**
     * Filter, which Admin to fetch.
     */
    where: AdminWhereUniqueInput
  }

  /**
   * Admin findUniqueOrThrow
   */
  export type AdminFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminInclude<ExtArgs> | null
    /**
     * Filter, which Admin to fetch.
     */
    where: AdminWhereUniqueInput
  }

  /**
   * Admin findFirst
   */
  export type AdminFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminInclude<ExtArgs> | null
    /**
     * Filter, which Admin to fetch.
     */
    where?: AdminWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Admins to fetch.
     */
    orderBy?: AdminOrderByWithRelationInput | AdminOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Admins.
     */
    cursor?: AdminWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Admins from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Admins.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Admins.
     */
    distinct?: AdminScalarFieldEnum | AdminScalarFieldEnum[]
  }

  /**
   * Admin findFirstOrThrow
   */
  export type AdminFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminInclude<ExtArgs> | null
    /**
     * Filter, which Admin to fetch.
     */
    where?: AdminWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Admins to fetch.
     */
    orderBy?: AdminOrderByWithRelationInput | AdminOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Admins.
     */
    cursor?: AdminWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Admins from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Admins.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Admins.
     */
    distinct?: AdminScalarFieldEnum | AdminScalarFieldEnum[]
  }

  /**
   * Admin findMany
   */
  export type AdminFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminInclude<ExtArgs> | null
    /**
     * Filter, which Admins to fetch.
     */
    where?: AdminWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Admins to fetch.
     */
    orderBy?: AdminOrderByWithRelationInput | AdminOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Admins.
     */
    cursor?: AdminWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Admins from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Admins.
     */
    skip?: number
    distinct?: AdminScalarFieldEnum | AdminScalarFieldEnum[]
  }

  /**
   * Admin create
   */
  export type AdminCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminInclude<ExtArgs> | null
    /**
     * The data needed to create a Admin.
     */
    data: XOR<AdminCreateInput, AdminUncheckedCreateInput>
  }

  /**
   * Admin createMany
   */
  export type AdminCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Admins.
     */
    data: AdminCreateManyInput | AdminCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Admin createManyAndReturn
   */
  export type AdminCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Admins.
     */
    data: AdminCreateManyInput | AdminCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Admin update
   */
  export type AdminUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminInclude<ExtArgs> | null
    /**
     * The data needed to update a Admin.
     */
    data: XOR<AdminUpdateInput, AdminUncheckedUpdateInput>
    /**
     * Choose, which Admin to update.
     */
    where: AdminWhereUniqueInput
  }

  /**
   * Admin updateMany
   */
  export type AdminUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Admins.
     */
    data: XOR<AdminUpdateManyMutationInput, AdminUncheckedUpdateManyInput>
    /**
     * Filter which Admins to update
     */
    where?: AdminWhereInput
  }

  /**
   * Admin upsert
   */
  export type AdminUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminInclude<ExtArgs> | null
    /**
     * The filter to search for the Admin to update in case it exists.
     */
    where: AdminWhereUniqueInput
    /**
     * In case the Admin found by the `where` argument doesn't exist, create a new Admin with this data.
     */
    create: XOR<AdminCreateInput, AdminUncheckedCreateInput>
    /**
     * In case the Admin was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AdminUpdateInput, AdminUncheckedUpdateInput>
  }

  /**
   * Admin delete
   */
  export type AdminDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminInclude<ExtArgs> | null
    /**
     * Filter which Admin to delete.
     */
    where: AdminWhereUniqueInput
  }

  /**
   * Admin deleteMany
   */
  export type AdminDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Admins to delete
     */
    where?: AdminWhereInput
  }

  /**
   * Admin.department
   */
  export type Admin$departmentArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminDepartment
     */
    select?: AdminDepartmentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminDepartmentInclude<ExtArgs> | null
    where?: AdminDepartmentWhereInput
  }

  /**
   * Admin.reportsTo
   */
  export type Admin$reportsToArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminInclude<ExtArgs> | null
    where?: AdminWhereInput
  }

  /**
   * Admin.subordinates
   */
  export type Admin$subordinatesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminInclude<ExtArgs> | null
    where?: AdminWhereInput
    orderBy?: AdminOrderByWithRelationInput | AdminOrderByWithRelationInput[]
    cursor?: AdminWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AdminScalarFieldEnum | AdminScalarFieldEnum[]
  }

  /**
   * Admin.assignedCases
   */
  export type Admin$assignedCasesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminCase
     */
    select?: AdminCaseSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminCaseInclude<ExtArgs> | null
    where?: AdminCaseWhereInput
    orderBy?: AdminCaseOrderByWithRelationInput | AdminCaseOrderByWithRelationInput[]
    cursor?: AdminCaseWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AdminCaseScalarFieldEnum | AdminCaseScalarFieldEnum[]
  }

  /**
   * Admin.createdCases
   */
  export type Admin$createdCasesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminCase
     */
    select?: AdminCaseSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminCaseInclude<ExtArgs> | null
    where?: AdminCaseWhereInput
    orderBy?: AdminCaseOrderByWithRelationInput | AdminCaseOrderByWithRelationInput[]
    cursor?: AdminCaseWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AdminCaseScalarFieldEnum | AdminCaseScalarFieldEnum[]
  }

  /**
   * Admin.actions
   */
  export type Admin$actionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminAction
     */
    select?: AdminActionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminActionInclude<ExtArgs> | null
    where?: AdminActionWhereInput
    orderBy?: AdminActionOrderByWithRelationInput | AdminActionOrderByWithRelationInput[]
    cursor?: AdminActionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AdminActionScalarFieldEnum | AdminActionScalarFieldEnum[]
  }

  /**
   * Admin without action
   */
  export type AdminDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminInclude<ExtArgs> | null
  }


  /**
   * Model AdminDepartment
   */

  export type AggregateAdminDepartment = {
    _count: AdminDepartmentCountAggregateOutputType | null
    _avg: AdminDepartmentAvgAggregateOutputType | null
    _sum: AdminDepartmentSumAggregateOutputType | null
    _min: AdminDepartmentMinAggregateOutputType | null
    _max: AdminDepartmentMaxAggregateOutputType | null
  }

  export type AdminDepartmentAvgAggregateOutputType = {
    escalationTimeoutMinutes: number | null
    version: number | null
  }

  export type AdminDepartmentSumAggregateOutputType = {
    escalationTimeoutMinutes: number | null
    version: number | null
  }

  export type AdminDepartmentMinAggregateOutputType = {
    id: string | null
    name: string | null
    description: string | null
    escalationTimeoutMinutes: number | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
    version: number | null
  }

  export type AdminDepartmentMaxAggregateOutputType = {
    id: string | null
    name: string | null
    description: string | null
    escalationTimeoutMinutes: number | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
    version: number | null
  }

  export type AdminDepartmentCountAggregateOutputType = {
    id: number
    name: number
    description: number
    escalationTimeoutMinutes: number
    isActive: number
    createdAt: number
    updatedAt: number
    version: number
    _all: number
  }


  export type AdminDepartmentAvgAggregateInputType = {
    escalationTimeoutMinutes?: true
    version?: true
  }

  export type AdminDepartmentSumAggregateInputType = {
    escalationTimeoutMinutes?: true
    version?: true
  }

  export type AdminDepartmentMinAggregateInputType = {
    id?: true
    name?: true
    description?: true
    escalationTimeoutMinutes?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    version?: true
  }

  export type AdminDepartmentMaxAggregateInputType = {
    id?: true
    name?: true
    description?: true
    escalationTimeoutMinutes?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    version?: true
  }

  export type AdminDepartmentCountAggregateInputType = {
    id?: true
    name?: true
    description?: true
    escalationTimeoutMinutes?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    version?: true
    _all?: true
  }

  export type AdminDepartmentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AdminDepartment to aggregate.
     */
    where?: AdminDepartmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AdminDepartments to fetch.
     */
    orderBy?: AdminDepartmentOrderByWithRelationInput | AdminDepartmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AdminDepartmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AdminDepartments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AdminDepartments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AdminDepartments
    **/
    _count?: true | AdminDepartmentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AdminDepartmentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AdminDepartmentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AdminDepartmentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AdminDepartmentMaxAggregateInputType
  }

  export type GetAdminDepartmentAggregateType<T extends AdminDepartmentAggregateArgs> = {
        [P in keyof T & keyof AggregateAdminDepartment]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAdminDepartment[P]>
      : GetScalarType<T[P], AggregateAdminDepartment[P]>
  }




  export type AdminDepartmentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AdminDepartmentWhereInput
    orderBy?: AdminDepartmentOrderByWithAggregationInput | AdminDepartmentOrderByWithAggregationInput[]
    by: AdminDepartmentScalarFieldEnum[] | AdminDepartmentScalarFieldEnum
    having?: AdminDepartmentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AdminDepartmentCountAggregateInputType | true
    _avg?: AdminDepartmentAvgAggregateInputType
    _sum?: AdminDepartmentSumAggregateInputType
    _min?: AdminDepartmentMinAggregateInputType
    _max?: AdminDepartmentMaxAggregateInputType
  }

  export type AdminDepartmentGroupByOutputType = {
    id: string
    name: string
    description: string | null
    escalationTimeoutMinutes: number
    isActive: boolean
    createdAt: Date
    updatedAt: Date
    version: number
    _count: AdminDepartmentCountAggregateOutputType | null
    _avg: AdminDepartmentAvgAggregateOutputType | null
    _sum: AdminDepartmentSumAggregateOutputType | null
    _min: AdminDepartmentMinAggregateOutputType | null
    _max: AdminDepartmentMaxAggregateOutputType | null
  }

  type GetAdminDepartmentGroupByPayload<T extends AdminDepartmentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AdminDepartmentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AdminDepartmentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AdminDepartmentGroupByOutputType[P]>
            : GetScalarType<T[P], AdminDepartmentGroupByOutputType[P]>
        }
      >
    >


  export type AdminDepartmentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    escalationTimeoutMinutes?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    version?: boolean
    admins?: boolean | AdminDepartment$adminsArgs<ExtArgs>
    cases?: boolean | AdminDepartment$casesArgs<ExtArgs>
    _count?: boolean | AdminDepartmentCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["adminDepartment"]>

  export type AdminDepartmentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    escalationTimeoutMinutes?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    version?: boolean
  }, ExtArgs["result"]["adminDepartment"]>

  export type AdminDepartmentSelectScalar = {
    id?: boolean
    name?: boolean
    description?: boolean
    escalationTimeoutMinutes?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    version?: boolean
  }

  export type AdminDepartmentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    admins?: boolean | AdminDepartment$adminsArgs<ExtArgs>
    cases?: boolean | AdminDepartment$casesArgs<ExtArgs>
    _count?: boolean | AdminDepartmentCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type AdminDepartmentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $AdminDepartmentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AdminDepartment"
    objects: {
      admins: Prisma.$AdminPayload<ExtArgs>[]
      cases: Prisma.$AdminCasePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      description: string | null
      escalationTimeoutMinutes: number
      isActive: boolean
      createdAt: Date
      updatedAt: Date
      version: number
    }, ExtArgs["result"]["adminDepartment"]>
    composites: {}
  }

  type AdminDepartmentGetPayload<S extends boolean | null | undefined | AdminDepartmentDefaultArgs> = $Result.GetResult<Prisma.$AdminDepartmentPayload, S>

  type AdminDepartmentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<AdminDepartmentFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: AdminDepartmentCountAggregateInputType | true
    }

  export interface AdminDepartmentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AdminDepartment'], meta: { name: 'AdminDepartment' } }
    /**
     * Find zero or one AdminDepartment that matches the filter.
     * @param {AdminDepartmentFindUniqueArgs} args - Arguments to find a AdminDepartment
     * @example
     * // Get one AdminDepartment
     * const adminDepartment = await prisma.adminDepartment.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AdminDepartmentFindUniqueArgs>(args: SelectSubset<T, AdminDepartmentFindUniqueArgs<ExtArgs>>): Prisma__AdminDepartmentClient<$Result.GetResult<Prisma.$AdminDepartmentPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one AdminDepartment that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {AdminDepartmentFindUniqueOrThrowArgs} args - Arguments to find a AdminDepartment
     * @example
     * // Get one AdminDepartment
     * const adminDepartment = await prisma.adminDepartment.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AdminDepartmentFindUniqueOrThrowArgs>(args: SelectSubset<T, AdminDepartmentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AdminDepartmentClient<$Result.GetResult<Prisma.$AdminDepartmentPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first AdminDepartment that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminDepartmentFindFirstArgs} args - Arguments to find a AdminDepartment
     * @example
     * // Get one AdminDepartment
     * const adminDepartment = await prisma.adminDepartment.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AdminDepartmentFindFirstArgs>(args?: SelectSubset<T, AdminDepartmentFindFirstArgs<ExtArgs>>): Prisma__AdminDepartmentClient<$Result.GetResult<Prisma.$AdminDepartmentPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first AdminDepartment that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminDepartmentFindFirstOrThrowArgs} args - Arguments to find a AdminDepartment
     * @example
     * // Get one AdminDepartment
     * const adminDepartment = await prisma.adminDepartment.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AdminDepartmentFindFirstOrThrowArgs>(args?: SelectSubset<T, AdminDepartmentFindFirstOrThrowArgs<ExtArgs>>): Prisma__AdminDepartmentClient<$Result.GetResult<Prisma.$AdminDepartmentPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more AdminDepartments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminDepartmentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AdminDepartments
     * const adminDepartments = await prisma.adminDepartment.findMany()
     * 
     * // Get first 10 AdminDepartments
     * const adminDepartments = await prisma.adminDepartment.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const adminDepartmentWithIdOnly = await prisma.adminDepartment.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AdminDepartmentFindManyArgs>(args?: SelectSubset<T, AdminDepartmentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdminDepartmentPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a AdminDepartment.
     * @param {AdminDepartmentCreateArgs} args - Arguments to create a AdminDepartment.
     * @example
     * // Create one AdminDepartment
     * const AdminDepartment = await prisma.adminDepartment.create({
     *   data: {
     *     // ... data to create a AdminDepartment
     *   }
     * })
     * 
     */
    create<T extends AdminDepartmentCreateArgs>(args: SelectSubset<T, AdminDepartmentCreateArgs<ExtArgs>>): Prisma__AdminDepartmentClient<$Result.GetResult<Prisma.$AdminDepartmentPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many AdminDepartments.
     * @param {AdminDepartmentCreateManyArgs} args - Arguments to create many AdminDepartments.
     * @example
     * // Create many AdminDepartments
     * const adminDepartment = await prisma.adminDepartment.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AdminDepartmentCreateManyArgs>(args?: SelectSubset<T, AdminDepartmentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AdminDepartments and returns the data saved in the database.
     * @param {AdminDepartmentCreateManyAndReturnArgs} args - Arguments to create many AdminDepartments.
     * @example
     * // Create many AdminDepartments
     * const adminDepartment = await prisma.adminDepartment.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AdminDepartments and only return the `id`
     * const adminDepartmentWithIdOnly = await prisma.adminDepartment.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AdminDepartmentCreateManyAndReturnArgs>(args?: SelectSubset<T, AdminDepartmentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdminDepartmentPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a AdminDepartment.
     * @param {AdminDepartmentDeleteArgs} args - Arguments to delete one AdminDepartment.
     * @example
     * // Delete one AdminDepartment
     * const AdminDepartment = await prisma.adminDepartment.delete({
     *   where: {
     *     // ... filter to delete one AdminDepartment
     *   }
     * })
     * 
     */
    delete<T extends AdminDepartmentDeleteArgs>(args: SelectSubset<T, AdminDepartmentDeleteArgs<ExtArgs>>): Prisma__AdminDepartmentClient<$Result.GetResult<Prisma.$AdminDepartmentPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one AdminDepartment.
     * @param {AdminDepartmentUpdateArgs} args - Arguments to update one AdminDepartment.
     * @example
     * // Update one AdminDepartment
     * const adminDepartment = await prisma.adminDepartment.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AdminDepartmentUpdateArgs>(args: SelectSubset<T, AdminDepartmentUpdateArgs<ExtArgs>>): Prisma__AdminDepartmentClient<$Result.GetResult<Prisma.$AdminDepartmentPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more AdminDepartments.
     * @param {AdminDepartmentDeleteManyArgs} args - Arguments to filter AdminDepartments to delete.
     * @example
     * // Delete a few AdminDepartments
     * const { count } = await prisma.adminDepartment.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AdminDepartmentDeleteManyArgs>(args?: SelectSubset<T, AdminDepartmentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AdminDepartments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminDepartmentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AdminDepartments
     * const adminDepartment = await prisma.adminDepartment.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AdminDepartmentUpdateManyArgs>(args: SelectSubset<T, AdminDepartmentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one AdminDepartment.
     * @param {AdminDepartmentUpsertArgs} args - Arguments to update or create a AdminDepartment.
     * @example
     * // Update or create a AdminDepartment
     * const adminDepartment = await prisma.adminDepartment.upsert({
     *   create: {
     *     // ... data to create a AdminDepartment
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AdminDepartment we want to update
     *   }
     * })
     */
    upsert<T extends AdminDepartmentUpsertArgs>(args: SelectSubset<T, AdminDepartmentUpsertArgs<ExtArgs>>): Prisma__AdminDepartmentClient<$Result.GetResult<Prisma.$AdminDepartmentPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of AdminDepartments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminDepartmentCountArgs} args - Arguments to filter AdminDepartments to count.
     * @example
     * // Count the number of AdminDepartments
     * const count = await prisma.adminDepartment.count({
     *   where: {
     *     // ... the filter for the AdminDepartments we want to count
     *   }
     * })
    **/
    count<T extends AdminDepartmentCountArgs>(
      args?: Subset<T, AdminDepartmentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AdminDepartmentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AdminDepartment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminDepartmentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AdminDepartmentAggregateArgs>(args: Subset<T, AdminDepartmentAggregateArgs>): Prisma.PrismaPromise<GetAdminDepartmentAggregateType<T>>

    /**
     * Group by AdminDepartment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminDepartmentGroupByArgs} args - Group by arguments.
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
      T extends AdminDepartmentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AdminDepartmentGroupByArgs['orderBy'] }
        : { orderBy?: AdminDepartmentGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, AdminDepartmentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAdminDepartmentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AdminDepartment model
   */
  readonly fields: AdminDepartmentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AdminDepartment.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AdminDepartmentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    admins<T extends AdminDepartment$adminsArgs<ExtArgs> = {}>(args?: Subset<T, AdminDepartment$adminsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "findMany"> | Null>
    cases<T extends AdminDepartment$casesArgs<ExtArgs> = {}>(args?: Subset<T, AdminDepartment$casesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdminCasePayload<ExtArgs>, T, "findMany"> | Null>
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
   * Fields of the AdminDepartment model
   */ 
  interface AdminDepartmentFieldRefs {
    readonly id: FieldRef<"AdminDepartment", 'String'>
    readonly name: FieldRef<"AdminDepartment", 'String'>
    readonly description: FieldRef<"AdminDepartment", 'String'>
    readonly escalationTimeoutMinutes: FieldRef<"AdminDepartment", 'Int'>
    readonly isActive: FieldRef<"AdminDepartment", 'Boolean'>
    readonly createdAt: FieldRef<"AdminDepartment", 'DateTime'>
    readonly updatedAt: FieldRef<"AdminDepartment", 'DateTime'>
    readonly version: FieldRef<"AdminDepartment", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * AdminDepartment findUnique
   */
  export type AdminDepartmentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminDepartment
     */
    select?: AdminDepartmentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminDepartmentInclude<ExtArgs> | null
    /**
     * Filter, which AdminDepartment to fetch.
     */
    where: AdminDepartmentWhereUniqueInput
  }

  /**
   * AdminDepartment findUniqueOrThrow
   */
  export type AdminDepartmentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminDepartment
     */
    select?: AdminDepartmentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminDepartmentInclude<ExtArgs> | null
    /**
     * Filter, which AdminDepartment to fetch.
     */
    where: AdminDepartmentWhereUniqueInput
  }

  /**
   * AdminDepartment findFirst
   */
  export type AdminDepartmentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminDepartment
     */
    select?: AdminDepartmentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminDepartmentInclude<ExtArgs> | null
    /**
     * Filter, which AdminDepartment to fetch.
     */
    where?: AdminDepartmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AdminDepartments to fetch.
     */
    orderBy?: AdminDepartmentOrderByWithRelationInput | AdminDepartmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AdminDepartments.
     */
    cursor?: AdminDepartmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AdminDepartments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AdminDepartments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AdminDepartments.
     */
    distinct?: AdminDepartmentScalarFieldEnum | AdminDepartmentScalarFieldEnum[]
  }

  /**
   * AdminDepartment findFirstOrThrow
   */
  export type AdminDepartmentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminDepartment
     */
    select?: AdminDepartmentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminDepartmentInclude<ExtArgs> | null
    /**
     * Filter, which AdminDepartment to fetch.
     */
    where?: AdminDepartmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AdminDepartments to fetch.
     */
    orderBy?: AdminDepartmentOrderByWithRelationInput | AdminDepartmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AdminDepartments.
     */
    cursor?: AdminDepartmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AdminDepartments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AdminDepartments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AdminDepartments.
     */
    distinct?: AdminDepartmentScalarFieldEnum | AdminDepartmentScalarFieldEnum[]
  }

  /**
   * AdminDepartment findMany
   */
  export type AdminDepartmentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminDepartment
     */
    select?: AdminDepartmentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminDepartmentInclude<ExtArgs> | null
    /**
     * Filter, which AdminDepartments to fetch.
     */
    where?: AdminDepartmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AdminDepartments to fetch.
     */
    orderBy?: AdminDepartmentOrderByWithRelationInput | AdminDepartmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AdminDepartments.
     */
    cursor?: AdminDepartmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AdminDepartments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AdminDepartments.
     */
    skip?: number
    distinct?: AdminDepartmentScalarFieldEnum | AdminDepartmentScalarFieldEnum[]
  }

  /**
   * AdminDepartment create
   */
  export type AdminDepartmentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminDepartment
     */
    select?: AdminDepartmentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminDepartmentInclude<ExtArgs> | null
    /**
     * The data needed to create a AdminDepartment.
     */
    data: XOR<AdminDepartmentCreateInput, AdminDepartmentUncheckedCreateInput>
  }

  /**
   * AdminDepartment createMany
   */
  export type AdminDepartmentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AdminDepartments.
     */
    data: AdminDepartmentCreateManyInput | AdminDepartmentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AdminDepartment createManyAndReturn
   */
  export type AdminDepartmentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminDepartment
     */
    select?: AdminDepartmentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many AdminDepartments.
     */
    data: AdminDepartmentCreateManyInput | AdminDepartmentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AdminDepartment update
   */
  export type AdminDepartmentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminDepartment
     */
    select?: AdminDepartmentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminDepartmentInclude<ExtArgs> | null
    /**
     * The data needed to update a AdminDepartment.
     */
    data: XOR<AdminDepartmentUpdateInput, AdminDepartmentUncheckedUpdateInput>
    /**
     * Choose, which AdminDepartment to update.
     */
    where: AdminDepartmentWhereUniqueInput
  }

  /**
   * AdminDepartment updateMany
   */
  export type AdminDepartmentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AdminDepartments.
     */
    data: XOR<AdminDepartmentUpdateManyMutationInput, AdminDepartmentUncheckedUpdateManyInput>
    /**
     * Filter which AdminDepartments to update
     */
    where?: AdminDepartmentWhereInput
  }

  /**
   * AdminDepartment upsert
   */
  export type AdminDepartmentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminDepartment
     */
    select?: AdminDepartmentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminDepartmentInclude<ExtArgs> | null
    /**
     * The filter to search for the AdminDepartment to update in case it exists.
     */
    where: AdminDepartmentWhereUniqueInput
    /**
     * In case the AdminDepartment found by the `where` argument doesn't exist, create a new AdminDepartment with this data.
     */
    create: XOR<AdminDepartmentCreateInput, AdminDepartmentUncheckedCreateInput>
    /**
     * In case the AdminDepartment was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AdminDepartmentUpdateInput, AdminDepartmentUncheckedUpdateInput>
  }

  /**
   * AdminDepartment delete
   */
  export type AdminDepartmentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminDepartment
     */
    select?: AdminDepartmentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminDepartmentInclude<ExtArgs> | null
    /**
     * Filter which AdminDepartment to delete.
     */
    where: AdminDepartmentWhereUniqueInput
  }

  /**
   * AdminDepartment deleteMany
   */
  export type AdminDepartmentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AdminDepartments to delete
     */
    where?: AdminDepartmentWhereInput
  }

  /**
   * AdminDepartment.admins
   */
  export type AdminDepartment$adminsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminInclude<ExtArgs> | null
    where?: AdminWhereInput
    orderBy?: AdminOrderByWithRelationInput | AdminOrderByWithRelationInput[]
    cursor?: AdminWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AdminScalarFieldEnum | AdminScalarFieldEnum[]
  }

  /**
   * AdminDepartment.cases
   */
  export type AdminDepartment$casesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminCase
     */
    select?: AdminCaseSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminCaseInclude<ExtArgs> | null
    where?: AdminCaseWhereInput
    orderBy?: AdminCaseOrderByWithRelationInput | AdminCaseOrderByWithRelationInput[]
    cursor?: AdminCaseWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AdminCaseScalarFieldEnum | AdminCaseScalarFieldEnum[]
  }

  /**
   * AdminDepartment without action
   */
  export type AdminDepartmentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminDepartment
     */
    select?: AdminDepartmentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminDepartmentInclude<ExtArgs> | null
  }


  /**
   * Model AdminCase
   */

  export type AggregateAdminCase = {
    _count: AdminCaseCountAggregateOutputType | null
    _avg: AdminCaseAvgAggregateOutputType | null
    _sum: AdminCaseSumAggregateOutputType | null
    _min: AdminCaseMinAggregateOutputType | null
    _max: AdminCaseMaxAggregateOutputType | null
  }

  export type AdminCaseAvgAggregateOutputType = {
    version: number | null
  }

  export type AdminCaseSumAggregateOutputType = {
    version: number | null
  }

  export type AdminCaseMinAggregateOutputType = {
    id: string | null
    caseNumber: string | null
    type: string | null
    priority: string | null
    status: string | null
    subjectType: string | null
    subjectId: string | null
    title: string | null
    description: string | null
    departmentId: string | null
    assignedToId: string | null
    escalatedToId: string | null
    escalatedAt: Date | null
    escalationReason: string | null
    resolutionNotes: string | null
    resolvedAt: Date | null
    slaDeadline: Date | null
    slaBreach: boolean | null
    createdById: string | null
    createdAt: Date | null
    updatedAt: Date | null
    closedAt: Date | null
    version: number | null
  }

  export type AdminCaseMaxAggregateOutputType = {
    id: string | null
    caseNumber: string | null
    type: string | null
    priority: string | null
    status: string | null
    subjectType: string | null
    subjectId: string | null
    title: string | null
    description: string | null
    departmentId: string | null
    assignedToId: string | null
    escalatedToId: string | null
    escalatedAt: Date | null
    escalationReason: string | null
    resolutionNotes: string | null
    resolvedAt: Date | null
    slaDeadline: Date | null
    slaBreach: boolean | null
    createdById: string | null
    createdAt: Date | null
    updatedAt: Date | null
    closedAt: Date | null
    version: number | null
  }

  export type AdminCaseCountAggregateOutputType = {
    id: number
    caseNumber: number
    type: number
    priority: number
    status: number
    subjectType: number
    subjectId: number
    title: number
    description: number
    departmentId: number
    assignedToId: number
    escalatedToId: number
    escalatedAt: number
    escalationReason: number
    resolutionNotes: number
    resolvedAt: number
    slaDeadline: number
    slaBreach: number
    createdById: number
    createdAt: number
    updatedAt: number
    closedAt: number
    version: number
    _all: number
  }


  export type AdminCaseAvgAggregateInputType = {
    version?: true
  }

  export type AdminCaseSumAggregateInputType = {
    version?: true
  }

  export type AdminCaseMinAggregateInputType = {
    id?: true
    caseNumber?: true
    type?: true
    priority?: true
    status?: true
    subjectType?: true
    subjectId?: true
    title?: true
    description?: true
    departmentId?: true
    assignedToId?: true
    escalatedToId?: true
    escalatedAt?: true
    escalationReason?: true
    resolutionNotes?: true
    resolvedAt?: true
    slaDeadline?: true
    slaBreach?: true
    createdById?: true
    createdAt?: true
    updatedAt?: true
    closedAt?: true
    version?: true
  }

  export type AdminCaseMaxAggregateInputType = {
    id?: true
    caseNumber?: true
    type?: true
    priority?: true
    status?: true
    subjectType?: true
    subjectId?: true
    title?: true
    description?: true
    departmentId?: true
    assignedToId?: true
    escalatedToId?: true
    escalatedAt?: true
    escalationReason?: true
    resolutionNotes?: true
    resolvedAt?: true
    slaDeadline?: true
    slaBreach?: true
    createdById?: true
    createdAt?: true
    updatedAt?: true
    closedAt?: true
    version?: true
  }

  export type AdminCaseCountAggregateInputType = {
    id?: true
    caseNumber?: true
    type?: true
    priority?: true
    status?: true
    subjectType?: true
    subjectId?: true
    title?: true
    description?: true
    departmentId?: true
    assignedToId?: true
    escalatedToId?: true
    escalatedAt?: true
    escalationReason?: true
    resolutionNotes?: true
    resolvedAt?: true
    slaDeadline?: true
    slaBreach?: true
    createdById?: true
    createdAt?: true
    updatedAt?: true
    closedAt?: true
    version?: true
    _all?: true
  }

  export type AdminCaseAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AdminCase to aggregate.
     */
    where?: AdminCaseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AdminCases to fetch.
     */
    orderBy?: AdminCaseOrderByWithRelationInput | AdminCaseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AdminCaseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AdminCases from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AdminCases.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AdminCases
    **/
    _count?: true | AdminCaseCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AdminCaseAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AdminCaseSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AdminCaseMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AdminCaseMaxAggregateInputType
  }

  export type GetAdminCaseAggregateType<T extends AdminCaseAggregateArgs> = {
        [P in keyof T & keyof AggregateAdminCase]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAdminCase[P]>
      : GetScalarType<T[P], AggregateAdminCase[P]>
  }




  export type AdminCaseGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AdminCaseWhereInput
    orderBy?: AdminCaseOrderByWithAggregationInput | AdminCaseOrderByWithAggregationInput[]
    by: AdminCaseScalarFieldEnum[] | AdminCaseScalarFieldEnum
    having?: AdminCaseScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AdminCaseCountAggregateInputType | true
    _avg?: AdminCaseAvgAggregateInputType
    _sum?: AdminCaseSumAggregateInputType
    _min?: AdminCaseMinAggregateInputType
    _max?: AdminCaseMaxAggregateInputType
  }

  export type AdminCaseGroupByOutputType = {
    id: string
    caseNumber: string
    type: string
    priority: string
    status: string
    subjectType: string
    subjectId: string
    title: string
    description: string
    departmentId: string | null
    assignedToId: string | null
    escalatedToId: string | null
    escalatedAt: Date | null
    escalationReason: string | null
    resolutionNotes: string | null
    resolvedAt: Date | null
    slaDeadline: Date | null
    slaBreach: boolean
    createdById: string
    createdAt: Date
    updatedAt: Date
    closedAt: Date | null
    version: number
    _count: AdminCaseCountAggregateOutputType | null
    _avg: AdminCaseAvgAggregateOutputType | null
    _sum: AdminCaseSumAggregateOutputType | null
    _min: AdminCaseMinAggregateOutputType | null
    _max: AdminCaseMaxAggregateOutputType | null
  }

  type GetAdminCaseGroupByPayload<T extends AdminCaseGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AdminCaseGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AdminCaseGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AdminCaseGroupByOutputType[P]>
            : GetScalarType<T[P], AdminCaseGroupByOutputType[P]>
        }
      >
    >


  export type AdminCaseSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    caseNumber?: boolean
    type?: boolean
    priority?: boolean
    status?: boolean
    subjectType?: boolean
    subjectId?: boolean
    title?: boolean
    description?: boolean
    departmentId?: boolean
    assignedToId?: boolean
    escalatedToId?: boolean
    escalatedAt?: boolean
    escalationReason?: boolean
    resolutionNotes?: boolean
    resolvedAt?: boolean
    slaDeadline?: boolean
    slaBreach?: boolean
    createdById?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    closedAt?: boolean
    version?: boolean
    department?: boolean | AdminCase$departmentArgs<ExtArgs>
    assignedTo?: boolean | AdminCase$assignedToArgs<ExtArgs>
    createdBy?: boolean | AdminDefaultArgs<ExtArgs>
    comments?: boolean | AdminCase$commentsArgs<ExtArgs>
    statusHistory?: boolean | AdminCase$statusHistoryArgs<ExtArgs>
    _count?: boolean | AdminCaseCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["adminCase"]>

  export type AdminCaseSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    caseNumber?: boolean
    type?: boolean
    priority?: boolean
    status?: boolean
    subjectType?: boolean
    subjectId?: boolean
    title?: boolean
    description?: boolean
    departmentId?: boolean
    assignedToId?: boolean
    escalatedToId?: boolean
    escalatedAt?: boolean
    escalationReason?: boolean
    resolutionNotes?: boolean
    resolvedAt?: boolean
    slaDeadline?: boolean
    slaBreach?: boolean
    createdById?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    closedAt?: boolean
    version?: boolean
    department?: boolean | AdminCase$departmentArgs<ExtArgs>
    assignedTo?: boolean | AdminCase$assignedToArgs<ExtArgs>
    createdBy?: boolean | AdminDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["adminCase"]>

  export type AdminCaseSelectScalar = {
    id?: boolean
    caseNumber?: boolean
    type?: boolean
    priority?: boolean
    status?: boolean
    subjectType?: boolean
    subjectId?: boolean
    title?: boolean
    description?: boolean
    departmentId?: boolean
    assignedToId?: boolean
    escalatedToId?: boolean
    escalatedAt?: boolean
    escalationReason?: boolean
    resolutionNotes?: boolean
    resolvedAt?: boolean
    slaDeadline?: boolean
    slaBreach?: boolean
    createdById?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    closedAt?: boolean
    version?: boolean
  }

  export type AdminCaseInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    department?: boolean | AdminCase$departmentArgs<ExtArgs>
    assignedTo?: boolean | AdminCase$assignedToArgs<ExtArgs>
    createdBy?: boolean | AdminDefaultArgs<ExtArgs>
    comments?: boolean | AdminCase$commentsArgs<ExtArgs>
    statusHistory?: boolean | AdminCase$statusHistoryArgs<ExtArgs>
    _count?: boolean | AdminCaseCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type AdminCaseIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    department?: boolean | AdminCase$departmentArgs<ExtArgs>
    assignedTo?: boolean | AdminCase$assignedToArgs<ExtArgs>
    createdBy?: boolean | AdminDefaultArgs<ExtArgs>
  }

  export type $AdminCasePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AdminCase"
    objects: {
      department: Prisma.$AdminDepartmentPayload<ExtArgs> | null
      assignedTo: Prisma.$AdminPayload<ExtArgs> | null
      createdBy: Prisma.$AdminPayload<ExtArgs>
      comments: Prisma.$CaseCommentPayload<ExtArgs>[]
      statusHistory: Prisma.$CaseStatusHistoryPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      caseNumber: string
      type: string
      priority: string
      status: string
      subjectType: string
      subjectId: string
      title: string
      description: string
      departmentId: string | null
      assignedToId: string | null
      escalatedToId: string | null
      escalatedAt: Date | null
      escalationReason: string | null
      resolutionNotes: string | null
      resolvedAt: Date | null
      slaDeadline: Date | null
      slaBreach: boolean
      createdById: string
      createdAt: Date
      updatedAt: Date
      closedAt: Date | null
      version: number
    }, ExtArgs["result"]["adminCase"]>
    composites: {}
  }

  type AdminCaseGetPayload<S extends boolean | null | undefined | AdminCaseDefaultArgs> = $Result.GetResult<Prisma.$AdminCasePayload, S>

  type AdminCaseCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<AdminCaseFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: AdminCaseCountAggregateInputType | true
    }

  export interface AdminCaseDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AdminCase'], meta: { name: 'AdminCase' } }
    /**
     * Find zero or one AdminCase that matches the filter.
     * @param {AdminCaseFindUniqueArgs} args - Arguments to find a AdminCase
     * @example
     * // Get one AdminCase
     * const adminCase = await prisma.adminCase.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AdminCaseFindUniqueArgs>(args: SelectSubset<T, AdminCaseFindUniqueArgs<ExtArgs>>): Prisma__AdminCaseClient<$Result.GetResult<Prisma.$AdminCasePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one AdminCase that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {AdminCaseFindUniqueOrThrowArgs} args - Arguments to find a AdminCase
     * @example
     * // Get one AdminCase
     * const adminCase = await prisma.adminCase.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AdminCaseFindUniqueOrThrowArgs>(args: SelectSubset<T, AdminCaseFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AdminCaseClient<$Result.GetResult<Prisma.$AdminCasePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first AdminCase that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminCaseFindFirstArgs} args - Arguments to find a AdminCase
     * @example
     * // Get one AdminCase
     * const adminCase = await prisma.adminCase.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AdminCaseFindFirstArgs>(args?: SelectSubset<T, AdminCaseFindFirstArgs<ExtArgs>>): Prisma__AdminCaseClient<$Result.GetResult<Prisma.$AdminCasePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first AdminCase that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminCaseFindFirstOrThrowArgs} args - Arguments to find a AdminCase
     * @example
     * // Get one AdminCase
     * const adminCase = await prisma.adminCase.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AdminCaseFindFirstOrThrowArgs>(args?: SelectSubset<T, AdminCaseFindFirstOrThrowArgs<ExtArgs>>): Prisma__AdminCaseClient<$Result.GetResult<Prisma.$AdminCasePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more AdminCases that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminCaseFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AdminCases
     * const adminCases = await prisma.adminCase.findMany()
     * 
     * // Get first 10 AdminCases
     * const adminCases = await prisma.adminCase.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const adminCaseWithIdOnly = await prisma.adminCase.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AdminCaseFindManyArgs>(args?: SelectSubset<T, AdminCaseFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdminCasePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a AdminCase.
     * @param {AdminCaseCreateArgs} args - Arguments to create a AdminCase.
     * @example
     * // Create one AdminCase
     * const AdminCase = await prisma.adminCase.create({
     *   data: {
     *     // ... data to create a AdminCase
     *   }
     * })
     * 
     */
    create<T extends AdminCaseCreateArgs>(args: SelectSubset<T, AdminCaseCreateArgs<ExtArgs>>): Prisma__AdminCaseClient<$Result.GetResult<Prisma.$AdminCasePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many AdminCases.
     * @param {AdminCaseCreateManyArgs} args - Arguments to create many AdminCases.
     * @example
     * // Create many AdminCases
     * const adminCase = await prisma.adminCase.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AdminCaseCreateManyArgs>(args?: SelectSubset<T, AdminCaseCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AdminCases and returns the data saved in the database.
     * @param {AdminCaseCreateManyAndReturnArgs} args - Arguments to create many AdminCases.
     * @example
     * // Create many AdminCases
     * const adminCase = await prisma.adminCase.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AdminCases and only return the `id`
     * const adminCaseWithIdOnly = await prisma.adminCase.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AdminCaseCreateManyAndReturnArgs>(args?: SelectSubset<T, AdminCaseCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdminCasePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a AdminCase.
     * @param {AdminCaseDeleteArgs} args - Arguments to delete one AdminCase.
     * @example
     * // Delete one AdminCase
     * const AdminCase = await prisma.adminCase.delete({
     *   where: {
     *     // ... filter to delete one AdminCase
     *   }
     * })
     * 
     */
    delete<T extends AdminCaseDeleteArgs>(args: SelectSubset<T, AdminCaseDeleteArgs<ExtArgs>>): Prisma__AdminCaseClient<$Result.GetResult<Prisma.$AdminCasePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one AdminCase.
     * @param {AdminCaseUpdateArgs} args - Arguments to update one AdminCase.
     * @example
     * // Update one AdminCase
     * const adminCase = await prisma.adminCase.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AdminCaseUpdateArgs>(args: SelectSubset<T, AdminCaseUpdateArgs<ExtArgs>>): Prisma__AdminCaseClient<$Result.GetResult<Prisma.$AdminCasePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more AdminCases.
     * @param {AdminCaseDeleteManyArgs} args - Arguments to filter AdminCases to delete.
     * @example
     * // Delete a few AdminCases
     * const { count } = await prisma.adminCase.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AdminCaseDeleteManyArgs>(args?: SelectSubset<T, AdminCaseDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AdminCases.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminCaseUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AdminCases
     * const adminCase = await prisma.adminCase.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AdminCaseUpdateManyArgs>(args: SelectSubset<T, AdminCaseUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one AdminCase.
     * @param {AdminCaseUpsertArgs} args - Arguments to update or create a AdminCase.
     * @example
     * // Update or create a AdminCase
     * const adminCase = await prisma.adminCase.upsert({
     *   create: {
     *     // ... data to create a AdminCase
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AdminCase we want to update
     *   }
     * })
     */
    upsert<T extends AdminCaseUpsertArgs>(args: SelectSubset<T, AdminCaseUpsertArgs<ExtArgs>>): Prisma__AdminCaseClient<$Result.GetResult<Prisma.$AdminCasePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of AdminCases.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminCaseCountArgs} args - Arguments to filter AdminCases to count.
     * @example
     * // Count the number of AdminCases
     * const count = await prisma.adminCase.count({
     *   where: {
     *     // ... the filter for the AdminCases we want to count
     *   }
     * })
    **/
    count<T extends AdminCaseCountArgs>(
      args?: Subset<T, AdminCaseCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AdminCaseCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AdminCase.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminCaseAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AdminCaseAggregateArgs>(args: Subset<T, AdminCaseAggregateArgs>): Prisma.PrismaPromise<GetAdminCaseAggregateType<T>>

    /**
     * Group by AdminCase.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminCaseGroupByArgs} args - Group by arguments.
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
      T extends AdminCaseGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AdminCaseGroupByArgs['orderBy'] }
        : { orderBy?: AdminCaseGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, AdminCaseGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAdminCaseGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AdminCase model
   */
  readonly fields: AdminCaseFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AdminCase.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AdminCaseClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    department<T extends AdminCase$departmentArgs<ExtArgs> = {}>(args?: Subset<T, AdminCase$departmentArgs<ExtArgs>>): Prisma__AdminDepartmentClient<$Result.GetResult<Prisma.$AdminDepartmentPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    assignedTo<T extends AdminCase$assignedToArgs<ExtArgs> = {}>(args?: Subset<T, AdminCase$assignedToArgs<ExtArgs>>): Prisma__AdminClient<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    createdBy<T extends AdminDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AdminDefaultArgs<ExtArgs>>): Prisma__AdminClient<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    comments<T extends AdminCase$commentsArgs<ExtArgs> = {}>(args?: Subset<T, AdminCase$commentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CaseCommentPayload<ExtArgs>, T, "findMany"> | Null>
    statusHistory<T extends AdminCase$statusHistoryArgs<ExtArgs> = {}>(args?: Subset<T, AdminCase$statusHistoryArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CaseStatusHistoryPayload<ExtArgs>, T, "findMany"> | Null>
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
   * Fields of the AdminCase model
   */ 
  interface AdminCaseFieldRefs {
    readonly id: FieldRef<"AdminCase", 'String'>
    readonly caseNumber: FieldRef<"AdminCase", 'String'>
    readonly type: FieldRef<"AdminCase", 'String'>
    readonly priority: FieldRef<"AdminCase", 'String'>
    readonly status: FieldRef<"AdminCase", 'String'>
    readonly subjectType: FieldRef<"AdminCase", 'String'>
    readonly subjectId: FieldRef<"AdminCase", 'String'>
    readonly title: FieldRef<"AdminCase", 'String'>
    readonly description: FieldRef<"AdminCase", 'String'>
    readonly departmentId: FieldRef<"AdminCase", 'String'>
    readonly assignedToId: FieldRef<"AdminCase", 'String'>
    readonly escalatedToId: FieldRef<"AdminCase", 'String'>
    readonly escalatedAt: FieldRef<"AdminCase", 'DateTime'>
    readonly escalationReason: FieldRef<"AdminCase", 'String'>
    readonly resolutionNotes: FieldRef<"AdminCase", 'String'>
    readonly resolvedAt: FieldRef<"AdminCase", 'DateTime'>
    readonly slaDeadline: FieldRef<"AdminCase", 'DateTime'>
    readonly slaBreach: FieldRef<"AdminCase", 'Boolean'>
    readonly createdById: FieldRef<"AdminCase", 'String'>
    readonly createdAt: FieldRef<"AdminCase", 'DateTime'>
    readonly updatedAt: FieldRef<"AdminCase", 'DateTime'>
    readonly closedAt: FieldRef<"AdminCase", 'DateTime'>
    readonly version: FieldRef<"AdminCase", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * AdminCase findUnique
   */
  export type AdminCaseFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminCase
     */
    select?: AdminCaseSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminCaseInclude<ExtArgs> | null
    /**
     * Filter, which AdminCase to fetch.
     */
    where: AdminCaseWhereUniqueInput
  }

  /**
   * AdminCase findUniqueOrThrow
   */
  export type AdminCaseFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminCase
     */
    select?: AdminCaseSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminCaseInclude<ExtArgs> | null
    /**
     * Filter, which AdminCase to fetch.
     */
    where: AdminCaseWhereUniqueInput
  }

  /**
   * AdminCase findFirst
   */
  export type AdminCaseFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminCase
     */
    select?: AdminCaseSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminCaseInclude<ExtArgs> | null
    /**
     * Filter, which AdminCase to fetch.
     */
    where?: AdminCaseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AdminCases to fetch.
     */
    orderBy?: AdminCaseOrderByWithRelationInput | AdminCaseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AdminCases.
     */
    cursor?: AdminCaseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AdminCases from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AdminCases.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AdminCases.
     */
    distinct?: AdminCaseScalarFieldEnum | AdminCaseScalarFieldEnum[]
  }

  /**
   * AdminCase findFirstOrThrow
   */
  export type AdminCaseFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminCase
     */
    select?: AdminCaseSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminCaseInclude<ExtArgs> | null
    /**
     * Filter, which AdminCase to fetch.
     */
    where?: AdminCaseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AdminCases to fetch.
     */
    orderBy?: AdminCaseOrderByWithRelationInput | AdminCaseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AdminCases.
     */
    cursor?: AdminCaseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AdminCases from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AdminCases.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AdminCases.
     */
    distinct?: AdminCaseScalarFieldEnum | AdminCaseScalarFieldEnum[]
  }

  /**
   * AdminCase findMany
   */
  export type AdminCaseFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminCase
     */
    select?: AdminCaseSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminCaseInclude<ExtArgs> | null
    /**
     * Filter, which AdminCases to fetch.
     */
    where?: AdminCaseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AdminCases to fetch.
     */
    orderBy?: AdminCaseOrderByWithRelationInput | AdminCaseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AdminCases.
     */
    cursor?: AdminCaseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AdminCases from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AdminCases.
     */
    skip?: number
    distinct?: AdminCaseScalarFieldEnum | AdminCaseScalarFieldEnum[]
  }

  /**
   * AdminCase create
   */
  export type AdminCaseCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminCase
     */
    select?: AdminCaseSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminCaseInclude<ExtArgs> | null
    /**
     * The data needed to create a AdminCase.
     */
    data: XOR<AdminCaseCreateInput, AdminCaseUncheckedCreateInput>
  }

  /**
   * AdminCase createMany
   */
  export type AdminCaseCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AdminCases.
     */
    data: AdminCaseCreateManyInput | AdminCaseCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AdminCase createManyAndReturn
   */
  export type AdminCaseCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminCase
     */
    select?: AdminCaseSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many AdminCases.
     */
    data: AdminCaseCreateManyInput | AdminCaseCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminCaseIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * AdminCase update
   */
  export type AdminCaseUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminCase
     */
    select?: AdminCaseSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminCaseInclude<ExtArgs> | null
    /**
     * The data needed to update a AdminCase.
     */
    data: XOR<AdminCaseUpdateInput, AdminCaseUncheckedUpdateInput>
    /**
     * Choose, which AdminCase to update.
     */
    where: AdminCaseWhereUniqueInput
  }

  /**
   * AdminCase updateMany
   */
  export type AdminCaseUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AdminCases.
     */
    data: XOR<AdminCaseUpdateManyMutationInput, AdminCaseUncheckedUpdateManyInput>
    /**
     * Filter which AdminCases to update
     */
    where?: AdminCaseWhereInput
  }

  /**
   * AdminCase upsert
   */
  export type AdminCaseUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminCase
     */
    select?: AdminCaseSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminCaseInclude<ExtArgs> | null
    /**
     * The filter to search for the AdminCase to update in case it exists.
     */
    where: AdminCaseWhereUniqueInput
    /**
     * In case the AdminCase found by the `where` argument doesn't exist, create a new AdminCase with this data.
     */
    create: XOR<AdminCaseCreateInput, AdminCaseUncheckedCreateInput>
    /**
     * In case the AdminCase was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AdminCaseUpdateInput, AdminCaseUncheckedUpdateInput>
  }

  /**
   * AdminCase delete
   */
  export type AdminCaseDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminCase
     */
    select?: AdminCaseSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminCaseInclude<ExtArgs> | null
    /**
     * Filter which AdminCase to delete.
     */
    where: AdminCaseWhereUniqueInput
  }

  /**
   * AdminCase deleteMany
   */
  export type AdminCaseDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AdminCases to delete
     */
    where?: AdminCaseWhereInput
  }

  /**
   * AdminCase.department
   */
  export type AdminCase$departmentArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminDepartment
     */
    select?: AdminDepartmentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminDepartmentInclude<ExtArgs> | null
    where?: AdminDepartmentWhereInput
  }

  /**
   * AdminCase.assignedTo
   */
  export type AdminCase$assignedToArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminInclude<ExtArgs> | null
    where?: AdminWhereInput
  }

  /**
   * AdminCase.comments
   */
  export type AdminCase$commentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CaseComment
     */
    select?: CaseCommentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CaseCommentInclude<ExtArgs> | null
    where?: CaseCommentWhereInput
    orderBy?: CaseCommentOrderByWithRelationInput | CaseCommentOrderByWithRelationInput[]
    cursor?: CaseCommentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CaseCommentScalarFieldEnum | CaseCommentScalarFieldEnum[]
  }

  /**
   * AdminCase.statusHistory
   */
  export type AdminCase$statusHistoryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CaseStatusHistory
     */
    select?: CaseStatusHistorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CaseStatusHistoryInclude<ExtArgs> | null
    where?: CaseStatusHistoryWhereInput
    orderBy?: CaseStatusHistoryOrderByWithRelationInput | CaseStatusHistoryOrderByWithRelationInput[]
    cursor?: CaseStatusHistoryWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CaseStatusHistoryScalarFieldEnum | CaseStatusHistoryScalarFieldEnum[]
  }

  /**
   * AdminCase without action
   */
  export type AdminCaseDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminCase
     */
    select?: AdminCaseSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminCaseInclude<ExtArgs> | null
  }


  /**
   * Model CaseComment
   */

  export type AggregateCaseComment = {
    _count: CaseCommentCountAggregateOutputType | null
    _min: CaseCommentMinAggregateOutputType | null
    _max: CaseCommentMaxAggregateOutputType | null
  }

  export type CaseCommentMinAggregateOutputType = {
    id: string | null
    caseId: string | null
    content: string | null
    isInternal: boolean | null
    authorId: string | null
    authorName: string | null
    createdAt: Date | null
  }

  export type CaseCommentMaxAggregateOutputType = {
    id: string | null
    caseId: string | null
    content: string | null
    isInternal: boolean | null
    authorId: string | null
    authorName: string | null
    createdAt: Date | null
  }

  export type CaseCommentCountAggregateOutputType = {
    id: number
    caseId: number
    content: number
    isInternal: number
    attachments: number
    authorId: number
    authorName: number
    createdAt: number
    _all: number
  }


  export type CaseCommentMinAggregateInputType = {
    id?: true
    caseId?: true
    content?: true
    isInternal?: true
    authorId?: true
    authorName?: true
    createdAt?: true
  }

  export type CaseCommentMaxAggregateInputType = {
    id?: true
    caseId?: true
    content?: true
    isInternal?: true
    authorId?: true
    authorName?: true
    createdAt?: true
  }

  export type CaseCommentCountAggregateInputType = {
    id?: true
    caseId?: true
    content?: true
    isInternal?: true
    attachments?: true
    authorId?: true
    authorName?: true
    createdAt?: true
    _all?: true
  }

  export type CaseCommentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CaseComment to aggregate.
     */
    where?: CaseCommentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CaseComments to fetch.
     */
    orderBy?: CaseCommentOrderByWithRelationInput | CaseCommentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CaseCommentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CaseComments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CaseComments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CaseComments
    **/
    _count?: true | CaseCommentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CaseCommentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CaseCommentMaxAggregateInputType
  }

  export type GetCaseCommentAggregateType<T extends CaseCommentAggregateArgs> = {
        [P in keyof T & keyof AggregateCaseComment]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCaseComment[P]>
      : GetScalarType<T[P], AggregateCaseComment[P]>
  }




  export type CaseCommentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CaseCommentWhereInput
    orderBy?: CaseCommentOrderByWithAggregationInput | CaseCommentOrderByWithAggregationInput[]
    by: CaseCommentScalarFieldEnum[] | CaseCommentScalarFieldEnum
    having?: CaseCommentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CaseCommentCountAggregateInputType | true
    _min?: CaseCommentMinAggregateInputType
    _max?: CaseCommentMaxAggregateInputType
  }

  export type CaseCommentGroupByOutputType = {
    id: string
    caseId: string
    content: string
    isInternal: boolean
    attachments: JsonValue | null
    authorId: string
    authorName: string
    createdAt: Date
    _count: CaseCommentCountAggregateOutputType | null
    _min: CaseCommentMinAggregateOutputType | null
    _max: CaseCommentMaxAggregateOutputType | null
  }

  type GetCaseCommentGroupByPayload<T extends CaseCommentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CaseCommentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CaseCommentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CaseCommentGroupByOutputType[P]>
            : GetScalarType<T[P], CaseCommentGroupByOutputType[P]>
        }
      >
    >


  export type CaseCommentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    caseId?: boolean
    content?: boolean
    isInternal?: boolean
    attachments?: boolean
    authorId?: boolean
    authorName?: boolean
    createdAt?: boolean
    case?: boolean | AdminCaseDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["caseComment"]>

  export type CaseCommentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    caseId?: boolean
    content?: boolean
    isInternal?: boolean
    attachments?: boolean
    authorId?: boolean
    authorName?: boolean
    createdAt?: boolean
    case?: boolean | AdminCaseDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["caseComment"]>

  export type CaseCommentSelectScalar = {
    id?: boolean
    caseId?: boolean
    content?: boolean
    isInternal?: boolean
    attachments?: boolean
    authorId?: boolean
    authorName?: boolean
    createdAt?: boolean
  }

  export type CaseCommentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    case?: boolean | AdminCaseDefaultArgs<ExtArgs>
  }
  export type CaseCommentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    case?: boolean | AdminCaseDefaultArgs<ExtArgs>
  }

  export type $CaseCommentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CaseComment"
    objects: {
      case: Prisma.$AdminCasePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      caseId: string
      content: string
      isInternal: boolean
      attachments: Prisma.JsonValue | null
      authorId: string
      authorName: string
      createdAt: Date
    }, ExtArgs["result"]["caseComment"]>
    composites: {}
  }

  type CaseCommentGetPayload<S extends boolean | null | undefined | CaseCommentDefaultArgs> = $Result.GetResult<Prisma.$CaseCommentPayload, S>

  type CaseCommentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<CaseCommentFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: CaseCommentCountAggregateInputType | true
    }

  export interface CaseCommentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CaseComment'], meta: { name: 'CaseComment' } }
    /**
     * Find zero or one CaseComment that matches the filter.
     * @param {CaseCommentFindUniqueArgs} args - Arguments to find a CaseComment
     * @example
     * // Get one CaseComment
     * const caseComment = await prisma.caseComment.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CaseCommentFindUniqueArgs>(args: SelectSubset<T, CaseCommentFindUniqueArgs<ExtArgs>>): Prisma__CaseCommentClient<$Result.GetResult<Prisma.$CaseCommentPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one CaseComment that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {CaseCommentFindUniqueOrThrowArgs} args - Arguments to find a CaseComment
     * @example
     * // Get one CaseComment
     * const caseComment = await prisma.caseComment.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CaseCommentFindUniqueOrThrowArgs>(args: SelectSubset<T, CaseCommentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CaseCommentClient<$Result.GetResult<Prisma.$CaseCommentPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first CaseComment that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CaseCommentFindFirstArgs} args - Arguments to find a CaseComment
     * @example
     * // Get one CaseComment
     * const caseComment = await prisma.caseComment.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CaseCommentFindFirstArgs>(args?: SelectSubset<T, CaseCommentFindFirstArgs<ExtArgs>>): Prisma__CaseCommentClient<$Result.GetResult<Prisma.$CaseCommentPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first CaseComment that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CaseCommentFindFirstOrThrowArgs} args - Arguments to find a CaseComment
     * @example
     * // Get one CaseComment
     * const caseComment = await prisma.caseComment.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CaseCommentFindFirstOrThrowArgs>(args?: SelectSubset<T, CaseCommentFindFirstOrThrowArgs<ExtArgs>>): Prisma__CaseCommentClient<$Result.GetResult<Prisma.$CaseCommentPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more CaseComments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CaseCommentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CaseComments
     * const caseComments = await prisma.caseComment.findMany()
     * 
     * // Get first 10 CaseComments
     * const caseComments = await prisma.caseComment.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const caseCommentWithIdOnly = await prisma.caseComment.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CaseCommentFindManyArgs>(args?: SelectSubset<T, CaseCommentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CaseCommentPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a CaseComment.
     * @param {CaseCommentCreateArgs} args - Arguments to create a CaseComment.
     * @example
     * // Create one CaseComment
     * const CaseComment = await prisma.caseComment.create({
     *   data: {
     *     // ... data to create a CaseComment
     *   }
     * })
     * 
     */
    create<T extends CaseCommentCreateArgs>(args: SelectSubset<T, CaseCommentCreateArgs<ExtArgs>>): Prisma__CaseCommentClient<$Result.GetResult<Prisma.$CaseCommentPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many CaseComments.
     * @param {CaseCommentCreateManyArgs} args - Arguments to create many CaseComments.
     * @example
     * // Create many CaseComments
     * const caseComment = await prisma.caseComment.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CaseCommentCreateManyArgs>(args?: SelectSubset<T, CaseCommentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CaseComments and returns the data saved in the database.
     * @param {CaseCommentCreateManyAndReturnArgs} args - Arguments to create many CaseComments.
     * @example
     * // Create many CaseComments
     * const caseComment = await prisma.caseComment.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CaseComments and only return the `id`
     * const caseCommentWithIdOnly = await prisma.caseComment.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CaseCommentCreateManyAndReturnArgs>(args?: SelectSubset<T, CaseCommentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CaseCommentPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a CaseComment.
     * @param {CaseCommentDeleteArgs} args - Arguments to delete one CaseComment.
     * @example
     * // Delete one CaseComment
     * const CaseComment = await prisma.caseComment.delete({
     *   where: {
     *     // ... filter to delete one CaseComment
     *   }
     * })
     * 
     */
    delete<T extends CaseCommentDeleteArgs>(args: SelectSubset<T, CaseCommentDeleteArgs<ExtArgs>>): Prisma__CaseCommentClient<$Result.GetResult<Prisma.$CaseCommentPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one CaseComment.
     * @param {CaseCommentUpdateArgs} args - Arguments to update one CaseComment.
     * @example
     * // Update one CaseComment
     * const caseComment = await prisma.caseComment.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CaseCommentUpdateArgs>(args: SelectSubset<T, CaseCommentUpdateArgs<ExtArgs>>): Prisma__CaseCommentClient<$Result.GetResult<Prisma.$CaseCommentPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more CaseComments.
     * @param {CaseCommentDeleteManyArgs} args - Arguments to filter CaseComments to delete.
     * @example
     * // Delete a few CaseComments
     * const { count } = await prisma.caseComment.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CaseCommentDeleteManyArgs>(args?: SelectSubset<T, CaseCommentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CaseComments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CaseCommentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CaseComments
     * const caseComment = await prisma.caseComment.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CaseCommentUpdateManyArgs>(args: SelectSubset<T, CaseCommentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one CaseComment.
     * @param {CaseCommentUpsertArgs} args - Arguments to update or create a CaseComment.
     * @example
     * // Update or create a CaseComment
     * const caseComment = await prisma.caseComment.upsert({
     *   create: {
     *     // ... data to create a CaseComment
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CaseComment we want to update
     *   }
     * })
     */
    upsert<T extends CaseCommentUpsertArgs>(args: SelectSubset<T, CaseCommentUpsertArgs<ExtArgs>>): Prisma__CaseCommentClient<$Result.GetResult<Prisma.$CaseCommentPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of CaseComments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CaseCommentCountArgs} args - Arguments to filter CaseComments to count.
     * @example
     * // Count the number of CaseComments
     * const count = await prisma.caseComment.count({
     *   where: {
     *     // ... the filter for the CaseComments we want to count
     *   }
     * })
    **/
    count<T extends CaseCommentCountArgs>(
      args?: Subset<T, CaseCommentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CaseCommentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CaseComment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CaseCommentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends CaseCommentAggregateArgs>(args: Subset<T, CaseCommentAggregateArgs>): Prisma.PrismaPromise<GetCaseCommentAggregateType<T>>

    /**
     * Group by CaseComment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CaseCommentGroupByArgs} args - Group by arguments.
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
      T extends CaseCommentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CaseCommentGroupByArgs['orderBy'] }
        : { orderBy?: CaseCommentGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, CaseCommentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCaseCommentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CaseComment model
   */
  readonly fields: CaseCommentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CaseComment.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CaseCommentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    case<T extends AdminCaseDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AdminCaseDefaultArgs<ExtArgs>>): Prisma__AdminCaseClient<$Result.GetResult<Prisma.$AdminCasePayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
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
   * Fields of the CaseComment model
   */ 
  interface CaseCommentFieldRefs {
    readonly id: FieldRef<"CaseComment", 'String'>
    readonly caseId: FieldRef<"CaseComment", 'String'>
    readonly content: FieldRef<"CaseComment", 'String'>
    readonly isInternal: FieldRef<"CaseComment", 'Boolean'>
    readonly attachments: FieldRef<"CaseComment", 'Json'>
    readonly authorId: FieldRef<"CaseComment", 'String'>
    readonly authorName: FieldRef<"CaseComment", 'String'>
    readonly createdAt: FieldRef<"CaseComment", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * CaseComment findUnique
   */
  export type CaseCommentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CaseComment
     */
    select?: CaseCommentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CaseCommentInclude<ExtArgs> | null
    /**
     * Filter, which CaseComment to fetch.
     */
    where: CaseCommentWhereUniqueInput
  }

  /**
   * CaseComment findUniqueOrThrow
   */
  export type CaseCommentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CaseComment
     */
    select?: CaseCommentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CaseCommentInclude<ExtArgs> | null
    /**
     * Filter, which CaseComment to fetch.
     */
    where: CaseCommentWhereUniqueInput
  }

  /**
   * CaseComment findFirst
   */
  export type CaseCommentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CaseComment
     */
    select?: CaseCommentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CaseCommentInclude<ExtArgs> | null
    /**
     * Filter, which CaseComment to fetch.
     */
    where?: CaseCommentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CaseComments to fetch.
     */
    orderBy?: CaseCommentOrderByWithRelationInput | CaseCommentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CaseComments.
     */
    cursor?: CaseCommentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CaseComments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CaseComments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CaseComments.
     */
    distinct?: CaseCommentScalarFieldEnum | CaseCommentScalarFieldEnum[]
  }

  /**
   * CaseComment findFirstOrThrow
   */
  export type CaseCommentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CaseComment
     */
    select?: CaseCommentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CaseCommentInclude<ExtArgs> | null
    /**
     * Filter, which CaseComment to fetch.
     */
    where?: CaseCommentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CaseComments to fetch.
     */
    orderBy?: CaseCommentOrderByWithRelationInput | CaseCommentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CaseComments.
     */
    cursor?: CaseCommentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CaseComments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CaseComments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CaseComments.
     */
    distinct?: CaseCommentScalarFieldEnum | CaseCommentScalarFieldEnum[]
  }

  /**
   * CaseComment findMany
   */
  export type CaseCommentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CaseComment
     */
    select?: CaseCommentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CaseCommentInclude<ExtArgs> | null
    /**
     * Filter, which CaseComments to fetch.
     */
    where?: CaseCommentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CaseComments to fetch.
     */
    orderBy?: CaseCommentOrderByWithRelationInput | CaseCommentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CaseComments.
     */
    cursor?: CaseCommentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CaseComments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CaseComments.
     */
    skip?: number
    distinct?: CaseCommentScalarFieldEnum | CaseCommentScalarFieldEnum[]
  }

  /**
   * CaseComment create
   */
  export type CaseCommentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CaseComment
     */
    select?: CaseCommentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CaseCommentInclude<ExtArgs> | null
    /**
     * The data needed to create a CaseComment.
     */
    data: XOR<CaseCommentCreateInput, CaseCommentUncheckedCreateInput>
  }

  /**
   * CaseComment createMany
   */
  export type CaseCommentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CaseComments.
     */
    data: CaseCommentCreateManyInput | CaseCommentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CaseComment createManyAndReturn
   */
  export type CaseCommentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CaseComment
     */
    select?: CaseCommentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many CaseComments.
     */
    data: CaseCommentCreateManyInput | CaseCommentCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CaseCommentIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * CaseComment update
   */
  export type CaseCommentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CaseComment
     */
    select?: CaseCommentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CaseCommentInclude<ExtArgs> | null
    /**
     * The data needed to update a CaseComment.
     */
    data: XOR<CaseCommentUpdateInput, CaseCommentUncheckedUpdateInput>
    /**
     * Choose, which CaseComment to update.
     */
    where: CaseCommentWhereUniqueInput
  }

  /**
   * CaseComment updateMany
   */
  export type CaseCommentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CaseComments.
     */
    data: XOR<CaseCommentUpdateManyMutationInput, CaseCommentUncheckedUpdateManyInput>
    /**
     * Filter which CaseComments to update
     */
    where?: CaseCommentWhereInput
  }

  /**
   * CaseComment upsert
   */
  export type CaseCommentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CaseComment
     */
    select?: CaseCommentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CaseCommentInclude<ExtArgs> | null
    /**
     * The filter to search for the CaseComment to update in case it exists.
     */
    where: CaseCommentWhereUniqueInput
    /**
     * In case the CaseComment found by the `where` argument doesn't exist, create a new CaseComment with this data.
     */
    create: XOR<CaseCommentCreateInput, CaseCommentUncheckedCreateInput>
    /**
     * In case the CaseComment was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CaseCommentUpdateInput, CaseCommentUncheckedUpdateInput>
  }

  /**
   * CaseComment delete
   */
  export type CaseCommentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CaseComment
     */
    select?: CaseCommentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CaseCommentInclude<ExtArgs> | null
    /**
     * Filter which CaseComment to delete.
     */
    where: CaseCommentWhereUniqueInput
  }

  /**
   * CaseComment deleteMany
   */
  export type CaseCommentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CaseComments to delete
     */
    where?: CaseCommentWhereInput
  }

  /**
   * CaseComment without action
   */
  export type CaseCommentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CaseComment
     */
    select?: CaseCommentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CaseCommentInclude<ExtArgs> | null
  }


  /**
   * Model CaseStatusHistory
   */

  export type AggregateCaseStatusHistory = {
    _count: CaseStatusHistoryCountAggregateOutputType | null
    _min: CaseStatusHistoryMinAggregateOutputType | null
    _max: CaseStatusHistoryMaxAggregateOutputType | null
  }

  export type CaseStatusHistoryMinAggregateOutputType = {
    id: string | null
    caseId: string | null
    previousStatus: string | null
    newStatus: string | null
    changedBy: string | null
    reason: string | null
    createdAt: Date | null
  }

  export type CaseStatusHistoryMaxAggregateOutputType = {
    id: string | null
    caseId: string | null
    previousStatus: string | null
    newStatus: string | null
    changedBy: string | null
    reason: string | null
    createdAt: Date | null
  }

  export type CaseStatusHistoryCountAggregateOutputType = {
    id: number
    caseId: number
    previousStatus: number
    newStatus: number
    changedBy: number
    reason: number
    createdAt: number
    _all: number
  }


  export type CaseStatusHistoryMinAggregateInputType = {
    id?: true
    caseId?: true
    previousStatus?: true
    newStatus?: true
    changedBy?: true
    reason?: true
    createdAt?: true
  }

  export type CaseStatusHistoryMaxAggregateInputType = {
    id?: true
    caseId?: true
    previousStatus?: true
    newStatus?: true
    changedBy?: true
    reason?: true
    createdAt?: true
  }

  export type CaseStatusHistoryCountAggregateInputType = {
    id?: true
    caseId?: true
    previousStatus?: true
    newStatus?: true
    changedBy?: true
    reason?: true
    createdAt?: true
    _all?: true
  }

  export type CaseStatusHistoryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CaseStatusHistory to aggregate.
     */
    where?: CaseStatusHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CaseStatusHistories to fetch.
     */
    orderBy?: CaseStatusHistoryOrderByWithRelationInput | CaseStatusHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CaseStatusHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CaseStatusHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CaseStatusHistories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CaseStatusHistories
    **/
    _count?: true | CaseStatusHistoryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CaseStatusHistoryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CaseStatusHistoryMaxAggregateInputType
  }

  export type GetCaseStatusHistoryAggregateType<T extends CaseStatusHistoryAggregateArgs> = {
        [P in keyof T & keyof AggregateCaseStatusHistory]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCaseStatusHistory[P]>
      : GetScalarType<T[P], AggregateCaseStatusHistory[P]>
  }




  export type CaseStatusHistoryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CaseStatusHistoryWhereInput
    orderBy?: CaseStatusHistoryOrderByWithAggregationInput | CaseStatusHistoryOrderByWithAggregationInput[]
    by: CaseStatusHistoryScalarFieldEnum[] | CaseStatusHistoryScalarFieldEnum
    having?: CaseStatusHistoryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CaseStatusHistoryCountAggregateInputType | true
    _min?: CaseStatusHistoryMinAggregateInputType
    _max?: CaseStatusHistoryMaxAggregateInputType
  }

  export type CaseStatusHistoryGroupByOutputType = {
    id: string
    caseId: string
    previousStatus: string | null
    newStatus: string
    changedBy: string
    reason: string | null
    createdAt: Date
    _count: CaseStatusHistoryCountAggregateOutputType | null
    _min: CaseStatusHistoryMinAggregateOutputType | null
    _max: CaseStatusHistoryMaxAggregateOutputType | null
  }

  type GetCaseStatusHistoryGroupByPayload<T extends CaseStatusHistoryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CaseStatusHistoryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CaseStatusHistoryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CaseStatusHistoryGroupByOutputType[P]>
            : GetScalarType<T[P], CaseStatusHistoryGroupByOutputType[P]>
        }
      >
    >


  export type CaseStatusHistorySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    caseId?: boolean
    previousStatus?: boolean
    newStatus?: boolean
    changedBy?: boolean
    reason?: boolean
    createdAt?: boolean
    case?: boolean | AdminCaseDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["caseStatusHistory"]>

  export type CaseStatusHistorySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    caseId?: boolean
    previousStatus?: boolean
    newStatus?: boolean
    changedBy?: boolean
    reason?: boolean
    createdAt?: boolean
    case?: boolean | AdminCaseDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["caseStatusHistory"]>

  export type CaseStatusHistorySelectScalar = {
    id?: boolean
    caseId?: boolean
    previousStatus?: boolean
    newStatus?: boolean
    changedBy?: boolean
    reason?: boolean
    createdAt?: boolean
  }

  export type CaseStatusHistoryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    case?: boolean | AdminCaseDefaultArgs<ExtArgs>
  }
  export type CaseStatusHistoryIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    case?: boolean | AdminCaseDefaultArgs<ExtArgs>
  }

  export type $CaseStatusHistoryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CaseStatusHistory"
    objects: {
      case: Prisma.$AdminCasePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      caseId: string
      previousStatus: string | null
      newStatus: string
      changedBy: string
      reason: string | null
      createdAt: Date
    }, ExtArgs["result"]["caseStatusHistory"]>
    composites: {}
  }

  type CaseStatusHistoryGetPayload<S extends boolean | null | undefined | CaseStatusHistoryDefaultArgs> = $Result.GetResult<Prisma.$CaseStatusHistoryPayload, S>

  type CaseStatusHistoryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<CaseStatusHistoryFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: CaseStatusHistoryCountAggregateInputType | true
    }

  export interface CaseStatusHistoryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CaseStatusHistory'], meta: { name: 'CaseStatusHistory' } }
    /**
     * Find zero or one CaseStatusHistory that matches the filter.
     * @param {CaseStatusHistoryFindUniqueArgs} args - Arguments to find a CaseStatusHistory
     * @example
     * // Get one CaseStatusHistory
     * const caseStatusHistory = await prisma.caseStatusHistory.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CaseStatusHistoryFindUniqueArgs>(args: SelectSubset<T, CaseStatusHistoryFindUniqueArgs<ExtArgs>>): Prisma__CaseStatusHistoryClient<$Result.GetResult<Prisma.$CaseStatusHistoryPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one CaseStatusHistory that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {CaseStatusHistoryFindUniqueOrThrowArgs} args - Arguments to find a CaseStatusHistory
     * @example
     * // Get one CaseStatusHistory
     * const caseStatusHistory = await prisma.caseStatusHistory.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CaseStatusHistoryFindUniqueOrThrowArgs>(args: SelectSubset<T, CaseStatusHistoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CaseStatusHistoryClient<$Result.GetResult<Prisma.$CaseStatusHistoryPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first CaseStatusHistory that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CaseStatusHistoryFindFirstArgs} args - Arguments to find a CaseStatusHistory
     * @example
     * // Get one CaseStatusHistory
     * const caseStatusHistory = await prisma.caseStatusHistory.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CaseStatusHistoryFindFirstArgs>(args?: SelectSubset<T, CaseStatusHistoryFindFirstArgs<ExtArgs>>): Prisma__CaseStatusHistoryClient<$Result.GetResult<Prisma.$CaseStatusHistoryPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first CaseStatusHistory that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CaseStatusHistoryFindFirstOrThrowArgs} args - Arguments to find a CaseStatusHistory
     * @example
     * // Get one CaseStatusHistory
     * const caseStatusHistory = await prisma.caseStatusHistory.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CaseStatusHistoryFindFirstOrThrowArgs>(args?: SelectSubset<T, CaseStatusHistoryFindFirstOrThrowArgs<ExtArgs>>): Prisma__CaseStatusHistoryClient<$Result.GetResult<Prisma.$CaseStatusHistoryPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more CaseStatusHistories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CaseStatusHistoryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CaseStatusHistories
     * const caseStatusHistories = await prisma.caseStatusHistory.findMany()
     * 
     * // Get first 10 CaseStatusHistories
     * const caseStatusHistories = await prisma.caseStatusHistory.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const caseStatusHistoryWithIdOnly = await prisma.caseStatusHistory.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CaseStatusHistoryFindManyArgs>(args?: SelectSubset<T, CaseStatusHistoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CaseStatusHistoryPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a CaseStatusHistory.
     * @param {CaseStatusHistoryCreateArgs} args - Arguments to create a CaseStatusHistory.
     * @example
     * // Create one CaseStatusHistory
     * const CaseStatusHistory = await prisma.caseStatusHistory.create({
     *   data: {
     *     // ... data to create a CaseStatusHistory
     *   }
     * })
     * 
     */
    create<T extends CaseStatusHistoryCreateArgs>(args: SelectSubset<T, CaseStatusHistoryCreateArgs<ExtArgs>>): Prisma__CaseStatusHistoryClient<$Result.GetResult<Prisma.$CaseStatusHistoryPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many CaseStatusHistories.
     * @param {CaseStatusHistoryCreateManyArgs} args - Arguments to create many CaseStatusHistories.
     * @example
     * // Create many CaseStatusHistories
     * const caseStatusHistory = await prisma.caseStatusHistory.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CaseStatusHistoryCreateManyArgs>(args?: SelectSubset<T, CaseStatusHistoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CaseStatusHistories and returns the data saved in the database.
     * @param {CaseStatusHistoryCreateManyAndReturnArgs} args - Arguments to create many CaseStatusHistories.
     * @example
     * // Create many CaseStatusHistories
     * const caseStatusHistory = await prisma.caseStatusHistory.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CaseStatusHistories and only return the `id`
     * const caseStatusHistoryWithIdOnly = await prisma.caseStatusHistory.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CaseStatusHistoryCreateManyAndReturnArgs>(args?: SelectSubset<T, CaseStatusHistoryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CaseStatusHistoryPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a CaseStatusHistory.
     * @param {CaseStatusHistoryDeleteArgs} args - Arguments to delete one CaseStatusHistory.
     * @example
     * // Delete one CaseStatusHistory
     * const CaseStatusHistory = await prisma.caseStatusHistory.delete({
     *   where: {
     *     // ... filter to delete one CaseStatusHistory
     *   }
     * })
     * 
     */
    delete<T extends CaseStatusHistoryDeleteArgs>(args: SelectSubset<T, CaseStatusHistoryDeleteArgs<ExtArgs>>): Prisma__CaseStatusHistoryClient<$Result.GetResult<Prisma.$CaseStatusHistoryPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one CaseStatusHistory.
     * @param {CaseStatusHistoryUpdateArgs} args - Arguments to update one CaseStatusHistory.
     * @example
     * // Update one CaseStatusHistory
     * const caseStatusHistory = await prisma.caseStatusHistory.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CaseStatusHistoryUpdateArgs>(args: SelectSubset<T, CaseStatusHistoryUpdateArgs<ExtArgs>>): Prisma__CaseStatusHistoryClient<$Result.GetResult<Prisma.$CaseStatusHistoryPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more CaseStatusHistories.
     * @param {CaseStatusHistoryDeleteManyArgs} args - Arguments to filter CaseStatusHistories to delete.
     * @example
     * // Delete a few CaseStatusHistories
     * const { count } = await prisma.caseStatusHistory.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CaseStatusHistoryDeleteManyArgs>(args?: SelectSubset<T, CaseStatusHistoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CaseStatusHistories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CaseStatusHistoryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CaseStatusHistories
     * const caseStatusHistory = await prisma.caseStatusHistory.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CaseStatusHistoryUpdateManyArgs>(args: SelectSubset<T, CaseStatusHistoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one CaseStatusHistory.
     * @param {CaseStatusHistoryUpsertArgs} args - Arguments to update or create a CaseStatusHistory.
     * @example
     * // Update or create a CaseStatusHistory
     * const caseStatusHistory = await prisma.caseStatusHistory.upsert({
     *   create: {
     *     // ... data to create a CaseStatusHistory
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CaseStatusHistory we want to update
     *   }
     * })
     */
    upsert<T extends CaseStatusHistoryUpsertArgs>(args: SelectSubset<T, CaseStatusHistoryUpsertArgs<ExtArgs>>): Prisma__CaseStatusHistoryClient<$Result.GetResult<Prisma.$CaseStatusHistoryPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of CaseStatusHistories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CaseStatusHistoryCountArgs} args - Arguments to filter CaseStatusHistories to count.
     * @example
     * // Count the number of CaseStatusHistories
     * const count = await prisma.caseStatusHistory.count({
     *   where: {
     *     // ... the filter for the CaseStatusHistories we want to count
     *   }
     * })
    **/
    count<T extends CaseStatusHistoryCountArgs>(
      args?: Subset<T, CaseStatusHistoryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CaseStatusHistoryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CaseStatusHistory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CaseStatusHistoryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends CaseStatusHistoryAggregateArgs>(args: Subset<T, CaseStatusHistoryAggregateArgs>): Prisma.PrismaPromise<GetCaseStatusHistoryAggregateType<T>>

    /**
     * Group by CaseStatusHistory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CaseStatusHistoryGroupByArgs} args - Group by arguments.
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
      T extends CaseStatusHistoryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CaseStatusHistoryGroupByArgs['orderBy'] }
        : { orderBy?: CaseStatusHistoryGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, CaseStatusHistoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCaseStatusHistoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CaseStatusHistory model
   */
  readonly fields: CaseStatusHistoryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CaseStatusHistory.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CaseStatusHistoryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    case<T extends AdminCaseDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AdminCaseDefaultArgs<ExtArgs>>): Prisma__AdminCaseClient<$Result.GetResult<Prisma.$AdminCasePayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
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
   * Fields of the CaseStatusHistory model
   */ 
  interface CaseStatusHistoryFieldRefs {
    readonly id: FieldRef<"CaseStatusHistory", 'String'>
    readonly caseId: FieldRef<"CaseStatusHistory", 'String'>
    readonly previousStatus: FieldRef<"CaseStatusHistory", 'String'>
    readonly newStatus: FieldRef<"CaseStatusHistory", 'String'>
    readonly changedBy: FieldRef<"CaseStatusHistory", 'String'>
    readonly reason: FieldRef<"CaseStatusHistory", 'String'>
    readonly createdAt: FieldRef<"CaseStatusHistory", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * CaseStatusHistory findUnique
   */
  export type CaseStatusHistoryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CaseStatusHistory
     */
    select?: CaseStatusHistorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CaseStatusHistoryInclude<ExtArgs> | null
    /**
     * Filter, which CaseStatusHistory to fetch.
     */
    where: CaseStatusHistoryWhereUniqueInput
  }

  /**
   * CaseStatusHistory findUniqueOrThrow
   */
  export type CaseStatusHistoryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CaseStatusHistory
     */
    select?: CaseStatusHistorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CaseStatusHistoryInclude<ExtArgs> | null
    /**
     * Filter, which CaseStatusHistory to fetch.
     */
    where: CaseStatusHistoryWhereUniqueInput
  }

  /**
   * CaseStatusHistory findFirst
   */
  export type CaseStatusHistoryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CaseStatusHistory
     */
    select?: CaseStatusHistorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CaseStatusHistoryInclude<ExtArgs> | null
    /**
     * Filter, which CaseStatusHistory to fetch.
     */
    where?: CaseStatusHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CaseStatusHistories to fetch.
     */
    orderBy?: CaseStatusHistoryOrderByWithRelationInput | CaseStatusHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CaseStatusHistories.
     */
    cursor?: CaseStatusHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CaseStatusHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CaseStatusHistories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CaseStatusHistories.
     */
    distinct?: CaseStatusHistoryScalarFieldEnum | CaseStatusHistoryScalarFieldEnum[]
  }

  /**
   * CaseStatusHistory findFirstOrThrow
   */
  export type CaseStatusHistoryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CaseStatusHistory
     */
    select?: CaseStatusHistorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CaseStatusHistoryInclude<ExtArgs> | null
    /**
     * Filter, which CaseStatusHistory to fetch.
     */
    where?: CaseStatusHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CaseStatusHistories to fetch.
     */
    orderBy?: CaseStatusHistoryOrderByWithRelationInput | CaseStatusHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CaseStatusHistories.
     */
    cursor?: CaseStatusHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CaseStatusHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CaseStatusHistories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CaseStatusHistories.
     */
    distinct?: CaseStatusHistoryScalarFieldEnum | CaseStatusHistoryScalarFieldEnum[]
  }

  /**
   * CaseStatusHistory findMany
   */
  export type CaseStatusHistoryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CaseStatusHistory
     */
    select?: CaseStatusHistorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CaseStatusHistoryInclude<ExtArgs> | null
    /**
     * Filter, which CaseStatusHistories to fetch.
     */
    where?: CaseStatusHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CaseStatusHistories to fetch.
     */
    orderBy?: CaseStatusHistoryOrderByWithRelationInput | CaseStatusHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CaseStatusHistories.
     */
    cursor?: CaseStatusHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CaseStatusHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CaseStatusHistories.
     */
    skip?: number
    distinct?: CaseStatusHistoryScalarFieldEnum | CaseStatusHistoryScalarFieldEnum[]
  }

  /**
   * CaseStatusHistory create
   */
  export type CaseStatusHistoryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CaseStatusHistory
     */
    select?: CaseStatusHistorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CaseStatusHistoryInclude<ExtArgs> | null
    /**
     * The data needed to create a CaseStatusHistory.
     */
    data: XOR<CaseStatusHistoryCreateInput, CaseStatusHistoryUncheckedCreateInput>
  }

  /**
   * CaseStatusHistory createMany
   */
  export type CaseStatusHistoryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CaseStatusHistories.
     */
    data: CaseStatusHistoryCreateManyInput | CaseStatusHistoryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CaseStatusHistory createManyAndReturn
   */
  export type CaseStatusHistoryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CaseStatusHistory
     */
    select?: CaseStatusHistorySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many CaseStatusHistories.
     */
    data: CaseStatusHistoryCreateManyInput | CaseStatusHistoryCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CaseStatusHistoryIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * CaseStatusHistory update
   */
  export type CaseStatusHistoryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CaseStatusHistory
     */
    select?: CaseStatusHistorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CaseStatusHistoryInclude<ExtArgs> | null
    /**
     * The data needed to update a CaseStatusHistory.
     */
    data: XOR<CaseStatusHistoryUpdateInput, CaseStatusHistoryUncheckedUpdateInput>
    /**
     * Choose, which CaseStatusHistory to update.
     */
    where: CaseStatusHistoryWhereUniqueInput
  }

  /**
   * CaseStatusHistory updateMany
   */
  export type CaseStatusHistoryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CaseStatusHistories.
     */
    data: XOR<CaseStatusHistoryUpdateManyMutationInput, CaseStatusHistoryUncheckedUpdateManyInput>
    /**
     * Filter which CaseStatusHistories to update
     */
    where?: CaseStatusHistoryWhereInput
  }

  /**
   * CaseStatusHistory upsert
   */
  export type CaseStatusHistoryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CaseStatusHistory
     */
    select?: CaseStatusHistorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CaseStatusHistoryInclude<ExtArgs> | null
    /**
     * The filter to search for the CaseStatusHistory to update in case it exists.
     */
    where: CaseStatusHistoryWhereUniqueInput
    /**
     * In case the CaseStatusHistory found by the `where` argument doesn't exist, create a new CaseStatusHistory with this data.
     */
    create: XOR<CaseStatusHistoryCreateInput, CaseStatusHistoryUncheckedCreateInput>
    /**
     * In case the CaseStatusHistory was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CaseStatusHistoryUpdateInput, CaseStatusHistoryUncheckedUpdateInput>
  }

  /**
   * CaseStatusHistory delete
   */
  export type CaseStatusHistoryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CaseStatusHistory
     */
    select?: CaseStatusHistorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CaseStatusHistoryInclude<ExtArgs> | null
    /**
     * Filter which CaseStatusHistory to delete.
     */
    where: CaseStatusHistoryWhereUniqueInput
  }

  /**
   * CaseStatusHistory deleteMany
   */
  export type CaseStatusHistoryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CaseStatusHistories to delete
     */
    where?: CaseStatusHistoryWhereInput
  }

  /**
   * CaseStatusHistory without action
   */
  export type CaseStatusHistoryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CaseStatusHistory
     */
    select?: CaseStatusHistorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CaseStatusHistoryInclude<ExtArgs> | null
  }


  /**
   * Model AdminAction
   */

  export type AggregateAdminAction = {
    _count: AdminActionCountAggregateOutputType | null
    _min: AdminActionMinAggregateOutputType | null
    _max: AdminActionMaxAggregateOutputType | null
  }

  export type AdminActionMinAggregateOutputType = {
    id: string | null
    adminId: string | null
    actionType: string | null
    targetType: string | null
    targetId: string | null
    reason: string | null
    ipAddress: string | null
    userAgent: string | null
    success: boolean | null
    errorMessage: string | null
    createdAt: Date | null
  }

  export type AdminActionMaxAggregateOutputType = {
    id: string | null
    adminId: string | null
    actionType: string | null
    targetType: string | null
    targetId: string | null
    reason: string | null
    ipAddress: string | null
    userAgent: string | null
    success: boolean | null
    errorMessage: string | null
    createdAt: Date | null
  }

  export type AdminActionCountAggregateOutputType = {
    id: number
    adminId: number
    actionType: number
    targetType: number
    targetId: number
    reason: number
    metadata: number
    ipAddress: number
    userAgent: number
    success: number
    errorMessage: number
    createdAt: number
    _all: number
  }


  export type AdminActionMinAggregateInputType = {
    id?: true
    adminId?: true
    actionType?: true
    targetType?: true
    targetId?: true
    reason?: true
    ipAddress?: true
    userAgent?: true
    success?: true
    errorMessage?: true
    createdAt?: true
  }

  export type AdminActionMaxAggregateInputType = {
    id?: true
    adminId?: true
    actionType?: true
    targetType?: true
    targetId?: true
    reason?: true
    ipAddress?: true
    userAgent?: true
    success?: true
    errorMessage?: true
    createdAt?: true
  }

  export type AdminActionCountAggregateInputType = {
    id?: true
    adminId?: true
    actionType?: true
    targetType?: true
    targetId?: true
    reason?: true
    metadata?: true
    ipAddress?: true
    userAgent?: true
    success?: true
    errorMessage?: true
    createdAt?: true
    _all?: true
  }

  export type AdminActionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AdminAction to aggregate.
     */
    where?: AdminActionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AdminActions to fetch.
     */
    orderBy?: AdminActionOrderByWithRelationInput | AdminActionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AdminActionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AdminActions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AdminActions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AdminActions
    **/
    _count?: true | AdminActionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AdminActionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AdminActionMaxAggregateInputType
  }

  export type GetAdminActionAggregateType<T extends AdminActionAggregateArgs> = {
        [P in keyof T & keyof AggregateAdminAction]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAdminAction[P]>
      : GetScalarType<T[P], AggregateAdminAction[P]>
  }




  export type AdminActionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AdminActionWhereInput
    orderBy?: AdminActionOrderByWithAggregationInput | AdminActionOrderByWithAggregationInput[]
    by: AdminActionScalarFieldEnum[] | AdminActionScalarFieldEnum
    having?: AdminActionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AdminActionCountAggregateInputType | true
    _min?: AdminActionMinAggregateInputType
    _max?: AdminActionMaxAggregateInputType
  }

  export type AdminActionGroupByOutputType = {
    id: string
    adminId: string
    actionType: string
    targetType: string
    targetId: string
    reason: string | null
    metadata: JsonValue | null
    ipAddress: string | null
    userAgent: string | null
    success: boolean
    errorMessage: string | null
    createdAt: Date
    _count: AdminActionCountAggregateOutputType | null
    _min: AdminActionMinAggregateOutputType | null
    _max: AdminActionMaxAggregateOutputType | null
  }

  type GetAdminActionGroupByPayload<T extends AdminActionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AdminActionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AdminActionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AdminActionGroupByOutputType[P]>
            : GetScalarType<T[P], AdminActionGroupByOutputType[P]>
        }
      >
    >


  export type AdminActionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    adminId?: boolean
    actionType?: boolean
    targetType?: boolean
    targetId?: boolean
    reason?: boolean
    metadata?: boolean
    ipAddress?: boolean
    userAgent?: boolean
    success?: boolean
    errorMessage?: boolean
    createdAt?: boolean
    admin?: boolean | AdminDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["adminAction"]>

  export type AdminActionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    adminId?: boolean
    actionType?: boolean
    targetType?: boolean
    targetId?: boolean
    reason?: boolean
    metadata?: boolean
    ipAddress?: boolean
    userAgent?: boolean
    success?: boolean
    errorMessage?: boolean
    createdAt?: boolean
    admin?: boolean | AdminDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["adminAction"]>

  export type AdminActionSelectScalar = {
    id?: boolean
    adminId?: boolean
    actionType?: boolean
    targetType?: boolean
    targetId?: boolean
    reason?: boolean
    metadata?: boolean
    ipAddress?: boolean
    userAgent?: boolean
    success?: boolean
    errorMessage?: boolean
    createdAt?: boolean
  }

  export type AdminActionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    admin?: boolean | AdminDefaultArgs<ExtArgs>
  }
  export type AdminActionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    admin?: boolean | AdminDefaultArgs<ExtArgs>
  }

  export type $AdminActionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AdminAction"
    objects: {
      admin: Prisma.$AdminPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      adminId: string
      actionType: string
      targetType: string
      targetId: string
      reason: string | null
      metadata: Prisma.JsonValue | null
      ipAddress: string | null
      userAgent: string | null
      success: boolean
      errorMessage: string | null
      createdAt: Date
    }, ExtArgs["result"]["adminAction"]>
    composites: {}
  }

  type AdminActionGetPayload<S extends boolean | null | undefined | AdminActionDefaultArgs> = $Result.GetResult<Prisma.$AdminActionPayload, S>

  type AdminActionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<AdminActionFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: AdminActionCountAggregateInputType | true
    }

  export interface AdminActionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AdminAction'], meta: { name: 'AdminAction' } }
    /**
     * Find zero or one AdminAction that matches the filter.
     * @param {AdminActionFindUniqueArgs} args - Arguments to find a AdminAction
     * @example
     * // Get one AdminAction
     * const adminAction = await prisma.adminAction.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AdminActionFindUniqueArgs>(args: SelectSubset<T, AdminActionFindUniqueArgs<ExtArgs>>): Prisma__AdminActionClient<$Result.GetResult<Prisma.$AdminActionPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one AdminAction that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {AdminActionFindUniqueOrThrowArgs} args - Arguments to find a AdminAction
     * @example
     * // Get one AdminAction
     * const adminAction = await prisma.adminAction.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AdminActionFindUniqueOrThrowArgs>(args: SelectSubset<T, AdminActionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AdminActionClient<$Result.GetResult<Prisma.$AdminActionPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first AdminAction that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminActionFindFirstArgs} args - Arguments to find a AdminAction
     * @example
     * // Get one AdminAction
     * const adminAction = await prisma.adminAction.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AdminActionFindFirstArgs>(args?: SelectSubset<T, AdminActionFindFirstArgs<ExtArgs>>): Prisma__AdminActionClient<$Result.GetResult<Prisma.$AdminActionPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first AdminAction that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminActionFindFirstOrThrowArgs} args - Arguments to find a AdminAction
     * @example
     * // Get one AdminAction
     * const adminAction = await prisma.adminAction.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AdminActionFindFirstOrThrowArgs>(args?: SelectSubset<T, AdminActionFindFirstOrThrowArgs<ExtArgs>>): Prisma__AdminActionClient<$Result.GetResult<Prisma.$AdminActionPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more AdminActions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminActionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AdminActions
     * const adminActions = await prisma.adminAction.findMany()
     * 
     * // Get first 10 AdminActions
     * const adminActions = await prisma.adminAction.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const adminActionWithIdOnly = await prisma.adminAction.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AdminActionFindManyArgs>(args?: SelectSubset<T, AdminActionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdminActionPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a AdminAction.
     * @param {AdminActionCreateArgs} args - Arguments to create a AdminAction.
     * @example
     * // Create one AdminAction
     * const AdminAction = await prisma.adminAction.create({
     *   data: {
     *     // ... data to create a AdminAction
     *   }
     * })
     * 
     */
    create<T extends AdminActionCreateArgs>(args: SelectSubset<T, AdminActionCreateArgs<ExtArgs>>): Prisma__AdminActionClient<$Result.GetResult<Prisma.$AdminActionPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many AdminActions.
     * @param {AdminActionCreateManyArgs} args - Arguments to create many AdminActions.
     * @example
     * // Create many AdminActions
     * const adminAction = await prisma.adminAction.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AdminActionCreateManyArgs>(args?: SelectSubset<T, AdminActionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AdminActions and returns the data saved in the database.
     * @param {AdminActionCreateManyAndReturnArgs} args - Arguments to create many AdminActions.
     * @example
     * // Create many AdminActions
     * const adminAction = await prisma.adminAction.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AdminActions and only return the `id`
     * const adminActionWithIdOnly = await prisma.adminAction.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AdminActionCreateManyAndReturnArgs>(args?: SelectSubset<T, AdminActionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdminActionPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a AdminAction.
     * @param {AdminActionDeleteArgs} args - Arguments to delete one AdminAction.
     * @example
     * // Delete one AdminAction
     * const AdminAction = await prisma.adminAction.delete({
     *   where: {
     *     // ... filter to delete one AdminAction
     *   }
     * })
     * 
     */
    delete<T extends AdminActionDeleteArgs>(args: SelectSubset<T, AdminActionDeleteArgs<ExtArgs>>): Prisma__AdminActionClient<$Result.GetResult<Prisma.$AdminActionPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one AdminAction.
     * @param {AdminActionUpdateArgs} args - Arguments to update one AdminAction.
     * @example
     * // Update one AdminAction
     * const adminAction = await prisma.adminAction.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AdminActionUpdateArgs>(args: SelectSubset<T, AdminActionUpdateArgs<ExtArgs>>): Prisma__AdminActionClient<$Result.GetResult<Prisma.$AdminActionPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more AdminActions.
     * @param {AdminActionDeleteManyArgs} args - Arguments to filter AdminActions to delete.
     * @example
     * // Delete a few AdminActions
     * const { count } = await prisma.adminAction.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AdminActionDeleteManyArgs>(args?: SelectSubset<T, AdminActionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AdminActions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminActionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AdminActions
     * const adminAction = await prisma.adminAction.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AdminActionUpdateManyArgs>(args: SelectSubset<T, AdminActionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one AdminAction.
     * @param {AdminActionUpsertArgs} args - Arguments to update or create a AdminAction.
     * @example
     * // Update or create a AdminAction
     * const adminAction = await prisma.adminAction.upsert({
     *   create: {
     *     // ... data to create a AdminAction
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AdminAction we want to update
     *   }
     * })
     */
    upsert<T extends AdminActionUpsertArgs>(args: SelectSubset<T, AdminActionUpsertArgs<ExtArgs>>): Prisma__AdminActionClient<$Result.GetResult<Prisma.$AdminActionPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of AdminActions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminActionCountArgs} args - Arguments to filter AdminActions to count.
     * @example
     * // Count the number of AdminActions
     * const count = await prisma.adminAction.count({
     *   where: {
     *     // ... the filter for the AdminActions we want to count
     *   }
     * })
    **/
    count<T extends AdminActionCountArgs>(
      args?: Subset<T, AdminActionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AdminActionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AdminAction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminActionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AdminActionAggregateArgs>(args: Subset<T, AdminActionAggregateArgs>): Prisma.PrismaPromise<GetAdminActionAggregateType<T>>

    /**
     * Group by AdminAction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminActionGroupByArgs} args - Group by arguments.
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
      T extends AdminActionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AdminActionGroupByArgs['orderBy'] }
        : { orderBy?: AdminActionGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, AdminActionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAdminActionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AdminAction model
   */
  readonly fields: AdminActionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AdminAction.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AdminActionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    admin<T extends AdminDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AdminDefaultArgs<ExtArgs>>): Prisma__AdminClient<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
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
   * Fields of the AdminAction model
   */ 
  interface AdminActionFieldRefs {
    readonly id: FieldRef<"AdminAction", 'String'>
    readonly adminId: FieldRef<"AdminAction", 'String'>
    readonly actionType: FieldRef<"AdminAction", 'String'>
    readonly targetType: FieldRef<"AdminAction", 'String'>
    readonly targetId: FieldRef<"AdminAction", 'String'>
    readonly reason: FieldRef<"AdminAction", 'String'>
    readonly metadata: FieldRef<"AdminAction", 'Json'>
    readonly ipAddress: FieldRef<"AdminAction", 'String'>
    readonly userAgent: FieldRef<"AdminAction", 'String'>
    readonly success: FieldRef<"AdminAction", 'Boolean'>
    readonly errorMessage: FieldRef<"AdminAction", 'String'>
    readonly createdAt: FieldRef<"AdminAction", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AdminAction findUnique
   */
  export type AdminActionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminAction
     */
    select?: AdminActionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminActionInclude<ExtArgs> | null
    /**
     * Filter, which AdminAction to fetch.
     */
    where: AdminActionWhereUniqueInput
  }

  /**
   * AdminAction findUniqueOrThrow
   */
  export type AdminActionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminAction
     */
    select?: AdminActionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminActionInclude<ExtArgs> | null
    /**
     * Filter, which AdminAction to fetch.
     */
    where: AdminActionWhereUniqueInput
  }

  /**
   * AdminAction findFirst
   */
  export type AdminActionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminAction
     */
    select?: AdminActionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminActionInclude<ExtArgs> | null
    /**
     * Filter, which AdminAction to fetch.
     */
    where?: AdminActionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AdminActions to fetch.
     */
    orderBy?: AdminActionOrderByWithRelationInput | AdminActionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AdminActions.
     */
    cursor?: AdminActionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AdminActions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AdminActions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AdminActions.
     */
    distinct?: AdminActionScalarFieldEnum | AdminActionScalarFieldEnum[]
  }

  /**
   * AdminAction findFirstOrThrow
   */
  export type AdminActionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminAction
     */
    select?: AdminActionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminActionInclude<ExtArgs> | null
    /**
     * Filter, which AdminAction to fetch.
     */
    where?: AdminActionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AdminActions to fetch.
     */
    orderBy?: AdminActionOrderByWithRelationInput | AdminActionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AdminActions.
     */
    cursor?: AdminActionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AdminActions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AdminActions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AdminActions.
     */
    distinct?: AdminActionScalarFieldEnum | AdminActionScalarFieldEnum[]
  }

  /**
   * AdminAction findMany
   */
  export type AdminActionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminAction
     */
    select?: AdminActionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminActionInclude<ExtArgs> | null
    /**
     * Filter, which AdminActions to fetch.
     */
    where?: AdminActionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AdminActions to fetch.
     */
    orderBy?: AdminActionOrderByWithRelationInput | AdminActionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AdminActions.
     */
    cursor?: AdminActionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AdminActions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AdminActions.
     */
    skip?: number
    distinct?: AdminActionScalarFieldEnum | AdminActionScalarFieldEnum[]
  }

  /**
   * AdminAction create
   */
  export type AdminActionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminAction
     */
    select?: AdminActionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminActionInclude<ExtArgs> | null
    /**
     * The data needed to create a AdminAction.
     */
    data: XOR<AdminActionCreateInput, AdminActionUncheckedCreateInput>
  }

  /**
   * AdminAction createMany
   */
  export type AdminActionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AdminActions.
     */
    data: AdminActionCreateManyInput | AdminActionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AdminAction createManyAndReturn
   */
  export type AdminActionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminAction
     */
    select?: AdminActionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many AdminActions.
     */
    data: AdminActionCreateManyInput | AdminActionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminActionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * AdminAction update
   */
  export type AdminActionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminAction
     */
    select?: AdminActionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminActionInclude<ExtArgs> | null
    /**
     * The data needed to update a AdminAction.
     */
    data: XOR<AdminActionUpdateInput, AdminActionUncheckedUpdateInput>
    /**
     * Choose, which AdminAction to update.
     */
    where: AdminActionWhereUniqueInput
  }

  /**
   * AdminAction updateMany
   */
  export type AdminActionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AdminActions.
     */
    data: XOR<AdminActionUpdateManyMutationInput, AdminActionUncheckedUpdateManyInput>
    /**
     * Filter which AdminActions to update
     */
    where?: AdminActionWhereInput
  }

  /**
   * AdminAction upsert
   */
  export type AdminActionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminAction
     */
    select?: AdminActionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminActionInclude<ExtArgs> | null
    /**
     * The filter to search for the AdminAction to update in case it exists.
     */
    where: AdminActionWhereUniqueInput
    /**
     * In case the AdminAction found by the `where` argument doesn't exist, create a new AdminAction with this data.
     */
    create: XOR<AdminActionCreateInput, AdminActionUncheckedCreateInput>
    /**
     * In case the AdminAction was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AdminActionUpdateInput, AdminActionUncheckedUpdateInput>
  }

  /**
   * AdminAction delete
   */
  export type AdminActionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminAction
     */
    select?: AdminActionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminActionInclude<ExtArgs> | null
    /**
     * Filter which AdminAction to delete.
     */
    where: AdminActionWhereUniqueInput
  }

  /**
   * AdminAction deleteMany
   */
  export type AdminActionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AdminActions to delete
     */
    where?: AdminActionWhereInput
  }

  /**
   * AdminAction without action
   */
  export type AdminActionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminAction
     */
    select?: AdminActionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminActionInclude<ExtArgs> | null
  }


  /**
   * Model SystemConfig
   */

  export type AggregateSystemConfig = {
    _count: SystemConfigCountAggregateOutputType | null
    _avg: SystemConfigAvgAggregateOutputType | null
    _sum: SystemConfigSumAggregateOutputType | null
    _min: SystemConfigMinAggregateOutputType | null
    _max: SystemConfigMaxAggregateOutputType | null
  }

  export type SystemConfigAvgAggregateOutputType = {
    valueAmountCents: number | null
    valueInt: number | null
    version: number | null
  }

  export type SystemConfigSumAggregateOutputType = {
    valueAmountCents: bigint | null
    valueInt: number | null
    version: number | null
  }

  export type SystemConfigMinAggregateOutputType = {
    id: string | null
    key: string | null
    country: string | null
    description: string | null
    valueType: string | null
    valueAmountCents: bigint | null
    valueInt: number | null
    valueBoolean: boolean | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
    version: number | null
  }

  export type SystemConfigMaxAggregateOutputType = {
    id: string | null
    key: string | null
    country: string | null
    description: string | null
    valueType: string | null
    valueAmountCents: bigint | null
    valueInt: number | null
    valueBoolean: boolean | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
    version: number | null
  }

  export type SystemConfigCountAggregateOutputType = {
    id: number
    key: number
    country: number
    description: number
    valueType: number
    valueAmountCents: number
    valueInt: number
    valueBoolean: number
    valueJson: number
    isActive: number
    createdAt: number
    updatedAt: number
    version: number
    _all: number
  }


  export type SystemConfigAvgAggregateInputType = {
    valueAmountCents?: true
    valueInt?: true
    version?: true
  }

  export type SystemConfigSumAggregateInputType = {
    valueAmountCents?: true
    valueInt?: true
    version?: true
  }

  export type SystemConfigMinAggregateInputType = {
    id?: true
    key?: true
    country?: true
    description?: true
    valueType?: true
    valueAmountCents?: true
    valueInt?: true
    valueBoolean?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    version?: true
  }

  export type SystemConfigMaxAggregateInputType = {
    id?: true
    key?: true
    country?: true
    description?: true
    valueType?: true
    valueAmountCents?: true
    valueInt?: true
    valueBoolean?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    version?: true
  }

  export type SystemConfigCountAggregateInputType = {
    id?: true
    key?: true
    country?: true
    description?: true
    valueType?: true
    valueAmountCents?: true
    valueInt?: true
    valueBoolean?: true
    valueJson?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    version?: true
    _all?: true
  }

  export type SystemConfigAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SystemConfig to aggregate.
     */
    where?: SystemConfigWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SystemConfigs to fetch.
     */
    orderBy?: SystemConfigOrderByWithRelationInput | SystemConfigOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SystemConfigWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SystemConfigs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SystemConfigs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SystemConfigs
    **/
    _count?: true | SystemConfigCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SystemConfigAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SystemConfigSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SystemConfigMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SystemConfigMaxAggregateInputType
  }

  export type GetSystemConfigAggregateType<T extends SystemConfigAggregateArgs> = {
        [P in keyof T & keyof AggregateSystemConfig]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSystemConfig[P]>
      : GetScalarType<T[P], AggregateSystemConfig[P]>
  }




  export type SystemConfigGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SystemConfigWhereInput
    orderBy?: SystemConfigOrderByWithAggregationInput | SystemConfigOrderByWithAggregationInput[]
    by: SystemConfigScalarFieldEnum[] | SystemConfigScalarFieldEnum
    having?: SystemConfigScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SystemConfigCountAggregateInputType | true
    _avg?: SystemConfigAvgAggregateInputType
    _sum?: SystemConfigSumAggregateInputType
    _min?: SystemConfigMinAggregateInputType
    _max?: SystemConfigMaxAggregateInputType
  }

  export type SystemConfigGroupByOutputType = {
    id: string
    key: string
    country: string | null
    description: string | null
    valueType: string
    valueAmountCents: bigint | null
    valueInt: number | null
    valueBoolean: boolean | null
    valueJson: JsonValue | null
    isActive: boolean
    createdAt: Date
    updatedAt: Date
    version: number
    _count: SystemConfigCountAggregateOutputType | null
    _avg: SystemConfigAvgAggregateOutputType | null
    _sum: SystemConfigSumAggregateOutputType | null
    _min: SystemConfigMinAggregateOutputType | null
    _max: SystemConfigMaxAggregateOutputType | null
  }

  type GetSystemConfigGroupByPayload<T extends SystemConfigGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SystemConfigGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SystemConfigGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SystemConfigGroupByOutputType[P]>
            : GetScalarType<T[P], SystemConfigGroupByOutputType[P]>
        }
      >
    >


  export type SystemConfigSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    key?: boolean
    country?: boolean
    description?: boolean
    valueType?: boolean
    valueAmountCents?: boolean
    valueInt?: boolean
    valueBoolean?: boolean
    valueJson?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    version?: boolean
  }, ExtArgs["result"]["systemConfig"]>

  export type SystemConfigSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    key?: boolean
    country?: boolean
    description?: boolean
    valueType?: boolean
    valueAmountCents?: boolean
    valueInt?: boolean
    valueBoolean?: boolean
    valueJson?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    version?: boolean
  }, ExtArgs["result"]["systemConfig"]>

  export type SystemConfigSelectScalar = {
    id?: boolean
    key?: boolean
    country?: boolean
    description?: boolean
    valueType?: boolean
    valueAmountCents?: boolean
    valueInt?: boolean
    valueBoolean?: boolean
    valueJson?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    version?: boolean
  }


  export type $SystemConfigPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SystemConfig"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      key: string
      country: string | null
      description: string | null
      valueType: string
      valueAmountCents: bigint | null
      valueInt: number | null
      valueBoolean: boolean | null
      valueJson: Prisma.JsonValue | null
      isActive: boolean
      createdAt: Date
      updatedAt: Date
      version: number
    }, ExtArgs["result"]["systemConfig"]>
    composites: {}
  }

  type SystemConfigGetPayload<S extends boolean | null | undefined | SystemConfigDefaultArgs> = $Result.GetResult<Prisma.$SystemConfigPayload, S>

  type SystemConfigCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<SystemConfigFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: SystemConfigCountAggregateInputType | true
    }

  export interface SystemConfigDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SystemConfig'], meta: { name: 'SystemConfig' } }
    /**
     * Find zero or one SystemConfig that matches the filter.
     * @param {SystemConfigFindUniqueArgs} args - Arguments to find a SystemConfig
     * @example
     * // Get one SystemConfig
     * const systemConfig = await prisma.systemConfig.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SystemConfigFindUniqueArgs>(args: SelectSubset<T, SystemConfigFindUniqueArgs<ExtArgs>>): Prisma__SystemConfigClient<$Result.GetResult<Prisma.$SystemConfigPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one SystemConfig that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {SystemConfigFindUniqueOrThrowArgs} args - Arguments to find a SystemConfig
     * @example
     * // Get one SystemConfig
     * const systemConfig = await prisma.systemConfig.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SystemConfigFindUniqueOrThrowArgs>(args: SelectSubset<T, SystemConfigFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SystemConfigClient<$Result.GetResult<Prisma.$SystemConfigPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first SystemConfig that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemConfigFindFirstArgs} args - Arguments to find a SystemConfig
     * @example
     * // Get one SystemConfig
     * const systemConfig = await prisma.systemConfig.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SystemConfigFindFirstArgs>(args?: SelectSubset<T, SystemConfigFindFirstArgs<ExtArgs>>): Prisma__SystemConfigClient<$Result.GetResult<Prisma.$SystemConfigPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first SystemConfig that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemConfigFindFirstOrThrowArgs} args - Arguments to find a SystemConfig
     * @example
     * // Get one SystemConfig
     * const systemConfig = await prisma.systemConfig.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SystemConfigFindFirstOrThrowArgs>(args?: SelectSubset<T, SystemConfigFindFirstOrThrowArgs<ExtArgs>>): Prisma__SystemConfigClient<$Result.GetResult<Prisma.$SystemConfigPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more SystemConfigs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemConfigFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SystemConfigs
     * const systemConfigs = await prisma.systemConfig.findMany()
     * 
     * // Get first 10 SystemConfigs
     * const systemConfigs = await prisma.systemConfig.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const systemConfigWithIdOnly = await prisma.systemConfig.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SystemConfigFindManyArgs>(args?: SelectSubset<T, SystemConfigFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SystemConfigPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a SystemConfig.
     * @param {SystemConfigCreateArgs} args - Arguments to create a SystemConfig.
     * @example
     * // Create one SystemConfig
     * const SystemConfig = await prisma.systemConfig.create({
     *   data: {
     *     // ... data to create a SystemConfig
     *   }
     * })
     * 
     */
    create<T extends SystemConfigCreateArgs>(args: SelectSubset<T, SystemConfigCreateArgs<ExtArgs>>): Prisma__SystemConfigClient<$Result.GetResult<Prisma.$SystemConfigPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many SystemConfigs.
     * @param {SystemConfigCreateManyArgs} args - Arguments to create many SystemConfigs.
     * @example
     * // Create many SystemConfigs
     * const systemConfig = await prisma.systemConfig.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SystemConfigCreateManyArgs>(args?: SelectSubset<T, SystemConfigCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SystemConfigs and returns the data saved in the database.
     * @param {SystemConfigCreateManyAndReturnArgs} args - Arguments to create many SystemConfigs.
     * @example
     * // Create many SystemConfigs
     * const systemConfig = await prisma.systemConfig.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SystemConfigs and only return the `id`
     * const systemConfigWithIdOnly = await prisma.systemConfig.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SystemConfigCreateManyAndReturnArgs>(args?: SelectSubset<T, SystemConfigCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SystemConfigPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a SystemConfig.
     * @param {SystemConfigDeleteArgs} args - Arguments to delete one SystemConfig.
     * @example
     * // Delete one SystemConfig
     * const SystemConfig = await prisma.systemConfig.delete({
     *   where: {
     *     // ... filter to delete one SystemConfig
     *   }
     * })
     * 
     */
    delete<T extends SystemConfigDeleteArgs>(args: SelectSubset<T, SystemConfigDeleteArgs<ExtArgs>>): Prisma__SystemConfigClient<$Result.GetResult<Prisma.$SystemConfigPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one SystemConfig.
     * @param {SystemConfigUpdateArgs} args - Arguments to update one SystemConfig.
     * @example
     * // Update one SystemConfig
     * const systemConfig = await prisma.systemConfig.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SystemConfigUpdateArgs>(args: SelectSubset<T, SystemConfigUpdateArgs<ExtArgs>>): Prisma__SystemConfigClient<$Result.GetResult<Prisma.$SystemConfigPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more SystemConfigs.
     * @param {SystemConfigDeleteManyArgs} args - Arguments to filter SystemConfigs to delete.
     * @example
     * // Delete a few SystemConfigs
     * const { count } = await prisma.systemConfig.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SystemConfigDeleteManyArgs>(args?: SelectSubset<T, SystemConfigDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SystemConfigs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemConfigUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SystemConfigs
     * const systemConfig = await prisma.systemConfig.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SystemConfigUpdateManyArgs>(args: SelectSubset<T, SystemConfigUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one SystemConfig.
     * @param {SystemConfigUpsertArgs} args - Arguments to update or create a SystemConfig.
     * @example
     * // Update or create a SystemConfig
     * const systemConfig = await prisma.systemConfig.upsert({
     *   create: {
     *     // ... data to create a SystemConfig
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SystemConfig we want to update
     *   }
     * })
     */
    upsert<T extends SystemConfigUpsertArgs>(args: SelectSubset<T, SystemConfigUpsertArgs<ExtArgs>>): Prisma__SystemConfigClient<$Result.GetResult<Prisma.$SystemConfigPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of SystemConfigs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemConfigCountArgs} args - Arguments to filter SystemConfigs to count.
     * @example
     * // Count the number of SystemConfigs
     * const count = await prisma.systemConfig.count({
     *   where: {
     *     // ... the filter for the SystemConfigs we want to count
     *   }
     * })
    **/
    count<T extends SystemConfigCountArgs>(
      args?: Subset<T, SystemConfigCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SystemConfigCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SystemConfig.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemConfigAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends SystemConfigAggregateArgs>(args: Subset<T, SystemConfigAggregateArgs>): Prisma.PrismaPromise<GetSystemConfigAggregateType<T>>

    /**
     * Group by SystemConfig.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemConfigGroupByArgs} args - Group by arguments.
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
      T extends SystemConfigGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SystemConfigGroupByArgs['orderBy'] }
        : { orderBy?: SystemConfigGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, SystemConfigGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSystemConfigGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SystemConfig model
   */
  readonly fields: SystemConfigFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SystemConfig.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SystemConfigClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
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
   * Fields of the SystemConfig model
   */ 
  interface SystemConfigFieldRefs {
    readonly id: FieldRef<"SystemConfig", 'String'>
    readonly key: FieldRef<"SystemConfig", 'String'>
    readonly country: FieldRef<"SystemConfig", 'String'>
    readonly description: FieldRef<"SystemConfig", 'String'>
    readonly valueType: FieldRef<"SystemConfig", 'String'>
    readonly valueAmountCents: FieldRef<"SystemConfig", 'BigInt'>
    readonly valueInt: FieldRef<"SystemConfig", 'Int'>
    readonly valueBoolean: FieldRef<"SystemConfig", 'Boolean'>
    readonly valueJson: FieldRef<"SystemConfig", 'Json'>
    readonly isActive: FieldRef<"SystemConfig", 'Boolean'>
    readonly createdAt: FieldRef<"SystemConfig", 'DateTime'>
    readonly updatedAt: FieldRef<"SystemConfig", 'DateTime'>
    readonly version: FieldRef<"SystemConfig", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * SystemConfig findUnique
   */
  export type SystemConfigFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemConfig
     */
    select?: SystemConfigSelect<ExtArgs> | null
    /**
     * Filter, which SystemConfig to fetch.
     */
    where: SystemConfigWhereUniqueInput
  }

  /**
   * SystemConfig findUniqueOrThrow
   */
  export type SystemConfigFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemConfig
     */
    select?: SystemConfigSelect<ExtArgs> | null
    /**
     * Filter, which SystemConfig to fetch.
     */
    where: SystemConfigWhereUniqueInput
  }

  /**
   * SystemConfig findFirst
   */
  export type SystemConfigFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemConfig
     */
    select?: SystemConfigSelect<ExtArgs> | null
    /**
     * Filter, which SystemConfig to fetch.
     */
    where?: SystemConfigWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SystemConfigs to fetch.
     */
    orderBy?: SystemConfigOrderByWithRelationInput | SystemConfigOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SystemConfigs.
     */
    cursor?: SystemConfigWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SystemConfigs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SystemConfigs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SystemConfigs.
     */
    distinct?: SystemConfigScalarFieldEnum | SystemConfigScalarFieldEnum[]
  }

  /**
   * SystemConfig findFirstOrThrow
   */
  export type SystemConfigFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemConfig
     */
    select?: SystemConfigSelect<ExtArgs> | null
    /**
     * Filter, which SystemConfig to fetch.
     */
    where?: SystemConfigWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SystemConfigs to fetch.
     */
    orderBy?: SystemConfigOrderByWithRelationInput | SystemConfigOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SystemConfigs.
     */
    cursor?: SystemConfigWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SystemConfigs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SystemConfigs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SystemConfigs.
     */
    distinct?: SystemConfigScalarFieldEnum | SystemConfigScalarFieldEnum[]
  }

  /**
   * SystemConfig findMany
   */
  export type SystemConfigFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemConfig
     */
    select?: SystemConfigSelect<ExtArgs> | null
    /**
     * Filter, which SystemConfigs to fetch.
     */
    where?: SystemConfigWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SystemConfigs to fetch.
     */
    orderBy?: SystemConfigOrderByWithRelationInput | SystemConfigOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SystemConfigs.
     */
    cursor?: SystemConfigWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SystemConfigs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SystemConfigs.
     */
    skip?: number
    distinct?: SystemConfigScalarFieldEnum | SystemConfigScalarFieldEnum[]
  }

  /**
   * SystemConfig create
   */
  export type SystemConfigCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemConfig
     */
    select?: SystemConfigSelect<ExtArgs> | null
    /**
     * The data needed to create a SystemConfig.
     */
    data: XOR<SystemConfigCreateInput, SystemConfigUncheckedCreateInput>
  }

  /**
   * SystemConfig createMany
   */
  export type SystemConfigCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SystemConfigs.
     */
    data: SystemConfigCreateManyInput | SystemConfigCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SystemConfig createManyAndReturn
   */
  export type SystemConfigCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemConfig
     */
    select?: SystemConfigSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many SystemConfigs.
     */
    data: SystemConfigCreateManyInput | SystemConfigCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SystemConfig update
   */
  export type SystemConfigUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemConfig
     */
    select?: SystemConfigSelect<ExtArgs> | null
    /**
     * The data needed to update a SystemConfig.
     */
    data: XOR<SystemConfigUpdateInput, SystemConfigUncheckedUpdateInput>
    /**
     * Choose, which SystemConfig to update.
     */
    where: SystemConfigWhereUniqueInput
  }

  /**
   * SystemConfig updateMany
   */
  export type SystemConfigUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SystemConfigs.
     */
    data: XOR<SystemConfigUpdateManyMutationInput, SystemConfigUncheckedUpdateManyInput>
    /**
     * Filter which SystemConfigs to update
     */
    where?: SystemConfigWhereInput
  }

  /**
   * SystemConfig upsert
   */
  export type SystemConfigUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemConfig
     */
    select?: SystemConfigSelect<ExtArgs> | null
    /**
     * The filter to search for the SystemConfig to update in case it exists.
     */
    where: SystemConfigWhereUniqueInput
    /**
     * In case the SystemConfig found by the `where` argument doesn't exist, create a new SystemConfig with this data.
     */
    create: XOR<SystemConfigCreateInput, SystemConfigUncheckedCreateInput>
    /**
     * In case the SystemConfig was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SystemConfigUpdateInput, SystemConfigUncheckedUpdateInput>
  }

  /**
   * SystemConfig delete
   */
  export type SystemConfigDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemConfig
     */
    select?: SystemConfigSelect<ExtArgs> | null
    /**
     * Filter which SystemConfig to delete.
     */
    where: SystemConfigWhereUniqueInput
  }

  /**
   * SystemConfig deleteMany
   */
  export type SystemConfigDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SystemConfigs to delete
     */
    where?: SystemConfigWhereInput
  }

  /**
   * SystemConfig without action
   */
  export type SystemConfigDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemConfig
     */
    select?: SystemConfigSelect<ExtArgs> | null
  }


  /**
   * Model LegalDocument
   */

  export type AggregateLegalDocument = {
    _count: LegalDocumentCountAggregateOutputType | null
    _min: LegalDocumentMinAggregateOutputType | null
    _max: LegalDocumentMaxAggregateOutputType | null
  }

  export type LegalDocumentMinAggregateOutputType = {
    id: string | null
    title: string | null
    type: string | null
    content: string | null
    version: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type LegalDocumentMaxAggregateOutputType = {
    id: string | null
    title: string | null
    type: string | null
    content: string | null
    version: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type LegalDocumentCountAggregateOutputType = {
    id: number
    title: number
    type: number
    content: number
    version: number
    isActive: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type LegalDocumentMinAggregateInputType = {
    id?: true
    title?: true
    type?: true
    content?: true
    version?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type LegalDocumentMaxAggregateInputType = {
    id?: true
    title?: true
    type?: true
    content?: true
    version?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type LegalDocumentCountAggregateInputType = {
    id?: true
    title?: true
    type?: true
    content?: true
    version?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type LegalDocumentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LegalDocument to aggregate.
     */
    where?: LegalDocumentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LegalDocuments to fetch.
     */
    orderBy?: LegalDocumentOrderByWithRelationInput | LegalDocumentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: LegalDocumentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LegalDocuments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LegalDocuments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned LegalDocuments
    **/
    _count?: true | LegalDocumentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: LegalDocumentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: LegalDocumentMaxAggregateInputType
  }

  export type GetLegalDocumentAggregateType<T extends LegalDocumentAggregateArgs> = {
        [P in keyof T & keyof AggregateLegalDocument]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLegalDocument[P]>
      : GetScalarType<T[P], AggregateLegalDocument[P]>
  }




  export type LegalDocumentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LegalDocumentWhereInput
    orderBy?: LegalDocumentOrderByWithAggregationInput | LegalDocumentOrderByWithAggregationInput[]
    by: LegalDocumentScalarFieldEnum[] | LegalDocumentScalarFieldEnum
    having?: LegalDocumentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: LegalDocumentCountAggregateInputType | true
    _min?: LegalDocumentMinAggregateInputType
    _max?: LegalDocumentMaxAggregateInputType
  }

  export type LegalDocumentGroupByOutputType = {
    id: string
    title: string
    type: string
    content: string
    version: string
    isActive: boolean
    createdAt: Date
    updatedAt: Date
    _count: LegalDocumentCountAggregateOutputType | null
    _min: LegalDocumentMinAggregateOutputType | null
    _max: LegalDocumentMaxAggregateOutputType | null
  }

  type GetLegalDocumentGroupByPayload<T extends LegalDocumentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<LegalDocumentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof LegalDocumentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], LegalDocumentGroupByOutputType[P]>
            : GetScalarType<T[P], LegalDocumentGroupByOutputType[P]>
        }
      >
    >


  export type LegalDocumentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    type?: boolean
    content?: boolean
    version?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["legalDocument"]>

  export type LegalDocumentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    type?: boolean
    content?: boolean
    version?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["legalDocument"]>

  export type LegalDocumentSelectScalar = {
    id?: boolean
    title?: boolean
    type?: boolean
    content?: boolean
    version?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }


  export type $LegalDocumentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "LegalDocument"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      title: string
      type: string
      content: string
      version: string
      isActive: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["legalDocument"]>
    composites: {}
  }

  type LegalDocumentGetPayload<S extends boolean | null | undefined | LegalDocumentDefaultArgs> = $Result.GetResult<Prisma.$LegalDocumentPayload, S>

  type LegalDocumentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<LegalDocumentFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: LegalDocumentCountAggregateInputType | true
    }

  export interface LegalDocumentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['LegalDocument'], meta: { name: 'LegalDocument' } }
    /**
     * Find zero or one LegalDocument that matches the filter.
     * @param {LegalDocumentFindUniqueArgs} args - Arguments to find a LegalDocument
     * @example
     * // Get one LegalDocument
     * const legalDocument = await prisma.legalDocument.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends LegalDocumentFindUniqueArgs>(args: SelectSubset<T, LegalDocumentFindUniqueArgs<ExtArgs>>): Prisma__LegalDocumentClient<$Result.GetResult<Prisma.$LegalDocumentPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one LegalDocument that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {LegalDocumentFindUniqueOrThrowArgs} args - Arguments to find a LegalDocument
     * @example
     * // Get one LegalDocument
     * const legalDocument = await prisma.legalDocument.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends LegalDocumentFindUniqueOrThrowArgs>(args: SelectSubset<T, LegalDocumentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__LegalDocumentClient<$Result.GetResult<Prisma.$LegalDocumentPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first LegalDocument that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LegalDocumentFindFirstArgs} args - Arguments to find a LegalDocument
     * @example
     * // Get one LegalDocument
     * const legalDocument = await prisma.legalDocument.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends LegalDocumentFindFirstArgs>(args?: SelectSubset<T, LegalDocumentFindFirstArgs<ExtArgs>>): Prisma__LegalDocumentClient<$Result.GetResult<Prisma.$LegalDocumentPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first LegalDocument that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LegalDocumentFindFirstOrThrowArgs} args - Arguments to find a LegalDocument
     * @example
     * // Get one LegalDocument
     * const legalDocument = await prisma.legalDocument.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends LegalDocumentFindFirstOrThrowArgs>(args?: SelectSubset<T, LegalDocumentFindFirstOrThrowArgs<ExtArgs>>): Prisma__LegalDocumentClient<$Result.GetResult<Prisma.$LegalDocumentPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more LegalDocuments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LegalDocumentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all LegalDocuments
     * const legalDocuments = await prisma.legalDocument.findMany()
     * 
     * // Get first 10 LegalDocuments
     * const legalDocuments = await prisma.legalDocument.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const legalDocumentWithIdOnly = await prisma.legalDocument.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends LegalDocumentFindManyArgs>(args?: SelectSubset<T, LegalDocumentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LegalDocumentPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a LegalDocument.
     * @param {LegalDocumentCreateArgs} args - Arguments to create a LegalDocument.
     * @example
     * // Create one LegalDocument
     * const LegalDocument = await prisma.legalDocument.create({
     *   data: {
     *     // ... data to create a LegalDocument
     *   }
     * })
     * 
     */
    create<T extends LegalDocumentCreateArgs>(args: SelectSubset<T, LegalDocumentCreateArgs<ExtArgs>>): Prisma__LegalDocumentClient<$Result.GetResult<Prisma.$LegalDocumentPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many LegalDocuments.
     * @param {LegalDocumentCreateManyArgs} args - Arguments to create many LegalDocuments.
     * @example
     * // Create many LegalDocuments
     * const legalDocument = await prisma.legalDocument.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends LegalDocumentCreateManyArgs>(args?: SelectSubset<T, LegalDocumentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many LegalDocuments and returns the data saved in the database.
     * @param {LegalDocumentCreateManyAndReturnArgs} args - Arguments to create many LegalDocuments.
     * @example
     * // Create many LegalDocuments
     * const legalDocument = await prisma.legalDocument.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many LegalDocuments and only return the `id`
     * const legalDocumentWithIdOnly = await prisma.legalDocument.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends LegalDocumentCreateManyAndReturnArgs>(args?: SelectSubset<T, LegalDocumentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LegalDocumentPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a LegalDocument.
     * @param {LegalDocumentDeleteArgs} args - Arguments to delete one LegalDocument.
     * @example
     * // Delete one LegalDocument
     * const LegalDocument = await prisma.legalDocument.delete({
     *   where: {
     *     // ... filter to delete one LegalDocument
     *   }
     * })
     * 
     */
    delete<T extends LegalDocumentDeleteArgs>(args: SelectSubset<T, LegalDocumentDeleteArgs<ExtArgs>>): Prisma__LegalDocumentClient<$Result.GetResult<Prisma.$LegalDocumentPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one LegalDocument.
     * @param {LegalDocumentUpdateArgs} args - Arguments to update one LegalDocument.
     * @example
     * // Update one LegalDocument
     * const legalDocument = await prisma.legalDocument.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends LegalDocumentUpdateArgs>(args: SelectSubset<T, LegalDocumentUpdateArgs<ExtArgs>>): Prisma__LegalDocumentClient<$Result.GetResult<Prisma.$LegalDocumentPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more LegalDocuments.
     * @param {LegalDocumentDeleteManyArgs} args - Arguments to filter LegalDocuments to delete.
     * @example
     * // Delete a few LegalDocuments
     * const { count } = await prisma.legalDocument.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends LegalDocumentDeleteManyArgs>(args?: SelectSubset<T, LegalDocumentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LegalDocuments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LegalDocumentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many LegalDocuments
     * const legalDocument = await prisma.legalDocument.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends LegalDocumentUpdateManyArgs>(args: SelectSubset<T, LegalDocumentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one LegalDocument.
     * @param {LegalDocumentUpsertArgs} args - Arguments to update or create a LegalDocument.
     * @example
     * // Update or create a LegalDocument
     * const legalDocument = await prisma.legalDocument.upsert({
     *   create: {
     *     // ... data to create a LegalDocument
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the LegalDocument we want to update
     *   }
     * })
     */
    upsert<T extends LegalDocumentUpsertArgs>(args: SelectSubset<T, LegalDocumentUpsertArgs<ExtArgs>>): Prisma__LegalDocumentClient<$Result.GetResult<Prisma.$LegalDocumentPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of LegalDocuments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LegalDocumentCountArgs} args - Arguments to filter LegalDocuments to count.
     * @example
     * // Count the number of LegalDocuments
     * const count = await prisma.legalDocument.count({
     *   where: {
     *     // ... the filter for the LegalDocuments we want to count
     *   }
     * })
    **/
    count<T extends LegalDocumentCountArgs>(
      args?: Subset<T, LegalDocumentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], LegalDocumentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a LegalDocument.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LegalDocumentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends LegalDocumentAggregateArgs>(args: Subset<T, LegalDocumentAggregateArgs>): Prisma.PrismaPromise<GetLegalDocumentAggregateType<T>>

    /**
     * Group by LegalDocument.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LegalDocumentGroupByArgs} args - Group by arguments.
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
      T extends LegalDocumentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: LegalDocumentGroupByArgs['orderBy'] }
        : { orderBy?: LegalDocumentGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, LegalDocumentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLegalDocumentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the LegalDocument model
   */
  readonly fields: LegalDocumentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for LegalDocument.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__LegalDocumentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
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
   * Fields of the LegalDocument model
   */ 
  interface LegalDocumentFieldRefs {
    readonly id: FieldRef<"LegalDocument", 'String'>
    readonly title: FieldRef<"LegalDocument", 'String'>
    readonly type: FieldRef<"LegalDocument", 'String'>
    readonly content: FieldRef<"LegalDocument", 'String'>
    readonly version: FieldRef<"LegalDocument", 'String'>
    readonly isActive: FieldRef<"LegalDocument", 'Boolean'>
    readonly createdAt: FieldRef<"LegalDocument", 'DateTime'>
    readonly updatedAt: FieldRef<"LegalDocument", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * LegalDocument findUnique
   */
  export type LegalDocumentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LegalDocument
     */
    select?: LegalDocumentSelect<ExtArgs> | null
    /**
     * Filter, which LegalDocument to fetch.
     */
    where: LegalDocumentWhereUniqueInput
  }

  /**
   * LegalDocument findUniqueOrThrow
   */
  export type LegalDocumentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LegalDocument
     */
    select?: LegalDocumentSelect<ExtArgs> | null
    /**
     * Filter, which LegalDocument to fetch.
     */
    where: LegalDocumentWhereUniqueInput
  }

  /**
   * LegalDocument findFirst
   */
  export type LegalDocumentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LegalDocument
     */
    select?: LegalDocumentSelect<ExtArgs> | null
    /**
     * Filter, which LegalDocument to fetch.
     */
    where?: LegalDocumentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LegalDocuments to fetch.
     */
    orderBy?: LegalDocumentOrderByWithRelationInput | LegalDocumentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LegalDocuments.
     */
    cursor?: LegalDocumentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LegalDocuments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LegalDocuments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LegalDocuments.
     */
    distinct?: LegalDocumentScalarFieldEnum | LegalDocumentScalarFieldEnum[]
  }

  /**
   * LegalDocument findFirstOrThrow
   */
  export type LegalDocumentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LegalDocument
     */
    select?: LegalDocumentSelect<ExtArgs> | null
    /**
     * Filter, which LegalDocument to fetch.
     */
    where?: LegalDocumentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LegalDocuments to fetch.
     */
    orderBy?: LegalDocumentOrderByWithRelationInput | LegalDocumentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LegalDocuments.
     */
    cursor?: LegalDocumentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LegalDocuments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LegalDocuments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LegalDocuments.
     */
    distinct?: LegalDocumentScalarFieldEnum | LegalDocumentScalarFieldEnum[]
  }

  /**
   * LegalDocument findMany
   */
  export type LegalDocumentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LegalDocument
     */
    select?: LegalDocumentSelect<ExtArgs> | null
    /**
     * Filter, which LegalDocuments to fetch.
     */
    where?: LegalDocumentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LegalDocuments to fetch.
     */
    orderBy?: LegalDocumentOrderByWithRelationInput | LegalDocumentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing LegalDocuments.
     */
    cursor?: LegalDocumentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LegalDocuments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LegalDocuments.
     */
    skip?: number
    distinct?: LegalDocumentScalarFieldEnum | LegalDocumentScalarFieldEnum[]
  }

  /**
   * LegalDocument create
   */
  export type LegalDocumentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LegalDocument
     */
    select?: LegalDocumentSelect<ExtArgs> | null
    /**
     * The data needed to create a LegalDocument.
     */
    data: XOR<LegalDocumentCreateInput, LegalDocumentUncheckedCreateInput>
  }

  /**
   * LegalDocument createMany
   */
  export type LegalDocumentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many LegalDocuments.
     */
    data: LegalDocumentCreateManyInput | LegalDocumentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * LegalDocument createManyAndReturn
   */
  export type LegalDocumentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LegalDocument
     */
    select?: LegalDocumentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many LegalDocuments.
     */
    data: LegalDocumentCreateManyInput | LegalDocumentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * LegalDocument update
   */
  export type LegalDocumentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LegalDocument
     */
    select?: LegalDocumentSelect<ExtArgs> | null
    /**
     * The data needed to update a LegalDocument.
     */
    data: XOR<LegalDocumentUpdateInput, LegalDocumentUncheckedUpdateInput>
    /**
     * Choose, which LegalDocument to update.
     */
    where: LegalDocumentWhereUniqueInput
  }

  /**
   * LegalDocument updateMany
   */
  export type LegalDocumentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update LegalDocuments.
     */
    data: XOR<LegalDocumentUpdateManyMutationInput, LegalDocumentUncheckedUpdateManyInput>
    /**
     * Filter which LegalDocuments to update
     */
    where?: LegalDocumentWhereInput
  }

  /**
   * LegalDocument upsert
   */
  export type LegalDocumentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LegalDocument
     */
    select?: LegalDocumentSelect<ExtArgs> | null
    /**
     * The filter to search for the LegalDocument to update in case it exists.
     */
    where: LegalDocumentWhereUniqueInput
    /**
     * In case the LegalDocument found by the `where` argument doesn't exist, create a new LegalDocument with this data.
     */
    create: XOR<LegalDocumentCreateInput, LegalDocumentUncheckedCreateInput>
    /**
     * In case the LegalDocument was found with the provided `where` argument, update it with this data.
     */
    update: XOR<LegalDocumentUpdateInput, LegalDocumentUncheckedUpdateInput>
  }

  /**
   * LegalDocument delete
   */
  export type LegalDocumentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LegalDocument
     */
    select?: LegalDocumentSelect<ExtArgs> | null
    /**
     * Filter which LegalDocument to delete.
     */
    where: LegalDocumentWhereUniqueInput
  }

  /**
   * LegalDocument deleteMany
   */
  export type LegalDocumentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LegalDocuments to delete
     */
    where?: LegalDocumentWhereInput
  }

  /**
   * LegalDocument without action
   */
  export type LegalDocumentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LegalDocument
     */
    select?: LegalDocumentSelect<ExtArgs> | null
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


  export const AdminScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    displayName: 'displayName',
    avatarUrl: 'avatarUrl',
    role: 'role',
    permissions: 'permissions',
    departmentId: 'departmentId',
    reportsToId: 'reportsToId',
    isActive: 'isActive',
    lastActiveAt: 'lastActiveAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    deactivatedAt: 'deactivatedAt',
    deactivatedBy: 'deactivatedBy',
    version: 'version'
  };

  export type AdminScalarFieldEnum = (typeof AdminScalarFieldEnum)[keyof typeof AdminScalarFieldEnum]


  export const AdminDepartmentScalarFieldEnum: {
    id: 'id',
    name: 'name',
    description: 'description',
    escalationTimeoutMinutes: 'escalationTimeoutMinutes',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    version: 'version'
  };

  export type AdminDepartmentScalarFieldEnum = (typeof AdminDepartmentScalarFieldEnum)[keyof typeof AdminDepartmentScalarFieldEnum]


  export const AdminCaseScalarFieldEnum: {
    id: 'id',
    caseNumber: 'caseNumber',
    type: 'type',
    priority: 'priority',
    status: 'status',
    subjectType: 'subjectType',
    subjectId: 'subjectId',
    title: 'title',
    description: 'description',
    departmentId: 'departmentId',
    assignedToId: 'assignedToId',
    escalatedToId: 'escalatedToId',
    escalatedAt: 'escalatedAt',
    escalationReason: 'escalationReason',
    resolutionNotes: 'resolutionNotes',
    resolvedAt: 'resolvedAt',
    slaDeadline: 'slaDeadline',
    slaBreach: 'slaBreach',
    createdById: 'createdById',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    closedAt: 'closedAt',
    version: 'version'
  };

  export type AdminCaseScalarFieldEnum = (typeof AdminCaseScalarFieldEnum)[keyof typeof AdminCaseScalarFieldEnum]


  export const CaseCommentScalarFieldEnum: {
    id: 'id',
    caseId: 'caseId',
    content: 'content',
    isInternal: 'isInternal',
    attachments: 'attachments',
    authorId: 'authorId',
    authorName: 'authorName',
    createdAt: 'createdAt'
  };

  export type CaseCommentScalarFieldEnum = (typeof CaseCommentScalarFieldEnum)[keyof typeof CaseCommentScalarFieldEnum]


  export const CaseStatusHistoryScalarFieldEnum: {
    id: 'id',
    caseId: 'caseId',
    previousStatus: 'previousStatus',
    newStatus: 'newStatus',
    changedBy: 'changedBy',
    reason: 'reason',
    createdAt: 'createdAt'
  };

  export type CaseStatusHistoryScalarFieldEnum = (typeof CaseStatusHistoryScalarFieldEnum)[keyof typeof CaseStatusHistoryScalarFieldEnum]


  export const AdminActionScalarFieldEnum: {
    id: 'id',
    adminId: 'adminId',
    actionType: 'actionType',
    targetType: 'targetType',
    targetId: 'targetId',
    reason: 'reason',
    metadata: 'metadata',
    ipAddress: 'ipAddress',
    userAgent: 'userAgent',
    success: 'success',
    errorMessage: 'errorMessage',
    createdAt: 'createdAt'
  };

  export type AdminActionScalarFieldEnum = (typeof AdminActionScalarFieldEnum)[keyof typeof AdminActionScalarFieldEnum]


  export const SystemConfigScalarFieldEnum: {
    id: 'id',
    key: 'key',
    country: 'country',
    description: 'description',
    valueType: 'valueType',
    valueAmountCents: 'valueAmountCents',
    valueInt: 'valueInt',
    valueBoolean: 'valueBoolean',
    valueJson: 'valueJson',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    version: 'version'
  };

  export type SystemConfigScalarFieldEnum = (typeof SystemConfigScalarFieldEnum)[keyof typeof SystemConfigScalarFieldEnum]


  export const LegalDocumentScalarFieldEnum: {
    id: 'id',
    title: 'title',
    type: 'type',
    content: 'content',
    version: 'version',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type LegalDocumentScalarFieldEnum = (typeof LegalDocumentScalarFieldEnum)[keyof typeof LegalDocumentScalarFieldEnum]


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


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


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
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'BigInt'
   */
  export type BigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt'>
    


  /**
   * Reference to a field of type 'BigInt[]'
   */
  export type ListBigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt[]'>
    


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


  export type AdminWhereInput = {
    AND?: AdminWhereInput | AdminWhereInput[]
    OR?: AdminWhereInput[]
    NOT?: AdminWhereInput | AdminWhereInput[]
    id?: StringFilter<"Admin"> | string
    userId?: StringFilter<"Admin"> | string
    displayName?: StringFilter<"Admin"> | string
    avatarUrl?: StringNullableFilter<"Admin"> | string | null
    role?: StringFilter<"Admin"> | string
    permissions?: StringNullableListFilter<"Admin">
    departmentId?: StringNullableFilter<"Admin"> | string | null
    reportsToId?: StringNullableFilter<"Admin"> | string | null
    isActive?: BoolFilter<"Admin"> | boolean
    lastActiveAt?: DateTimeNullableFilter<"Admin"> | Date | string | null
    createdAt?: DateTimeFilter<"Admin"> | Date | string
    updatedAt?: DateTimeFilter<"Admin"> | Date | string
    deactivatedAt?: DateTimeNullableFilter<"Admin"> | Date | string | null
    deactivatedBy?: StringNullableFilter<"Admin"> | string | null
    version?: IntFilter<"Admin"> | number
    department?: XOR<AdminDepartmentNullableRelationFilter, AdminDepartmentWhereInput> | null
    reportsTo?: XOR<AdminNullableRelationFilter, AdminWhereInput> | null
    subordinates?: AdminListRelationFilter
    assignedCases?: AdminCaseListRelationFilter
    createdCases?: AdminCaseListRelationFilter
    actions?: AdminActionListRelationFilter
  }

  export type AdminOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    displayName?: SortOrder
    avatarUrl?: SortOrderInput | SortOrder
    role?: SortOrder
    permissions?: SortOrder
    departmentId?: SortOrderInput | SortOrder
    reportsToId?: SortOrderInput | SortOrder
    isActive?: SortOrder
    lastActiveAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deactivatedAt?: SortOrderInput | SortOrder
    deactivatedBy?: SortOrderInput | SortOrder
    version?: SortOrder
    department?: AdminDepartmentOrderByWithRelationInput
    reportsTo?: AdminOrderByWithRelationInput
    subordinates?: AdminOrderByRelationAggregateInput
    assignedCases?: AdminCaseOrderByRelationAggregateInput
    createdCases?: AdminCaseOrderByRelationAggregateInput
    actions?: AdminActionOrderByRelationAggregateInput
  }

  export type AdminWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    userId?: string
    AND?: AdminWhereInput | AdminWhereInput[]
    OR?: AdminWhereInput[]
    NOT?: AdminWhereInput | AdminWhereInput[]
    displayName?: StringFilter<"Admin"> | string
    avatarUrl?: StringNullableFilter<"Admin"> | string | null
    role?: StringFilter<"Admin"> | string
    permissions?: StringNullableListFilter<"Admin">
    departmentId?: StringNullableFilter<"Admin"> | string | null
    reportsToId?: StringNullableFilter<"Admin"> | string | null
    isActive?: BoolFilter<"Admin"> | boolean
    lastActiveAt?: DateTimeNullableFilter<"Admin"> | Date | string | null
    createdAt?: DateTimeFilter<"Admin"> | Date | string
    updatedAt?: DateTimeFilter<"Admin"> | Date | string
    deactivatedAt?: DateTimeNullableFilter<"Admin"> | Date | string | null
    deactivatedBy?: StringNullableFilter<"Admin"> | string | null
    version?: IntFilter<"Admin"> | number
    department?: XOR<AdminDepartmentNullableRelationFilter, AdminDepartmentWhereInput> | null
    reportsTo?: XOR<AdminNullableRelationFilter, AdminWhereInput> | null
    subordinates?: AdminListRelationFilter
    assignedCases?: AdminCaseListRelationFilter
    createdCases?: AdminCaseListRelationFilter
    actions?: AdminActionListRelationFilter
  }, "id" | "userId">

  export type AdminOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    displayName?: SortOrder
    avatarUrl?: SortOrderInput | SortOrder
    role?: SortOrder
    permissions?: SortOrder
    departmentId?: SortOrderInput | SortOrder
    reportsToId?: SortOrderInput | SortOrder
    isActive?: SortOrder
    lastActiveAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deactivatedAt?: SortOrderInput | SortOrder
    deactivatedBy?: SortOrderInput | SortOrder
    version?: SortOrder
    _count?: AdminCountOrderByAggregateInput
    _avg?: AdminAvgOrderByAggregateInput
    _max?: AdminMaxOrderByAggregateInput
    _min?: AdminMinOrderByAggregateInput
    _sum?: AdminSumOrderByAggregateInput
  }

  export type AdminScalarWhereWithAggregatesInput = {
    AND?: AdminScalarWhereWithAggregatesInput | AdminScalarWhereWithAggregatesInput[]
    OR?: AdminScalarWhereWithAggregatesInput[]
    NOT?: AdminScalarWhereWithAggregatesInput | AdminScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Admin"> | string
    userId?: StringWithAggregatesFilter<"Admin"> | string
    displayName?: StringWithAggregatesFilter<"Admin"> | string
    avatarUrl?: StringNullableWithAggregatesFilter<"Admin"> | string | null
    role?: StringWithAggregatesFilter<"Admin"> | string
    permissions?: StringNullableListFilter<"Admin">
    departmentId?: StringNullableWithAggregatesFilter<"Admin"> | string | null
    reportsToId?: StringNullableWithAggregatesFilter<"Admin"> | string | null
    isActive?: BoolWithAggregatesFilter<"Admin"> | boolean
    lastActiveAt?: DateTimeNullableWithAggregatesFilter<"Admin"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Admin"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Admin"> | Date | string
    deactivatedAt?: DateTimeNullableWithAggregatesFilter<"Admin"> | Date | string | null
    deactivatedBy?: StringNullableWithAggregatesFilter<"Admin"> | string | null
    version?: IntWithAggregatesFilter<"Admin"> | number
  }

  export type AdminDepartmentWhereInput = {
    AND?: AdminDepartmentWhereInput | AdminDepartmentWhereInput[]
    OR?: AdminDepartmentWhereInput[]
    NOT?: AdminDepartmentWhereInput | AdminDepartmentWhereInput[]
    id?: StringFilter<"AdminDepartment"> | string
    name?: StringFilter<"AdminDepartment"> | string
    description?: StringNullableFilter<"AdminDepartment"> | string | null
    escalationTimeoutMinutes?: IntFilter<"AdminDepartment"> | number
    isActive?: BoolFilter<"AdminDepartment"> | boolean
    createdAt?: DateTimeFilter<"AdminDepartment"> | Date | string
    updatedAt?: DateTimeFilter<"AdminDepartment"> | Date | string
    version?: IntFilter<"AdminDepartment"> | number
    admins?: AdminListRelationFilter
    cases?: AdminCaseListRelationFilter
  }

  export type AdminDepartmentOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    escalationTimeoutMinutes?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    version?: SortOrder
    admins?: AdminOrderByRelationAggregateInput
    cases?: AdminCaseOrderByRelationAggregateInput
  }

  export type AdminDepartmentWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    name?: string
    AND?: AdminDepartmentWhereInput | AdminDepartmentWhereInput[]
    OR?: AdminDepartmentWhereInput[]
    NOT?: AdminDepartmentWhereInput | AdminDepartmentWhereInput[]
    description?: StringNullableFilter<"AdminDepartment"> | string | null
    escalationTimeoutMinutes?: IntFilter<"AdminDepartment"> | number
    isActive?: BoolFilter<"AdminDepartment"> | boolean
    createdAt?: DateTimeFilter<"AdminDepartment"> | Date | string
    updatedAt?: DateTimeFilter<"AdminDepartment"> | Date | string
    version?: IntFilter<"AdminDepartment"> | number
    admins?: AdminListRelationFilter
    cases?: AdminCaseListRelationFilter
  }, "id" | "name">

  export type AdminDepartmentOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    escalationTimeoutMinutes?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    version?: SortOrder
    _count?: AdminDepartmentCountOrderByAggregateInput
    _avg?: AdminDepartmentAvgOrderByAggregateInput
    _max?: AdminDepartmentMaxOrderByAggregateInput
    _min?: AdminDepartmentMinOrderByAggregateInput
    _sum?: AdminDepartmentSumOrderByAggregateInput
  }

  export type AdminDepartmentScalarWhereWithAggregatesInput = {
    AND?: AdminDepartmentScalarWhereWithAggregatesInput | AdminDepartmentScalarWhereWithAggregatesInput[]
    OR?: AdminDepartmentScalarWhereWithAggregatesInput[]
    NOT?: AdminDepartmentScalarWhereWithAggregatesInput | AdminDepartmentScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"AdminDepartment"> | string
    name?: StringWithAggregatesFilter<"AdminDepartment"> | string
    description?: StringNullableWithAggregatesFilter<"AdminDepartment"> | string | null
    escalationTimeoutMinutes?: IntWithAggregatesFilter<"AdminDepartment"> | number
    isActive?: BoolWithAggregatesFilter<"AdminDepartment"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"AdminDepartment"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"AdminDepartment"> | Date | string
    version?: IntWithAggregatesFilter<"AdminDepartment"> | number
  }

  export type AdminCaseWhereInput = {
    AND?: AdminCaseWhereInput | AdminCaseWhereInput[]
    OR?: AdminCaseWhereInput[]
    NOT?: AdminCaseWhereInput | AdminCaseWhereInput[]
    id?: StringFilter<"AdminCase"> | string
    caseNumber?: StringFilter<"AdminCase"> | string
    type?: StringFilter<"AdminCase"> | string
    priority?: StringFilter<"AdminCase"> | string
    status?: StringFilter<"AdminCase"> | string
    subjectType?: StringFilter<"AdminCase"> | string
    subjectId?: StringFilter<"AdminCase"> | string
    title?: StringFilter<"AdminCase"> | string
    description?: StringFilter<"AdminCase"> | string
    departmentId?: StringNullableFilter<"AdminCase"> | string | null
    assignedToId?: StringNullableFilter<"AdminCase"> | string | null
    escalatedToId?: StringNullableFilter<"AdminCase"> | string | null
    escalatedAt?: DateTimeNullableFilter<"AdminCase"> | Date | string | null
    escalationReason?: StringNullableFilter<"AdminCase"> | string | null
    resolutionNotes?: StringNullableFilter<"AdminCase"> | string | null
    resolvedAt?: DateTimeNullableFilter<"AdminCase"> | Date | string | null
    slaDeadline?: DateTimeNullableFilter<"AdminCase"> | Date | string | null
    slaBreach?: BoolFilter<"AdminCase"> | boolean
    createdById?: StringFilter<"AdminCase"> | string
    createdAt?: DateTimeFilter<"AdminCase"> | Date | string
    updatedAt?: DateTimeFilter<"AdminCase"> | Date | string
    closedAt?: DateTimeNullableFilter<"AdminCase"> | Date | string | null
    version?: IntFilter<"AdminCase"> | number
    department?: XOR<AdminDepartmentNullableRelationFilter, AdminDepartmentWhereInput> | null
    assignedTo?: XOR<AdminNullableRelationFilter, AdminWhereInput> | null
    createdBy?: XOR<AdminRelationFilter, AdminWhereInput>
    comments?: CaseCommentListRelationFilter
    statusHistory?: CaseStatusHistoryListRelationFilter
  }

  export type AdminCaseOrderByWithRelationInput = {
    id?: SortOrder
    caseNumber?: SortOrder
    type?: SortOrder
    priority?: SortOrder
    status?: SortOrder
    subjectType?: SortOrder
    subjectId?: SortOrder
    title?: SortOrder
    description?: SortOrder
    departmentId?: SortOrderInput | SortOrder
    assignedToId?: SortOrderInput | SortOrder
    escalatedToId?: SortOrderInput | SortOrder
    escalatedAt?: SortOrderInput | SortOrder
    escalationReason?: SortOrderInput | SortOrder
    resolutionNotes?: SortOrderInput | SortOrder
    resolvedAt?: SortOrderInput | SortOrder
    slaDeadline?: SortOrderInput | SortOrder
    slaBreach?: SortOrder
    createdById?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    closedAt?: SortOrderInput | SortOrder
    version?: SortOrder
    department?: AdminDepartmentOrderByWithRelationInput
    assignedTo?: AdminOrderByWithRelationInput
    createdBy?: AdminOrderByWithRelationInput
    comments?: CaseCommentOrderByRelationAggregateInput
    statusHistory?: CaseStatusHistoryOrderByRelationAggregateInput
  }

  export type AdminCaseWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    caseNumber?: string
    AND?: AdminCaseWhereInput | AdminCaseWhereInput[]
    OR?: AdminCaseWhereInput[]
    NOT?: AdminCaseWhereInput | AdminCaseWhereInput[]
    type?: StringFilter<"AdminCase"> | string
    priority?: StringFilter<"AdminCase"> | string
    status?: StringFilter<"AdminCase"> | string
    subjectType?: StringFilter<"AdminCase"> | string
    subjectId?: StringFilter<"AdminCase"> | string
    title?: StringFilter<"AdminCase"> | string
    description?: StringFilter<"AdminCase"> | string
    departmentId?: StringNullableFilter<"AdminCase"> | string | null
    assignedToId?: StringNullableFilter<"AdminCase"> | string | null
    escalatedToId?: StringNullableFilter<"AdminCase"> | string | null
    escalatedAt?: DateTimeNullableFilter<"AdminCase"> | Date | string | null
    escalationReason?: StringNullableFilter<"AdminCase"> | string | null
    resolutionNotes?: StringNullableFilter<"AdminCase"> | string | null
    resolvedAt?: DateTimeNullableFilter<"AdminCase"> | Date | string | null
    slaDeadline?: DateTimeNullableFilter<"AdminCase"> | Date | string | null
    slaBreach?: BoolFilter<"AdminCase"> | boolean
    createdById?: StringFilter<"AdminCase"> | string
    createdAt?: DateTimeFilter<"AdminCase"> | Date | string
    updatedAt?: DateTimeFilter<"AdminCase"> | Date | string
    closedAt?: DateTimeNullableFilter<"AdminCase"> | Date | string | null
    version?: IntFilter<"AdminCase"> | number
    department?: XOR<AdminDepartmentNullableRelationFilter, AdminDepartmentWhereInput> | null
    assignedTo?: XOR<AdminNullableRelationFilter, AdminWhereInput> | null
    createdBy?: XOR<AdminRelationFilter, AdminWhereInput>
    comments?: CaseCommentListRelationFilter
    statusHistory?: CaseStatusHistoryListRelationFilter
  }, "id" | "caseNumber">

  export type AdminCaseOrderByWithAggregationInput = {
    id?: SortOrder
    caseNumber?: SortOrder
    type?: SortOrder
    priority?: SortOrder
    status?: SortOrder
    subjectType?: SortOrder
    subjectId?: SortOrder
    title?: SortOrder
    description?: SortOrder
    departmentId?: SortOrderInput | SortOrder
    assignedToId?: SortOrderInput | SortOrder
    escalatedToId?: SortOrderInput | SortOrder
    escalatedAt?: SortOrderInput | SortOrder
    escalationReason?: SortOrderInput | SortOrder
    resolutionNotes?: SortOrderInput | SortOrder
    resolvedAt?: SortOrderInput | SortOrder
    slaDeadline?: SortOrderInput | SortOrder
    slaBreach?: SortOrder
    createdById?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    closedAt?: SortOrderInput | SortOrder
    version?: SortOrder
    _count?: AdminCaseCountOrderByAggregateInput
    _avg?: AdminCaseAvgOrderByAggregateInput
    _max?: AdminCaseMaxOrderByAggregateInput
    _min?: AdminCaseMinOrderByAggregateInput
    _sum?: AdminCaseSumOrderByAggregateInput
  }

  export type AdminCaseScalarWhereWithAggregatesInput = {
    AND?: AdminCaseScalarWhereWithAggregatesInput | AdminCaseScalarWhereWithAggregatesInput[]
    OR?: AdminCaseScalarWhereWithAggregatesInput[]
    NOT?: AdminCaseScalarWhereWithAggregatesInput | AdminCaseScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"AdminCase"> | string
    caseNumber?: StringWithAggregatesFilter<"AdminCase"> | string
    type?: StringWithAggregatesFilter<"AdminCase"> | string
    priority?: StringWithAggregatesFilter<"AdminCase"> | string
    status?: StringWithAggregatesFilter<"AdminCase"> | string
    subjectType?: StringWithAggregatesFilter<"AdminCase"> | string
    subjectId?: StringWithAggregatesFilter<"AdminCase"> | string
    title?: StringWithAggregatesFilter<"AdminCase"> | string
    description?: StringWithAggregatesFilter<"AdminCase"> | string
    departmentId?: StringNullableWithAggregatesFilter<"AdminCase"> | string | null
    assignedToId?: StringNullableWithAggregatesFilter<"AdminCase"> | string | null
    escalatedToId?: StringNullableWithAggregatesFilter<"AdminCase"> | string | null
    escalatedAt?: DateTimeNullableWithAggregatesFilter<"AdminCase"> | Date | string | null
    escalationReason?: StringNullableWithAggregatesFilter<"AdminCase"> | string | null
    resolutionNotes?: StringNullableWithAggregatesFilter<"AdminCase"> | string | null
    resolvedAt?: DateTimeNullableWithAggregatesFilter<"AdminCase"> | Date | string | null
    slaDeadline?: DateTimeNullableWithAggregatesFilter<"AdminCase"> | Date | string | null
    slaBreach?: BoolWithAggregatesFilter<"AdminCase"> | boolean
    createdById?: StringWithAggregatesFilter<"AdminCase"> | string
    createdAt?: DateTimeWithAggregatesFilter<"AdminCase"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"AdminCase"> | Date | string
    closedAt?: DateTimeNullableWithAggregatesFilter<"AdminCase"> | Date | string | null
    version?: IntWithAggregatesFilter<"AdminCase"> | number
  }

  export type CaseCommentWhereInput = {
    AND?: CaseCommentWhereInput | CaseCommentWhereInput[]
    OR?: CaseCommentWhereInput[]
    NOT?: CaseCommentWhereInput | CaseCommentWhereInput[]
    id?: StringFilter<"CaseComment"> | string
    caseId?: StringFilter<"CaseComment"> | string
    content?: StringFilter<"CaseComment"> | string
    isInternal?: BoolFilter<"CaseComment"> | boolean
    attachments?: JsonNullableFilter<"CaseComment">
    authorId?: StringFilter<"CaseComment"> | string
    authorName?: StringFilter<"CaseComment"> | string
    createdAt?: DateTimeFilter<"CaseComment"> | Date | string
    case?: XOR<AdminCaseRelationFilter, AdminCaseWhereInput>
  }

  export type CaseCommentOrderByWithRelationInput = {
    id?: SortOrder
    caseId?: SortOrder
    content?: SortOrder
    isInternal?: SortOrder
    attachments?: SortOrderInput | SortOrder
    authorId?: SortOrder
    authorName?: SortOrder
    createdAt?: SortOrder
    case?: AdminCaseOrderByWithRelationInput
  }

  export type CaseCommentWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: CaseCommentWhereInput | CaseCommentWhereInput[]
    OR?: CaseCommentWhereInput[]
    NOT?: CaseCommentWhereInput | CaseCommentWhereInput[]
    caseId?: StringFilter<"CaseComment"> | string
    content?: StringFilter<"CaseComment"> | string
    isInternal?: BoolFilter<"CaseComment"> | boolean
    attachments?: JsonNullableFilter<"CaseComment">
    authorId?: StringFilter<"CaseComment"> | string
    authorName?: StringFilter<"CaseComment"> | string
    createdAt?: DateTimeFilter<"CaseComment"> | Date | string
    case?: XOR<AdminCaseRelationFilter, AdminCaseWhereInput>
  }, "id">

  export type CaseCommentOrderByWithAggregationInput = {
    id?: SortOrder
    caseId?: SortOrder
    content?: SortOrder
    isInternal?: SortOrder
    attachments?: SortOrderInput | SortOrder
    authorId?: SortOrder
    authorName?: SortOrder
    createdAt?: SortOrder
    _count?: CaseCommentCountOrderByAggregateInput
    _max?: CaseCommentMaxOrderByAggregateInput
    _min?: CaseCommentMinOrderByAggregateInput
  }

  export type CaseCommentScalarWhereWithAggregatesInput = {
    AND?: CaseCommentScalarWhereWithAggregatesInput | CaseCommentScalarWhereWithAggregatesInput[]
    OR?: CaseCommentScalarWhereWithAggregatesInput[]
    NOT?: CaseCommentScalarWhereWithAggregatesInput | CaseCommentScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"CaseComment"> | string
    caseId?: StringWithAggregatesFilter<"CaseComment"> | string
    content?: StringWithAggregatesFilter<"CaseComment"> | string
    isInternal?: BoolWithAggregatesFilter<"CaseComment"> | boolean
    attachments?: JsonNullableWithAggregatesFilter<"CaseComment">
    authorId?: StringWithAggregatesFilter<"CaseComment"> | string
    authorName?: StringWithAggregatesFilter<"CaseComment"> | string
    createdAt?: DateTimeWithAggregatesFilter<"CaseComment"> | Date | string
  }

  export type CaseStatusHistoryWhereInput = {
    AND?: CaseStatusHistoryWhereInput | CaseStatusHistoryWhereInput[]
    OR?: CaseStatusHistoryWhereInput[]
    NOT?: CaseStatusHistoryWhereInput | CaseStatusHistoryWhereInput[]
    id?: StringFilter<"CaseStatusHistory"> | string
    caseId?: StringFilter<"CaseStatusHistory"> | string
    previousStatus?: StringNullableFilter<"CaseStatusHistory"> | string | null
    newStatus?: StringFilter<"CaseStatusHistory"> | string
    changedBy?: StringFilter<"CaseStatusHistory"> | string
    reason?: StringNullableFilter<"CaseStatusHistory"> | string | null
    createdAt?: DateTimeFilter<"CaseStatusHistory"> | Date | string
    case?: XOR<AdminCaseRelationFilter, AdminCaseWhereInput>
  }

  export type CaseStatusHistoryOrderByWithRelationInput = {
    id?: SortOrder
    caseId?: SortOrder
    previousStatus?: SortOrderInput | SortOrder
    newStatus?: SortOrder
    changedBy?: SortOrder
    reason?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    case?: AdminCaseOrderByWithRelationInput
  }

  export type CaseStatusHistoryWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: CaseStatusHistoryWhereInput | CaseStatusHistoryWhereInput[]
    OR?: CaseStatusHistoryWhereInput[]
    NOT?: CaseStatusHistoryWhereInput | CaseStatusHistoryWhereInput[]
    caseId?: StringFilter<"CaseStatusHistory"> | string
    previousStatus?: StringNullableFilter<"CaseStatusHistory"> | string | null
    newStatus?: StringFilter<"CaseStatusHistory"> | string
    changedBy?: StringFilter<"CaseStatusHistory"> | string
    reason?: StringNullableFilter<"CaseStatusHistory"> | string | null
    createdAt?: DateTimeFilter<"CaseStatusHistory"> | Date | string
    case?: XOR<AdminCaseRelationFilter, AdminCaseWhereInput>
  }, "id">

  export type CaseStatusHistoryOrderByWithAggregationInput = {
    id?: SortOrder
    caseId?: SortOrder
    previousStatus?: SortOrderInput | SortOrder
    newStatus?: SortOrder
    changedBy?: SortOrder
    reason?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: CaseStatusHistoryCountOrderByAggregateInput
    _max?: CaseStatusHistoryMaxOrderByAggregateInput
    _min?: CaseStatusHistoryMinOrderByAggregateInput
  }

  export type CaseStatusHistoryScalarWhereWithAggregatesInput = {
    AND?: CaseStatusHistoryScalarWhereWithAggregatesInput | CaseStatusHistoryScalarWhereWithAggregatesInput[]
    OR?: CaseStatusHistoryScalarWhereWithAggregatesInput[]
    NOT?: CaseStatusHistoryScalarWhereWithAggregatesInput | CaseStatusHistoryScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"CaseStatusHistory"> | string
    caseId?: StringWithAggregatesFilter<"CaseStatusHistory"> | string
    previousStatus?: StringNullableWithAggregatesFilter<"CaseStatusHistory"> | string | null
    newStatus?: StringWithAggregatesFilter<"CaseStatusHistory"> | string
    changedBy?: StringWithAggregatesFilter<"CaseStatusHistory"> | string
    reason?: StringNullableWithAggregatesFilter<"CaseStatusHistory"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"CaseStatusHistory"> | Date | string
  }

  export type AdminActionWhereInput = {
    AND?: AdminActionWhereInput | AdminActionWhereInput[]
    OR?: AdminActionWhereInput[]
    NOT?: AdminActionWhereInput | AdminActionWhereInput[]
    id?: StringFilter<"AdminAction"> | string
    adminId?: StringFilter<"AdminAction"> | string
    actionType?: StringFilter<"AdminAction"> | string
    targetType?: StringFilter<"AdminAction"> | string
    targetId?: StringFilter<"AdminAction"> | string
    reason?: StringNullableFilter<"AdminAction"> | string | null
    metadata?: JsonNullableFilter<"AdminAction">
    ipAddress?: StringNullableFilter<"AdminAction"> | string | null
    userAgent?: StringNullableFilter<"AdminAction"> | string | null
    success?: BoolFilter<"AdminAction"> | boolean
    errorMessage?: StringNullableFilter<"AdminAction"> | string | null
    createdAt?: DateTimeFilter<"AdminAction"> | Date | string
    admin?: XOR<AdminRelationFilter, AdminWhereInput>
  }

  export type AdminActionOrderByWithRelationInput = {
    id?: SortOrder
    adminId?: SortOrder
    actionType?: SortOrder
    targetType?: SortOrder
    targetId?: SortOrder
    reason?: SortOrderInput | SortOrder
    metadata?: SortOrderInput | SortOrder
    ipAddress?: SortOrderInput | SortOrder
    userAgent?: SortOrderInput | SortOrder
    success?: SortOrder
    errorMessage?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    admin?: AdminOrderByWithRelationInput
  }

  export type AdminActionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: AdminActionWhereInput | AdminActionWhereInput[]
    OR?: AdminActionWhereInput[]
    NOT?: AdminActionWhereInput | AdminActionWhereInput[]
    adminId?: StringFilter<"AdminAction"> | string
    actionType?: StringFilter<"AdminAction"> | string
    targetType?: StringFilter<"AdminAction"> | string
    targetId?: StringFilter<"AdminAction"> | string
    reason?: StringNullableFilter<"AdminAction"> | string | null
    metadata?: JsonNullableFilter<"AdminAction">
    ipAddress?: StringNullableFilter<"AdminAction"> | string | null
    userAgent?: StringNullableFilter<"AdminAction"> | string | null
    success?: BoolFilter<"AdminAction"> | boolean
    errorMessage?: StringNullableFilter<"AdminAction"> | string | null
    createdAt?: DateTimeFilter<"AdminAction"> | Date | string
    admin?: XOR<AdminRelationFilter, AdminWhereInput>
  }, "id">

  export type AdminActionOrderByWithAggregationInput = {
    id?: SortOrder
    adminId?: SortOrder
    actionType?: SortOrder
    targetType?: SortOrder
    targetId?: SortOrder
    reason?: SortOrderInput | SortOrder
    metadata?: SortOrderInput | SortOrder
    ipAddress?: SortOrderInput | SortOrder
    userAgent?: SortOrderInput | SortOrder
    success?: SortOrder
    errorMessage?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: AdminActionCountOrderByAggregateInput
    _max?: AdminActionMaxOrderByAggregateInput
    _min?: AdminActionMinOrderByAggregateInput
  }

  export type AdminActionScalarWhereWithAggregatesInput = {
    AND?: AdminActionScalarWhereWithAggregatesInput | AdminActionScalarWhereWithAggregatesInput[]
    OR?: AdminActionScalarWhereWithAggregatesInput[]
    NOT?: AdminActionScalarWhereWithAggregatesInput | AdminActionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"AdminAction"> | string
    adminId?: StringWithAggregatesFilter<"AdminAction"> | string
    actionType?: StringWithAggregatesFilter<"AdminAction"> | string
    targetType?: StringWithAggregatesFilter<"AdminAction"> | string
    targetId?: StringWithAggregatesFilter<"AdminAction"> | string
    reason?: StringNullableWithAggregatesFilter<"AdminAction"> | string | null
    metadata?: JsonNullableWithAggregatesFilter<"AdminAction">
    ipAddress?: StringNullableWithAggregatesFilter<"AdminAction"> | string | null
    userAgent?: StringNullableWithAggregatesFilter<"AdminAction"> | string | null
    success?: BoolWithAggregatesFilter<"AdminAction"> | boolean
    errorMessage?: StringNullableWithAggregatesFilter<"AdminAction"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"AdminAction"> | Date | string
  }

  export type SystemConfigWhereInput = {
    AND?: SystemConfigWhereInput | SystemConfigWhereInput[]
    OR?: SystemConfigWhereInput[]
    NOT?: SystemConfigWhereInput | SystemConfigWhereInput[]
    id?: StringFilter<"SystemConfig"> | string
    key?: StringFilter<"SystemConfig"> | string
    country?: StringNullableFilter<"SystemConfig"> | string | null
    description?: StringNullableFilter<"SystemConfig"> | string | null
    valueType?: StringFilter<"SystemConfig"> | string
    valueAmountCents?: BigIntNullableFilter<"SystemConfig"> | bigint | number | null
    valueInt?: IntNullableFilter<"SystemConfig"> | number | null
    valueBoolean?: BoolNullableFilter<"SystemConfig"> | boolean | null
    valueJson?: JsonNullableFilter<"SystemConfig">
    isActive?: BoolFilter<"SystemConfig"> | boolean
    createdAt?: DateTimeFilter<"SystemConfig"> | Date | string
    updatedAt?: DateTimeFilter<"SystemConfig"> | Date | string
    version?: IntFilter<"SystemConfig"> | number
  }

  export type SystemConfigOrderByWithRelationInput = {
    id?: SortOrder
    key?: SortOrder
    country?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    valueType?: SortOrder
    valueAmountCents?: SortOrderInput | SortOrder
    valueInt?: SortOrderInput | SortOrder
    valueBoolean?: SortOrderInput | SortOrder
    valueJson?: SortOrderInput | SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    version?: SortOrder
  }

  export type SystemConfigWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    key_country?: SystemConfigKeyCountryCompoundUniqueInput
    AND?: SystemConfigWhereInput | SystemConfigWhereInput[]
    OR?: SystemConfigWhereInput[]
    NOT?: SystemConfigWhereInput | SystemConfigWhereInput[]
    key?: StringFilter<"SystemConfig"> | string
    country?: StringNullableFilter<"SystemConfig"> | string | null
    description?: StringNullableFilter<"SystemConfig"> | string | null
    valueType?: StringFilter<"SystemConfig"> | string
    valueAmountCents?: BigIntNullableFilter<"SystemConfig"> | bigint | number | null
    valueInt?: IntNullableFilter<"SystemConfig"> | number | null
    valueBoolean?: BoolNullableFilter<"SystemConfig"> | boolean | null
    valueJson?: JsonNullableFilter<"SystemConfig">
    isActive?: BoolFilter<"SystemConfig"> | boolean
    createdAt?: DateTimeFilter<"SystemConfig"> | Date | string
    updatedAt?: DateTimeFilter<"SystemConfig"> | Date | string
    version?: IntFilter<"SystemConfig"> | number
  }, "id" | "key_country">

  export type SystemConfigOrderByWithAggregationInput = {
    id?: SortOrder
    key?: SortOrder
    country?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    valueType?: SortOrder
    valueAmountCents?: SortOrderInput | SortOrder
    valueInt?: SortOrderInput | SortOrder
    valueBoolean?: SortOrderInput | SortOrder
    valueJson?: SortOrderInput | SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    version?: SortOrder
    _count?: SystemConfigCountOrderByAggregateInput
    _avg?: SystemConfigAvgOrderByAggregateInput
    _max?: SystemConfigMaxOrderByAggregateInput
    _min?: SystemConfigMinOrderByAggregateInput
    _sum?: SystemConfigSumOrderByAggregateInput
  }

  export type SystemConfigScalarWhereWithAggregatesInput = {
    AND?: SystemConfigScalarWhereWithAggregatesInput | SystemConfigScalarWhereWithAggregatesInput[]
    OR?: SystemConfigScalarWhereWithAggregatesInput[]
    NOT?: SystemConfigScalarWhereWithAggregatesInput | SystemConfigScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"SystemConfig"> | string
    key?: StringWithAggregatesFilter<"SystemConfig"> | string
    country?: StringNullableWithAggregatesFilter<"SystemConfig"> | string | null
    description?: StringNullableWithAggregatesFilter<"SystemConfig"> | string | null
    valueType?: StringWithAggregatesFilter<"SystemConfig"> | string
    valueAmountCents?: BigIntNullableWithAggregatesFilter<"SystemConfig"> | bigint | number | null
    valueInt?: IntNullableWithAggregatesFilter<"SystemConfig"> | number | null
    valueBoolean?: BoolNullableWithAggregatesFilter<"SystemConfig"> | boolean | null
    valueJson?: JsonNullableWithAggregatesFilter<"SystemConfig">
    isActive?: BoolWithAggregatesFilter<"SystemConfig"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"SystemConfig"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"SystemConfig"> | Date | string
    version?: IntWithAggregatesFilter<"SystemConfig"> | number
  }

  export type LegalDocumentWhereInput = {
    AND?: LegalDocumentWhereInput | LegalDocumentWhereInput[]
    OR?: LegalDocumentWhereInput[]
    NOT?: LegalDocumentWhereInput | LegalDocumentWhereInput[]
    id?: StringFilter<"LegalDocument"> | string
    title?: StringFilter<"LegalDocument"> | string
    type?: StringFilter<"LegalDocument"> | string
    content?: StringFilter<"LegalDocument"> | string
    version?: StringFilter<"LegalDocument"> | string
    isActive?: BoolFilter<"LegalDocument"> | boolean
    createdAt?: DateTimeFilter<"LegalDocument"> | Date | string
    updatedAt?: DateTimeFilter<"LegalDocument"> | Date | string
  }

  export type LegalDocumentOrderByWithRelationInput = {
    id?: SortOrder
    title?: SortOrder
    type?: SortOrder
    content?: SortOrder
    version?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LegalDocumentWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: LegalDocumentWhereInput | LegalDocumentWhereInput[]
    OR?: LegalDocumentWhereInput[]
    NOT?: LegalDocumentWhereInput | LegalDocumentWhereInput[]
    title?: StringFilter<"LegalDocument"> | string
    type?: StringFilter<"LegalDocument"> | string
    content?: StringFilter<"LegalDocument"> | string
    version?: StringFilter<"LegalDocument"> | string
    isActive?: BoolFilter<"LegalDocument"> | boolean
    createdAt?: DateTimeFilter<"LegalDocument"> | Date | string
    updatedAt?: DateTimeFilter<"LegalDocument"> | Date | string
  }, "id">

  export type LegalDocumentOrderByWithAggregationInput = {
    id?: SortOrder
    title?: SortOrder
    type?: SortOrder
    content?: SortOrder
    version?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: LegalDocumentCountOrderByAggregateInput
    _max?: LegalDocumentMaxOrderByAggregateInput
    _min?: LegalDocumentMinOrderByAggregateInput
  }

  export type LegalDocumentScalarWhereWithAggregatesInput = {
    AND?: LegalDocumentScalarWhereWithAggregatesInput | LegalDocumentScalarWhereWithAggregatesInput[]
    OR?: LegalDocumentScalarWhereWithAggregatesInput[]
    NOT?: LegalDocumentScalarWhereWithAggregatesInput | LegalDocumentScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"LegalDocument"> | string
    title?: StringWithAggregatesFilter<"LegalDocument"> | string
    type?: StringWithAggregatesFilter<"LegalDocument"> | string
    content?: StringWithAggregatesFilter<"LegalDocument"> | string
    version?: StringWithAggregatesFilter<"LegalDocument"> | string
    isActive?: BoolWithAggregatesFilter<"LegalDocument"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"LegalDocument"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"LegalDocument"> | Date | string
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

  export type AdminCreateInput = {
    id: string
    userId: string
    displayName: string
    avatarUrl?: string | null
    role?: string
    permissions?: AdminCreatepermissionsInput | string[]
    isActive?: boolean
    lastActiveAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deactivatedAt?: Date | string | null
    deactivatedBy?: string | null
    version?: number
    department?: AdminDepartmentCreateNestedOneWithoutAdminsInput
    reportsTo?: AdminCreateNestedOneWithoutSubordinatesInput
    subordinates?: AdminCreateNestedManyWithoutReportsToInput
    assignedCases?: AdminCaseCreateNestedManyWithoutAssignedToInput
    createdCases?: AdminCaseCreateNestedManyWithoutCreatedByInput
    actions?: AdminActionCreateNestedManyWithoutAdminInput
  }

  export type AdminUncheckedCreateInput = {
    id: string
    userId: string
    displayName: string
    avatarUrl?: string | null
    role?: string
    permissions?: AdminCreatepermissionsInput | string[]
    departmentId?: string | null
    reportsToId?: string | null
    isActive?: boolean
    lastActiveAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deactivatedAt?: Date | string | null
    deactivatedBy?: string | null
    version?: number
    subordinates?: AdminUncheckedCreateNestedManyWithoutReportsToInput
    assignedCases?: AdminCaseUncheckedCreateNestedManyWithoutAssignedToInput
    createdCases?: AdminCaseUncheckedCreateNestedManyWithoutCreatedByInput
    actions?: AdminActionUncheckedCreateNestedManyWithoutAdminInput
  }

  export type AdminUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    permissions?: AdminUpdatepermissionsInput | string[]
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastActiveAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deactivatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    version?: IntFieldUpdateOperationsInput | number
    department?: AdminDepartmentUpdateOneWithoutAdminsNestedInput
    reportsTo?: AdminUpdateOneWithoutSubordinatesNestedInput
    subordinates?: AdminUpdateManyWithoutReportsToNestedInput
    assignedCases?: AdminCaseUpdateManyWithoutAssignedToNestedInput
    createdCases?: AdminCaseUpdateManyWithoutCreatedByNestedInput
    actions?: AdminActionUpdateManyWithoutAdminNestedInput
  }

  export type AdminUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    permissions?: AdminUpdatepermissionsInput | string[]
    departmentId?: NullableStringFieldUpdateOperationsInput | string | null
    reportsToId?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastActiveAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deactivatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    version?: IntFieldUpdateOperationsInput | number
    subordinates?: AdminUncheckedUpdateManyWithoutReportsToNestedInput
    assignedCases?: AdminCaseUncheckedUpdateManyWithoutAssignedToNestedInput
    createdCases?: AdminCaseUncheckedUpdateManyWithoutCreatedByNestedInput
    actions?: AdminActionUncheckedUpdateManyWithoutAdminNestedInput
  }

  export type AdminCreateManyInput = {
    id: string
    userId: string
    displayName: string
    avatarUrl?: string | null
    role?: string
    permissions?: AdminCreatepermissionsInput | string[]
    departmentId?: string | null
    reportsToId?: string | null
    isActive?: boolean
    lastActiveAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deactivatedAt?: Date | string | null
    deactivatedBy?: string | null
    version?: number
  }

  export type AdminUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    permissions?: AdminUpdatepermissionsInput | string[]
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastActiveAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deactivatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    version?: IntFieldUpdateOperationsInput | number
  }

  export type AdminUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    permissions?: AdminUpdatepermissionsInput | string[]
    departmentId?: NullableStringFieldUpdateOperationsInput | string | null
    reportsToId?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastActiveAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deactivatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    version?: IntFieldUpdateOperationsInput | number
  }

  export type AdminDepartmentCreateInput = {
    id: string
    name: string
    description?: string | null
    escalationTimeoutMinutes?: number
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    version?: number
    admins?: AdminCreateNestedManyWithoutDepartmentInput
    cases?: AdminCaseCreateNestedManyWithoutDepartmentInput
  }

  export type AdminDepartmentUncheckedCreateInput = {
    id: string
    name: string
    description?: string | null
    escalationTimeoutMinutes?: number
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    version?: number
    admins?: AdminUncheckedCreateNestedManyWithoutDepartmentInput
    cases?: AdminCaseUncheckedCreateNestedManyWithoutDepartmentInput
  }

  export type AdminDepartmentUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    escalationTimeoutMinutes?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    version?: IntFieldUpdateOperationsInput | number
    admins?: AdminUpdateManyWithoutDepartmentNestedInput
    cases?: AdminCaseUpdateManyWithoutDepartmentNestedInput
  }

  export type AdminDepartmentUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    escalationTimeoutMinutes?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    version?: IntFieldUpdateOperationsInput | number
    admins?: AdminUncheckedUpdateManyWithoutDepartmentNestedInput
    cases?: AdminCaseUncheckedUpdateManyWithoutDepartmentNestedInput
  }

  export type AdminDepartmentCreateManyInput = {
    id: string
    name: string
    description?: string | null
    escalationTimeoutMinutes?: number
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    version?: number
  }

  export type AdminDepartmentUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    escalationTimeoutMinutes?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    version?: IntFieldUpdateOperationsInput | number
  }

  export type AdminDepartmentUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    escalationTimeoutMinutes?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    version?: IntFieldUpdateOperationsInput | number
  }

  export type AdminCaseCreateInput = {
    id: string
    caseNumber: string
    type: string
    priority?: string
    status?: string
    subjectType: string
    subjectId: string
    title: string
    description: string
    escalatedToId?: string | null
    escalatedAt?: Date | string | null
    escalationReason?: string | null
    resolutionNotes?: string | null
    resolvedAt?: Date | string | null
    slaDeadline?: Date | string | null
    slaBreach?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    closedAt?: Date | string | null
    version?: number
    department?: AdminDepartmentCreateNestedOneWithoutCasesInput
    assignedTo?: AdminCreateNestedOneWithoutAssignedCasesInput
    createdBy: AdminCreateNestedOneWithoutCreatedCasesInput
    comments?: CaseCommentCreateNestedManyWithoutCaseInput
    statusHistory?: CaseStatusHistoryCreateNestedManyWithoutCaseInput
  }

  export type AdminCaseUncheckedCreateInput = {
    id: string
    caseNumber: string
    type: string
    priority?: string
    status?: string
    subjectType: string
    subjectId: string
    title: string
    description: string
    departmentId?: string | null
    assignedToId?: string | null
    escalatedToId?: string | null
    escalatedAt?: Date | string | null
    escalationReason?: string | null
    resolutionNotes?: string | null
    resolvedAt?: Date | string | null
    slaDeadline?: Date | string | null
    slaBreach?: boolean
    createdById: string
    createdAt?: Date | string
    updatedAt?: Date | string
    closedAt?: Date | string | null
    version?: number
    comments?: CaseCommentUncheckedCreateNestedManyWithoutCaseInput
    statusHistory?: CaseStatusHistoryUncheckedCreateNestedManyWithoutCaseInput
  }

  export type AdminCaseUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    caseNumber?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    priority?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    subjectType?: StringFieldUpdateOperationsInput | string
    subjectId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    escalatedToId?: NullableStringFieldUpdateOperationsInput | string | null
    escalatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    escalationReason?: NullableStringFieldUpdateOperationsInput | string | null
    resolutionNotes?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    slaDeadline?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    slaBreach?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    closedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    department?: AdminDepartmentUpdateOneWithoutCasesNestedInput
    assignedTo?: AdminUpdateOneWithoutAssignedCasesNestedInput
    createdBy?: AdminUpdateOneRequiredWithoutCreatedCasesNestedInput
    comments?: CaseCommentUpdateManyWithoutCaseNestedInput
    statusHistory?: CaseStatusHistoryUpdateManyWithoutCaseNestedInput
  }

  export type AdminCaseUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    caseNumber?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    priority?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    subjectType?: StringFieldUpdateOperationsInput | string
    subjectId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    departmentId?: NullableStringFieldUpdateOperationsInput | string | null
    assignedToId?: NullableStringFieldUpdateOperationsInput | string | null
    escalatedToId?: NullableStringFieldUpdateOperationsInput | string | null
    escalatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    escalationReason?: NullableStringFieldUpdateOperationsInput | string | null
    resolutionNotes?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    slaDeadline?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    slaBreach?: BoolFieldUpdateOperationsInput | boolean
    createdById?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    closedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    comments?: CaseCommentUncheckedUpdateManyWithoutCaseNestedInput
    statusHistory?: CaseStatusHistoryUncheckedUpdateManyWithoutCaseNestedInput
  }

  export type AdminCaseCreateManyInput = {
    id: string
    caseNumber: string
    type: string
    priority?: string
    status?: string
    subjectType: string
    subjectId: string
    title: string
    description: string
    departmentId?: string | null
    assignedToId?: string | null
    escalatedToId?: string | null
    escalatedAt?: Date | string | null
    escalationReason?: string | null
    resolutionNotes?: string | null
    resolvedAt?: Date | string | null
    slaDeadline?: Date | string | null
    slaBreach?: boolean
    createdById: string
    createdAt?: Date | string
    updatedAt?: Date | string
    closedAt?: Date | string | null
    version?: number
  }

  export type AdminCaseUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    caseNumber?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    priority?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    subjectType?: StringFieldUpdateOperationsInput | string
    subjectId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    escalatedToId?: NullableStringFieldUpdateOperationsInput | string | null
    escalatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    escalationReason?: NullableStringFieldUpdateOperationsInput | string | null
    resolutionNotes?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    slaDeadline?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    slaBreach?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    closedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
  }

  export type AdminCaseUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    caseNumber?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    priority?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    subjectType?: StringFieldUpdateOperationsInput | string
    subjectId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    departmentId?: NullableStringFieldUpdateOperationsInput | string | null
    assignedToId?: NullableStringFieldUpdateOperationsInput | string | null
    escalatedToId?: NullableStringFieldUpdateOperationsInput | string | null
    escalatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    escalationReason?: NullableStringFieldUpdateOperationsInput | string | null
    resolutionNotes?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    slaDeadline?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    slaBreach?: BoolFieldUpdateOperationsInput | boolean
    createdById?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    closedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
  }

  export type CaseCommentCreateInput = {
    id: string
    content: string
    isInternal?: boolean
    attachments?: NullableJsonNullValueInput | InputJsonValue
    authorId: string
    authorName: string
    createdAt?: Date | string
    case: AdminCaseCreateNestedOneWithoutCommentsInput
  }

  export type CaseCommentUncheckedCreateInput = {
    id: string
    caseId: string
    content: string
    isInternal?: boolean
    attachments?: NullableJsonNullValueInput | InputJsonValue
    authorId: string
    authorName: string
    createdAt?: Date | string
  }

  export type CaseCommentUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    isInternal?: BoolFieldUpdateOperationsInput | boolean
    attachments?: NullableJsonNullValueInput | InputJsonValue
    authorId?: StringFieldUpdateOperationsInput | string
    authorName?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    case?: AdminCaseUpdateOneRequiredWithoutCommentsNestedInput
  }

  export type CaseCommentUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    caseId?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    isInternal?: BoolFieldUpdateOperationsInput | boolean
    attachments?: NullableJsonNullValueInput | InputJsonValue
    authorId?: StringFieldUpdateOperationsInput | string
    authorName?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CaseCommentCreateManyInput = {
    id: string
    caseId: string
    content: string
    isInternal?: boolean
    attachments?: NullableJsonNullValueInput | InputJsonValue
    authorId: string
    authorName: string
    createdAt?: Date | string
  }

  export type CaseCommentUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    isInternal?: BoolFieldUpdateOperationsInput | boolean
    attachments?: NullableJsonNullValueInput | InputJsonValue
    authorId?: StringFieldUpdateOperationsInput | string
    authorName?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CaseCommentUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    caseId?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    isInternal?: BoolFieldUpdateOperationsInput | boolean
    attachments?: NullableJsonNullValueInput | InputJsonValue
    authorId?: StringFieldUpdateOperationsInput | string
    authorName?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CaseStatusHistoryCreateInput = {
    id: string
    previousStatus?: string | null
    newStatus: string
    changedBy: string
    reason?: string | null
    createdAt?: Date | string
    case: AdminCaseCreateNestedOneWithoutStatusHistoryInput
  }

  export type CaseStatusHistoryUncheckedCreateInput = {
    id: string
    caseId: string
    previousStatus?: string | null
    newStatus: string
    changedBy: string
    reason?: string | null
    createdAt?: Date | string
  }

  export type CaseStatusHistoryUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    previousStatus?: NullableStringFieldUpdateOperationsInput | string | null
    newStatus?: StringFieldUpdateOperationsInput | string
    changedBy?: StringFieldUpdateOperationsInput | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    case?: AdminCaseUpdateOneRequiredWithoutStatusHistoryNestedInput
  }

  export type CaseStatusHistoryUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    caseId?: StringFieldUpdateOperationsInput | string
    previousStatus?: NullableStringFieldUpdateOperationsInput | string | null
    newStatus?: StringFieldUpdateOperationsInput | string
    changedBy?: StringFieldUpdateOperationsInput | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CaseStatusHistoryCreateManyInput = {
    id: string
    caseId: string
    previousStatus?: string | null
    newStatus: string
    changedBy: string
    reason?: string | null
    createdAt?: Date | string
  }

  export type CaseStatusHistoryUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    previousStatus?: NullableStringFieldUpdateOperationsInput | string | null
    newStatus?: StringFieldUpdateOperationsInput | string
    changedBy?: StringFieldUpdateOperationsInput | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CaseStatusHistoryUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    caseId?: StringFieldUpdateOperationsInput | string
    previousStatus?: NullableStringFieldUpdateOperationsInput | string | null
    newStatus?: StringFieldUpdateOperationsInput | string
    changedBy?: StringFieldUpdateOperationsInput | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AdminActionCreateInput = {
    id: string
    actionType: string
    targetType: string
    targetId: string
    reason?: string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    ipAddress?: string | null
    userAgent?: string | null
    success?: boolean
    errorMessage?: string | null
    createdAt?: Date | string
    admin: AdminCreateNestedOneWithoutActionsInput
  }

  export type AdminActionUncheckedCreateInput = {
    id: string
    adminId: string
    actionType: string
    targetType: string
    targetId: string
    reason?: string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    ipAddress?: string | null
    userAgent?: string | null
    success?: boolean
    errorMessage?: string | null
    createdAt?: Date | string
  }

  export type AdminActionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    actionType?: StringFieldUpdateOperationsInput | string
    targetType?: StringFieldUpdateOperationsInput | string
    targetId?: StringFieldUpdateOperationsInput | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    success?: BoolFieldUpdateOperationsInput | boolean
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    admin?: AdminUpdateOneRequiredWithoutActionsNestedInput
  }

  export type AdminActionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    adminId?: StringFieldUpdateOperationsInput | string
    actionType?: StringFieldUpdateOperationsInput | string
    targetType?: StringFieldUpdateOperationsInput | string
    targetId?: StringFieldUpdateOperationsInput | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    success?: BoolFieldUpdateOperationsInput | boolean
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AdminActionCreateManyInput = {
    id: string
    adminId: string
    actionType: string
    targetType: string
    targetId: string
    reason?: string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    ipAddress?: string | null
    userAgent?: string | null
    success?: boolean
    errorMessage?: string | null
    createdAt?: Date | string
  }

  export type AdminActionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    actionType?: StringFieldUpdateOperationsInput | string
    targetType?: StringFieldUpdateOperationsInput | string
    targetId?: StringFieldUpdateOperationsInput | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    success?: BoolFieldUpdateOperationsInput | boolean
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AdminActionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    adminId?: StringFieldUpdateOperationsInput | string
    actionType?: StringFieldUpdateOperationsInput | string
    targetType?: StringFieldUpdateOperationsInput | string
    targetId?: StringFieldUpdateOperationsInput | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    success?: BoolFieldUpdateOperationsInput | boolean
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SystemConfigCreateInput = {
    id: string
    key: string
    country?: string | null
    description?: string | null
    valueType: string
    valueAmountCents?: bigint | number | null
    valueInt?: number | null
    valueBoolean?: boolean | null
    valueJson?: NullableJsonNullValueInput | InputJsonValue
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    version?: number
  }

  export type SystemConfigUncheckedCreateInput = {
    id: string
    key: string
    country?: string | null
    description?: string | null
    valueType: string
    valueAmountCents?: bigint | number | null
    valueInt?: number | null
    valueBoolean?: boolean | null
    valueJson?: NullableJsonNullValueInput | InputJsonValue
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    version?: number
  }

  export type SystemConfigUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    key?: StringFieldUpdateOperationsInput | string
    country?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    valueType?: StringFieldUpdateOperationsInput | string
    valueAmountCents?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    valueInt?: NullableIntFieldUpdateOperationsInput | number | null
    valueBoolean?: NullableBoolFieldUpdateOperationsInput | boolean | null
    valueJson?: NullableJsonNullValueInput | InputJsonValue
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    version?: IntFieldUpdateOperationsInput | number
  }

  export type SystemConfigUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    key?: StringFieldUpdateOperationsInput | string
    country?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    valueType?: StringFieldUpdateOperationsInput | string
    valueAmountCents?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    valueInt?: NullableIntFieldUpdateOperationsInput | number | null
    valueBoolean?: NullableBoolFieldUpdateOperationsInput | boolean | null
    valueJson?: NullableJsonNullValueInput | InputJsonValue
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    version?: IntFieldUpdateOperationsInput | number
  }

  export type SystemConfigCreateManyInput = {
    id: string
    key: string
    country?: string | null
    description?: string | null
    valueType: string
    valueAmountCents?: bigint | number | null
    valueInt?: number | null
    valueBoolean?: boolean | null
    valueJson?: NullableJsonNullValueInput | InputJsonValue
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    version?: number
  }

  export type SystemConfigUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    key?: StringFieldUpdateOperationsInput | string
    country?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    valueType?: StringFieldUpdateOperationsInput | string
    valueAmountCents?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    valueInt?: NullableIntFieldUpdateOperationsInput | number | null
    valueBoolean?: NullableBoolFieldUpdateOperationsInput | boolean | null
    valueJson?: NullableJsonNullValueInput | InputJsonValue
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    version?: IntFieldUpdateOperationsInput | number
  }

  export type SystemConfigUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    key?: StringFieldUpdateOperationsInput | string
    country?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    valueType?: StringFieldUpdateOperationsInput | string
    valueAmountCents?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    valueInt?: NullableIntFieldUpdateOperationsInput | number | null
    valueBoolean?: NullableBoolFieldUpdateOperationsInput | boolean | null
    valueJson?: NullableJsonNullValueInput | InputJsonValue
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    version?: IntFieldUpdateOperationsInput | number
  }

  export type LegalDocumentCreateInput = {
    id: string
    title: string
    type: string
    content: string
    version: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LegalDocumentUncheckedCreateInput = {
    id: string
    title: string
    type: string
    content: string
    version: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LegalDocumentUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    version?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LegalDocumentUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    version?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LegalDocumentCreateManyInput = {
    id: string
    title: string
    type: string
    content: string
    version: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LegalDocumentUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    version?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LegalDocumentUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    version?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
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

  export type StringNullableListFilter<$PrismaModel = never> = {
    equals?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    has?: string | StringFieldRefInput<$PrismaModel> | null
    hasEvery?: string[] | ListStringFieldRefInput<$PrismaModel>
    hasSome?: string[] | ListStringFieldRefInput<$PrismaModel>
    isEmpty?: boolean
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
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

  export type AdminDepartmentNullableRelationFilter = {
    is?: AdminDepartmentWhereInput | null
    isNot?: AdminDepartmentWhereInput | null
  }

  export type AdminNullableRelationFilter = {
    is?: AdminWhereInput | null
    isNot?: AdminWhereInput | null
  }

  export type AdminListRelationFilter = {
    every?: AdminWhereInput
    some?: AdminWhereInput
    none?: AdminWhereInput
  }

  export type AdminCaseListRelationFilter = {
    every?: AdminCaseWhereInput
    some?: AdminCaseWhereInput
    none?: AdminCaseWhereInput
  }

  export type AdminActionListRelationFilter = {
    every?: AdminActionWhereInput
    some?: AdminActionWhereInput
    none?: AdminActionWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type AdminOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AdminCaseOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AdminActionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AdminCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    displayName?: SortOrder
    avatarUrl?: SortOrder
    role?: SortOrder
    permissions?: SortOrder
    departmentId?: SortOrder
    reportsToId?: SortOrder
    isActive?: SortOrder
    lastActiveAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deactivatedAt?: SortOrder
    deactivatedBy?: SortOrder
    version?: SortOrder
  }

  export type AdminAvgOrderByAggregateInput = {
    version?: SortOrder
  }

  export type AdminMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    displayName?: SortOrder
    avatarUrl?: SortOrder
    role?: SortOrder
    departmentId?: SortOrder
    reportsToId?: SortOrder
    isActive?: SortOrder
    lastActiveAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deactivatedAt?: SortOrder
    deactivatedBy?: SortOrder
    version?: SortOrder
  }

  export type AdminMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    displayName?: SortOrder
    avatarUrl?: SortOrder
    role?: SortOrder
    departmentId?: SortOrder
    reportsToId?: SortOrder
    isActive?: SortOrder
    lastActiveAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deactivatedAt?: SortOrder
    deactivatedBy?: SortOrder
    version?: SortOrder
  }

  export type AdminSumOrderByAggregateInput = {
    version?: SortOrder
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

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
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

  export type AdminDepartmentCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    escalationTimeoutMinutes?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    version?: SortOrder
  }

  export type AdminDepartmentAvgOrderByAggregateInput = {
    escalationTimeoutMinutes?: SortOrder
    version?: SortOrder
  }

  export type AdminDepartmentMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    escalationTimeoutMinutes?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    version?: SortOrder
  }

  export type AdminDepartmentMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    escalationTimeoutMinutes?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    version?: SortOrder
  }

  export type AdminDepartmentSumOrderByAggregateInput = {
    escalationTimeoutMinutes?: SortOrder
    version?: SortOrder
  }

  export type AdminRelationFilter = {
    is?: AdminWhereInput
    isNot?: AdminWhereInput
  }

  export type CaseCommentListRelationFilter = {
    every?: CaseCommentWhereInput
    some?: CaseCommentWhereInput
    none?: CaseCommentWhereInput
  }

  export type CaseStatusHistoryListRelationFilter = {
    every?: CaseStatusHistoryWhereInput
    some?: CaseStatusHistoryWhereInput
    none?: CaseStatusHistoryWhereInput
  }

  export type CaseCommentOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CaseStatusHistoryOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AdminCaseCountOrderByAggregateInput = {
    id?: SortOrder
    caseNumber?: SortOrder
    type?: SortOrder
    priority?: SortOrder
    status?: SortOrder
    subjectType?: SortOrder
    subjectId?: SortOrder
    title?: SortOrder
    description?: SortOrder
    departmentId?: SortOrder
    assignedToId?: SortOrder
    escalatedToId?: SortOrder
    escalatedAt?: SortOrder
    escalationReason?: SortOrder
    resolutionNotes?: SortOrder
    resolvedAt?: SortOrder
    slaDeadline?: SortOrder
    slaBreach?: SortOrder
    createdById?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    closedAt?: SortOrder
    version?: SortOrder
  }

  export type AdminCaseAvgOrderByAggregateInput = {
    version?: SortOrder
  }

  export type AdminCaseMaxOrderByAggregateInput = {
    id?: SortOrder
    caseNumber?: SortOrder
    type?: SortOrder
    priority?: SortOrder
    status?: SortOrder
    subjectType?: SortOrder
    subjectId?: SortOrder
    title?: SortOrder
    description?: SortOrder
    departmentId?: SortOrder
    assignedToId?: SortOrder
    escalatedToId?: SortOrder
    escalatedAt?: SortOrder
    escalationReason?: SortOrder
    resolutionNotes?: SortOrder
    resolvedAt?: SortOrder
    slaDeadline?: SortOrder
    slaBreach?: SortOrder
    createdById?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    closedAt?: SortOrder
    version?: SortOrder
  }

  export type AdminCaseMinOrderByAggregateInput = {
    id?: SortOrder
    caseNumber?: SortOrder
    type?: SortOrder
    priority?: SortOrder
    status?: SortOrder
    subjectType?: SortOrder
    subjectId?: SortOrder
    title?: SortOrder
    description?: SortOrder
    departmentId?: SortOrder
    assignedToId?: SortOrder
    escalatedToId?: SortOrder
    escalatedAt?: SortOrder
    escalationReason?: SortOrder
    resolutionNotes?: SortOrder
    resolvedAt?: SortOrder
    slaDeadline?: SortOrder
    slaBreach?: SortOrder
    createdById?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    closedAt?: SortOrder
    version?: SortOrder
  }

  export type AdminCaseSumOrderByAggregateInput = {
    version?: SortOrder
  }
  export type JsonNullableFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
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

  export type AdminCaseRelationFilter = {
    is?: AdminCaseWhereInput
    isNot?: AdminCaseWhereInput
  }

  export type CaseCommentCountOrderByAggregateInput = {
    id?: SortOrder
    caseId?: SortOrder
    content?: SortOrder
    isInternal?: SortOrder
    attachments?: SortOrder
    authorId?: SortOrder
    authorName?: SortOrder
    createdAt?: SortOrder
  }

  export type CaseCommentMaxOrderByAggregateInput = {
    id?: SortOrder
    caseId?: SortOrder
    content?: SortOrder
    isInternal?: SortOrder
    authorId?: SortOrder
    authorName?: SortOrder
    createdAt?: SortOrder
  }

  export type CaseCommentMinOrderByAggregateInput = {
    id?: SortOrder
    caseId?: SortOrder
    content?: SortOrder
    isInternal?: SortOrder
    authorId?: SortOrder
    authorName?: SortOrder
    createdAt?: SortOrder
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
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
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type CaseStatusHistoryCountOrderByAggregateInput = {
    id?: SortOrder
    caseId?: SortOrder
    previousStatus?: SortOrder
    newStatus?: SortOrder
    changedBy?: SortOrder
    reason?: SortOrder
    createdAt?: SortOrder
  }

  export type CaseStatusHistoryMaxOrderByAggregateInput = {
    id?: SortOrder
    caseId?: SortOrder
    previousStatus?: SortOrder
    newStatus?: SortOrder
    changedBy?: SortOrder
    reason?: SortOrder
    createdAt?: SortOrder
  }

  export type CaseStatusHistoryMinOrderByAggregateInput = {
    id?: SortOrder
    caseId?: SortOrder
    previousStatus?: SortOrder
    newStatus?: SortOrder
    changedBy?: SortOrder
    reason?: SortOrder
    createdAt?: SortOrder
  }

  export type AdminActionCountOrderByAggregateInput = {
    id?: SortOrder
    adminId?: SortOrder
    actionType?: SortOrder
    targetType?: SortOrder
    targetId?: SortOrder
    reason?: SortOrder
    metadata?: SortOrder
    ipAddress?: SortOrder
    userAgent?: SortOrder
    success?: SortOrder
    errorMessage?: SortOrder
    createdAt?: SortOrder
  }

  export type AdminActionMaxOrderByAggregateInput = {
    id?: SortOrder
    adminId?: SortOrder
    actionType?: SortOrder
    targetType?: SortOrder
    targetId?: SortOrder
    reason?: SortOrder
    ipAddress?: SortOrder
    userAgent?: SortOrder
    success?: SortOrder
    errorMessage?: SortOrder
    createdAt?: SortOrder
  }

  export type AdminActionMinOrderByAggregateInput = {
    id?: SortOrder
    adminId?: SortOrder
    actionType?: SortOrder
    targetType?: SortOrder
    targetId?: SortOrder
    reason?: SortOrder
    ipAddress?: SortOrder
    userAgent?: SortOrder
    success?: SortOrder
    errorMessage?: SortOrder
    createdAt?: SortOrder
  }

  export type BigIntNullableFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel> | null
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel> | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableFilter<$PrismaModel> | bigint | number | null
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type BoolNullableFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableFilter<$PrismaModel> | boolean | null
  }

  export type SystemConfigKeyCountryCompoundUniqueInput = {
    key: string
    country: string
  }

  export type SystemConfigCountOrderByAggregateInput = {
    id?: SortOrder
    key?: SortOrder
    country?: SortOrder
    description?: SortOrder
    valueType?: SortOrder
    valueAmountCents?: SortOrder
    valueInt?: SortOrder
    valueBoolean?: SortOrder
    valueJson?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    version?: SortOrder
  }

  export type SystemConfigAvgOrderByAggregateInput = {
    valueAmountCents?: SortOrder
    valueInt?: SortOrder
    version?: SortOrder
  }

  export type SystemConfigMaxOrderByAggregateInput = {
    id?: SortOrder
    key?: SortOrder
    country?: SortOrder
    description?: SortOrder
    valueType?: SortOrder
    valueAmountCents?: SortOrder
    valueInt?: SortOrder
    valueBoolean?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    version?: SortOrder
  }

  export type SystemConfigMinOrderByAggregateInput = {
    id?: SortOrder
    key?: SortOrder
    country?: SortOrder
    description?: SortOrder
    valueType?: SortOrder
    valueAmountCents?: SortOrder
    valueInt?: SortOrder
    valueBoolean?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    version?: SortOrder
  }

  export type SystemConfigSumOrderByAggregateInput = {
    valueAmountCents?: SortOrder
    valueInt?: SortOrder
    version?: SortOrder
  }

  export type BigIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel> | null
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel> | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableWithAggregatesFilter<$PrismaModel> | bigint | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedBigIntNullableFilter<$PrismaModel>
    _min?: NestedBigIntNullableFilter<$PrismaModel>
    _max?: NestedBigIntNullableFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type BoolNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableWithAggregatesFilter<$PrismaModel> | boolean | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedBoolNullableFilter<$PrismaModel>
    _max?: NestedBoolNullableFilter<$PrismaModel>
  }

  export type LegalDocumentCountOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    type?: SortOrder
    content?: SortOrder
    version?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LegalDocumentMaxOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    type?: SortOrder
    content?: SortOrder
    version?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LegalDocumentMinOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    type?: SortOrder
    content?: SortOrder
    version?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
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

  export type AdminCreatepermissionsInput = {
    set: string[]
  }

  export type AdminDepartmentCreateNestedOneWithoutAdminsInput = {
    create?: XOR<AdminDepartmentCreateWithoutAdminsInput, AdminDepartmentUncheckedCreateWithoutAdminsInput>
    connectOrCreate?: AdminDepartmentCreateOrConnectWithoutAdminsInput
    connect?: AdminDepartmentWhereUniqueInput
  }

  export type AdminCreateNestedOneWithoutSubordinatesInput = {
    create?: XOR<AdminCreateWithoutSubordinatesInput, AdminUncheckedCreateWithoutSubordinatesInput>
    connectOrCreate?: AdminCreateOrConnectWithoutSubordinatesInput
    connect?: AdminWhereUniqueInput
  }

  export type AdminCreateNestedManyWithoutReportsToInput = {
    create?: XOR<AdminCreateWithoutReportsToInput, AdminUncheckedCreateWithoutReportsToInput> | AdminCreateWithoutReportsToInput[] | AdminUncheckedCreateWithoutReportsToInput[]
    connectOrCreate?: AdminCreateOrConnectWithoutReportsToInput | AdminCreateOrConnectWithoutReportsToInput[]
    createMany?: AdminCreateManyReportsToInputEnvelope
    connect?: AdminWhereUniqueInput | AdminWhereUniqueInput[]
  }

  export type AdminCaseCreateNestedManyWithoutAssignedToInput = {
    create?: XOR<AdminCaseCreateWithoutAssignedToInput, AdminCaseUncheckedCreateWithoutAssignedToInput> | AdminCaseCreateWithoutAssignedToInput[] | AdminCaseUncheckedCreateWithoutAssignedToInput[]
    connectOrCreate?: AdminCaseCreateOrConnectWithoutAssignedToInput | AdminCaseCreateOrConnectWithoutAssignedToInput[]
    createMany?: AdminCaseCreateManyAssignedToInputEnvelope
    connect?: AdminCaseWhereUniqueInput | AdminCaseWhereUniqueInput[]
  }

  export type AdminCaseCreateNestedManyWithoutCreatedByInput = {
    create?: XOR<AdminCaseCreateWithoutCreatedByInput, AdminCaseUncheckedCreateWithoutCreatedByInput> | AdminCaseCreateWithoutCreatedByInput[] | AdminCaseUncheckedCreateWithoutCreatedByInput[]
    connectOrCreate?: AdminCaseCreateOrConnectWithoutCreatedByInput | AdminCaseCreateOrConnectWithoutCreatedByInput[]
    createMany?: AdminCaseCreateManyCreatedByInputEnvelope
    connect?: AdminCaseWhereUniqueInput | AdminCaseWhereUniqueInput[]
  }

  export type AdminActionCreateNestedManyWithoutAdminInput = {
    create?: XOR<AdminActionCreateWithoutAdminInput, AdminActionUncheckedCreateWithoutAdminInput> | AdminActionCreateWithoutAdminInput[] | AdminActionUncheckedCreateWithoutAdminInput[]
    connectOrCreate?: AdminActionCreateOrConnectWithoutAdminInput | AdminActionCreateOrConnectWithoutAdminInput[]
    createMany?: AdminActionCreateManyAdminInputEnvelope
    connect?: AdminActionWhereUniqueInput | AdminActionWhereUniqueInput[]
  }

  export type AdminUncheckedCreateNestedManyWithoutReportsToInput = {
    create?: XOR<AdminCreateWithoutReportsToInput, AdminUncheckedCreateWithoutReportsToInput> | AdminCreateWithoutReportsToInput[] | AdminUncheckedCreateWithoutReportsToInput[]
    connectOrCreate?: AdminCreateOrConnectWithoutReportsToInput | AdminCreateOrConnectWithoutReportsToInput[]
    createMany?: AdminCreateManyReportsToInputEnvelope
    connect?: AdminWhereUniqueInput | AdminWhereUniqueInput[]
  }

  export type AdminCaseUncheckedCreateNestedManyWithoutAssignedToInput = {
    create?: XOR<AdminCaseCreateWithoutAssignedToInput, AdminCaseUncheckedCreateWithoutAssignedToInput> | AdminCaseCreateWithoutAssignedToInput[] | AdminCaseUncheckedCreateWithoutAssignedToInput[]
    connectOrCreate?: AdminCaseCreateOrConnectWithoutAssignedToInput | AdminCaseCreateOrConnectWithoutAssignedToInput[]
    createMany?: AdminCaseCreateManyAssignedToInputEnvelope
    connect?: AdminCaseWhereUniqueInput | AdminCaseWhereUniqueInput[]
  }

  export type AdminCaseUncheckedCreateNestedManyWithoutCreatedByInput = {
    create?: XOR<AdminCaseCreateWithoutCreatedByInput, AdminCaseUncheckedCreateWithoutCreatedByInput> | AdminCaseCreateWithoutCreatedByInput[] | AdminCaseUncheckedCreateWithoutCreatedByInput[]
    connectOrCreate?: AdminCaseCreateOrConnectWithoutCreatedByInput | AdminCaseCreateOrConnectWithoutCreatedByInput[]
    createMany?: AdminCaseCreateManyCreatedByInputEnvelope
    connect?: AdminCaseWhereUniqueInput | AdminCaseWhereUniqueInput[]
  }

  export type AdminActionUncheckedCreateNestedManyWithoutAdminInput = {
    create?: XOR<AdminActionCreateWithoutAdminInput, AdminActionUncheckedCreateWithoutAdminInput> | AdminActionCreateWithoutAdminInput[] | AdminActionUncheckedCreateWithoutAdminInput[]
    connectOrCreate?: AdminActionCreateOrConnectWithoutAdminInput | AdminActionCreateOrConnectWithoutAdminInput[]
    createMany?: AdminActionCreateManyAdminInputEnvelope
    connect?: AdminActionWhereUniqueInput | AdminActionWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type AdminUpdatepermissionsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type AdminDepartmentUpdateOneWithoutAdminsNestedInput = {
    create?: XOR<AdminDepartmentCreateWithoutAdminsInput, AdminDepartmentUncheckedCreateWithoutAdminsInput>
    connectOrCreate?: AdminDepartmentCreateOrConnectWithoutAdminsInput
    upsert?: AdminDepartmentUpsertWithoutAdminsInput
    disconnect?: AdminDepartmentWhereInput | boolean
    delete?: AdminDepartmentWhereInput | boolean
    connect?: AdminDepartmentWhereUniqueInput
    update?: XOR<XOR<AdminDepartmentUpdateToOneWithWhereWithoutAdminsInput, AdminDepartmentUpdateWithoutAdminsInput>, AdminDepartmentUncheckedUpdateWithoutAdminsInput>
  }

  export type AdminUpdateOneWithoutSubordinatesNestedInput = {
    create?: XOR<AdminCreateWithoutSubordinatesInput, AdminUncheckedCreateWithoutSubordinatesInput>
    connectOrCreate?: AdminCreateOrConnectWithoutSubordinatesInput
    upsert?: AdminUpsertWithoutSubordinatesInput
    disconnect?: AdminWhereInput | boolean
    delete?: AdminWhereInput | boolean
    connect?: AdminWhereUniqueInput
    update?: XOR<XOR<AdminUpdateToOneWithWhereWithoutSubordinatesInput, AdminUpdateWithoutSubordinatesInput>, AdminUncheckedUpdateWithoutSubordinatesInput>
  }

  export type AdminUpdateManyWithoutReportsToNestedInput = {
    create?: XOR<AdminCreateWithoutReportsToInput, AdminUncheckedCreateWithoutReportsToInput> | AdminCreateWithoutReportsToInput[] | AdminUncheckedCreateWithoutReportsToInput[]
    connectOrCreate?: AdminCreateOrConnectWithoutReportsToInput | AdminCreateOrConnectWithoutReportsToInput[]
    upsert?: AdminUpsertWithWhereUniqueWithoutReportsToInput | AdminUpsertWithWhereUniqueWithoutReportsToInput[]
    createMany?: AdminCreateManyReportsToInputEnvelope
    set?: AdminWhereUniqueInput | AdminWhereUniqueInput[]
    disconnect?: AdminWhereUniqueInput | AdminWhereUniqueInput[]
    delete?: AdminWhereUniqueInput | AdminWhereUniqueInput[]
    connect?: AdminWhereUniqueInput | AdminWhereUniqueInput[]
    update?: AdminUpdateWithWhereUniqueWithoutReportsToInput | AdminUpdateWithWhereUniqueWithoutReportsToInput[]
    updateMany?: AdminUpdateManyWithWhereWithoutReportsToInput | AdminUpdateManyWithWhereWithoutReportsToInput[]
    deleteMany?: AdminScalarWhereInput | AdminScalarWhereInput[]
  }

  export type AdminCaseUpdateManyWithoutAssignedToNestedInput = {
    create?: XOR<AdminCaseCreateWithoutAssignedToInput, AdminCaseUncheckedCreateWithoutAssignedToInput> | AdminCaseCreateWithoutAssignedToInput[] | AdminCaseUncheckedCreateWithoutAssignedToInput[]
    connectOrCreate?: AdminCaseCreateOrConnectWithoutAssignedToInput | AdminCaseCreateOrConnectWithoutAssignedToInput[]
    upsert?: AdminCaseUpsertWithWhereUniqueWithoutAssignedToInput | AdminCaseUpsertWithWhereUniqueWithoutAssignedToInput[]
    createMany?: AdminCaseCreateManyAssignedToInputEnvelope
    set?: AdminCaseWhereUniqueInput | AdminCaseWhereUniqueInput[]
    disconnect?: AdminCaseWhereUniqueInput | AdminCaseWhereUniqueInput[]
    delete?: AdminCaseWhereUniqueInput | AdminCaseWhereUniqueInput[]
    connect?: AdminCaseWhereUniqueInput | AdminCaseWhereUniqueInput[]
    update?: AdminCaseUpdateWithWhereUniqueWithoutAssignedToInput | AdminCaseUpdateWithWhereUniqueWithoutAssignedToInput[]
    updateMany?: AdminCaseUpdateManyWithWhereWithoutAssignedToInput | AdminCaseUpdateManyWithWhereWithoutAssignedToInput[]
    deleteMany?: AdminCaseScalarWhereInput | AdminCaseScalarWhereInput[]
  }

  export type AdminCaseUpdateManyWithoutCreatedByNestedInput = {
    create?: XOR<AdminCaseCreateWithoutCreatedByInput, AdminCaseUncheckedCreateWithoutCreatedByInput> | AdminCaseCreateWithoutCreatedByInput[] | AdminCaseUncheckedCreateWithoutCreatedByInput[]
    connectOrCreate?: AdminCaseCreateOrConnectWithoutCreatedByInput | AdminCaseCreateOrConnectWithoutCreatedByInput[]
    upsert?: AdminCaseUpsertWithWhereUniqueWithoutCreatedByInput | AdminCaseUpsertWithWhereUniqueWithoutCreatedByInput[]
    createMany?: AdminCaseCreateManyCreatedByInputEnvelope
    set?: AdminCaseWhereUniqueInput | AdminCaseWhereUniqueInput[]
    disconnect?: AdminCaseWhereUniqueInput | AdminCaseWhereUniqueInput[]
    delete?: AdminCaseWhereUniqueInput | AdminCaseWhereUniqueInput[]
    connect?: AdminCaseWhereUniqueInput | AdminCaseWhereUniqueInput[]
    update?: AdminCaseUpdateWithWhereUniqueWithoutCreatedByInput | AdminCaseUpdateWithWhereUniqueWithoutCreatedByInput[]
    updateMany?: AdminCaseUpdateManyWithWhereWithoutCreatedByInput | AdminCaseUpdateManyWithWhereWithoutCreatedByInput[]
    deleteMany?: AdminCaseScalarWhereInput | AdminCaseScalarWhereInput[]
  }

  export type AdminActionUpdateManyWithoutAdminNestedInput = {
    create?: XOR<AdminActionCreateWithoutAdminInput, AdminActionUncheckedCreateWithoutAdminInput> | AdminActionCreateWithoutAdminInput[] | AdminActionUncheckedCreateWithoutAdminInput[]
    connectOrCreate?: AdminActionCreateOrConnectWithoutAdminInput | AdminActionCreateOrConnectWithoutAdminInput[]
    upsert?: AdminActionUpsertWithWhereUniqueWithoutAdminInput | AdminActionUpsertWithWhereUniqueWithoutAdminInput[]
    createMany?: AdminActionCreateManyAdminInputEnvelope
    set?: AdminActionWhereUniqueInput | AdminActionWhereUniqueInput[]
    disconnect?: AdminActionWhereUniqueInput | AdminActionWhereUniqueInput[]
    delete?: AdminActionWhereUniqueInput | AdminActionWhereUniqueInput[]
    connect?: AdminActionWhereUniqueInput | AdminActionWhereUniqueInput[]
    update?: AdminActionUpdateWithWhereUniqueWithoutAdminInput | AdminActionUpdateWithWhereUniqueWithoutAdminInput[]
    updateMany?: AdminActionUpdateManyWithWhereWithoutAdminInput | AdminActionUpdateManyWithWhereWithoutAdminInput[]
    deleteMany?: AdminActionScalarWhereInput | AdminActionScalarWhereInput[]
  }

  export type AdminUncheckedUpdateManyWithoutReportsToNestedInput = {
    create?: XOR<AdminCreateWithoutReportsToInput, AdminUncheckedCreateWithoutReportsToInput> | AdminCreateWithoutReportsToInput[] | AdminUncheckedCreateWithoutReportsToInput[]
    connectOrCreate?: AdminCreateOrConnectWithoutReportsToInput | AdminCreateOrConnectWithoutReportsToInput[]
    upsert?: AdminUpsertWithWhereUniqueWithoutReportsToInput | AdminUpsertWithWhereUniqueWithoutReportsToInput[]
    createMany?: AdminCreateManyReportsToInputEnvelope
    set?: AdminWhereUniqueInput | AdminWhereUniqueInput[]
    disconnect?: AdminWhereUniqueInput | AdminWhereUniqueInput[]
    delete?: AdminWhereUniqueInput | AdminWhereUniqueInput[]
    connect?: AdminWhereUniqueInput | AdminWhereUniqueInput[]
    update?: AdminUpdateWithWhereUniqueWithoutReportsToInput | AdminUpdateWithWhereUniqueWithoutReportsToInput[]
    updateMany?: AdminUpdateManyWithWhereWithoutReportsToInput | AdminUpdateManyWithWhereWithoutReportsToInput[]
    deleteMany?: AdminScalarWhereInput | AdminScalarWhereInput[]
  }

  export type AdminCaseUncheckedUpdateManyWithoutAssignedToNestedInput = {
    create?: XOR<AdminCaseCreateWithoutAssignedToInput, AdminCaseUncheckedCreateWithoutAssignedToInput> | AdminCaseCreateWithoutAssignedToInput[] | AdminCaseUncheckedCreateWithoutAssignedToInput[]
    connectOrCreate?: AdminCaseCreateOrConnectWithoutAssignedToInput | AdminCaseCreateOrConnectWithoutAssignedToInput[]
    upsert?: AdminCaseUpsertWithWhereUniqueWithoutAssignedToInput | AdminCaseUpsertWithWhereUniqueWithoutAssignedToInput[]
    createMany?: AdminCaseCreateManyAssignedToInputEnvelope
    set?: AdminCaseWhereUniqueInput | AdminCaseWhereUniqueInput[]
    disconnect?: AdminCaseWhereUniqueInput | AdminCaseWhereUniqueInput[]
    delete?: AdminCaseWhereUniqueInput | AdminCaseWhereUniqueInput[]
    connect?: AdminCaseWhereUniqueInput | AdminCaseWhereUniqueInput[]
    update?: AdminCaseUpdateWithWhereUniqueWithoutAssignedToInput | AdminCaseUpdateWithWhereUniqueWithoutAssignedToInput[]
    updateMany?: AdminCaseUpdateManyWithWhereWithoutAssignedToInput | AdminCaseUpdateManyWithWhereWithoutAssignedToInput[]
    deleteMany?: AdminCaseScalarWhereInput | AdminCaseScalarWhereInput[]
  }

  export type AdminCaseUncheckedUpdateManyWithoutCreatedByNestedInput = {
    create?: XOR<AdminCaseCreateWithoutCreatedByInput, AdminCaseUncheckedCreateWithoutCreatedByInput> | AdminCaseCreateWithoutCreatedByInput[] | AdminCaseUncheckedCreateWithoutCreatedByInput[]
    connectOrCreate?: AdminCaseCreateOrConnectWithoutCreatedByInput | AdminCaseCreateOrConnectWithoutCreatedByInput[]
    upsert?: AdminCaseUpsertWithWhereUniqueWithoutCreatedByInput | AdminCaseUpsertWithWhereUniqueWithoutCreatedByInput[]
    createMany?: AdminCaseCreateManyCreatedByInputEnvelope
    set?: AdminCaseWhereUniqueInput | AdminCaseWhereUniqueInput[]
    disconnect?: AdminCaseWhereUniqueInput | AdminCaseWhereUniqueInput[]
    delete?: AdminCaseWhereUniqueInput | AdminCaseWhereUniqueInput[]
    connect?: AdminCaseWhereUniqueInput | AdminCaseWhereUniqueInput[]
    update?: AdminCaseUpdateWithWhereUniqueWithoutCreatedByInput | AdminCaseUpdateWithWhereUniqueWithoutCreatedByInput[]
    updateMany?: AdminCaseUpdateManyWithWhereWithoutCreatedByInput | AdminCaseUpdateManyWithWhereWithoutCreatedByInput[]
    deleteMany?: AdminCaseScalarWhereInput | AdminCaseScalarWhereInput[]
  }

  export type AdminActionUncheckedUpdateManyWithoutAdminNestedInput = {
    create?: XOR<AdminActionCreateWithoutAdminInput, AdminActionUncheckedCreateWithoutAdminInput> | AdminActionCreateWithoutAdminInput[] | AdminActionUncheckedCreateWithoutAdminInput[]
    connectOrCreate?: AdminActionCreateOrConnectWithoutAdminInput | AdminActionCreateOrConnectWithoutAdminInput[]
    upsert?: AdminActionUpsertWithWhereUniqueWithoutAdminInput | AdminActionUpsertWithWhereUniqueWithoutAdminInput[]
    createMany?: AdminActionCreateManyAdminInputEnvelope
    set?: AdminActionWhereUniqueInput | AdminActionWhereUniqueInput[]
    disconnect?: AdminActionWhereUniqueInput | AdminActionWhereUniqueInput[]
    delete?: AdminActionWhereUniqueInput | AdminActionWhereUniqueInput[]
    connect?: AdminActionWhereUniqueInput | AdminActionWhereUniqueInput[]
    update?: AdminActionUpdateWithWhereUniqueWithoutAdminInput | AdminActionUpdateWithWhereUniqueWithoutAdminInput[]
    updateMany?: AdminActionUpdateManyWithWhereWithoutAdminInput | AdminActionUpdateManyWithWhereWithoutAdminInput[]
    deleteMany?: AdminActionScalarWhereInput | AdminActionScalarWhereInput[]
  }

  export type AdminCreateNestedManyWithoutDepartmentInput = {
    create?: XOR<AdminCreateWithoutDepartmentInput, AdminUncheckedCreateWithoutDepartmentInput> | AdminCreateWithoutDepartmentInput[] | AdminUncheckedCreateWithoutDepartmentInput[]
    connectOrCreate?: AdminCreateOrConnectWithoutDepartmentInput | AdminCreateOrConnectWithoutDepartmentInput[]
    createMany?: AdminCreateManyDepartmentInputEnvelope
    connect?: AdminWhereUniqueInput | AdminWhereUniqueInput[]
  }

  export type AdminCaseCreateNestedManyWithoutDepartmentInput = {
    create?: XOR<AdminCaseCreateWithoutDepartmentInput, AdminCaseUncheckedCreateWithoutDepartmentInput> | AdminCaseCreateWithoutDepartmentInput[] | AdminCaseUncheckedCreateWithoutDepartmentInput[]
    connectOrCreate?: AdminCaseCreateOrConnectWithoutDepartmentInput | AdminCaseCreateOrConnectWithoutDepartmentInput[]
    createMany?: AdminCaseCreateManyDepartmentInputEnvelope
    connect?: AdminCaseWhereUniqueInput | AdminCaseWhereUniqueInput[]
  }

  export type AdminUncheckedCreateNestedManyWithoutDepartmentInput = {
    create?: XOR<AdminCreateWithoutDepartmentInput, AdminUncheckedCreateWithoutDepartmentInput> | AdminCreateWithoutDepartmentInput[] | AdminUncheckedCreateWithoutDepartmentInput[]
    connectOrCreate?: AdminCreateOrConnectWithoutDepartmentInput | AdminCreateOrConnectWithoutDepartmentInput[]
    createMany?: AdminCreateManyDepartmentInputEnvelope
    connect?: AdminWhereUniqueInput | AdminWhereUniqueInput[]
  }

  export type AdminCaseUncheckedCreateNestedManyWithoutDepartmentInput = {
    create?: XOR<AdminCaseCreateWithoutDepartmentInput, AdminCaseUncheckedCreateWithoutDepartmentInput> | AdminCaseCreateWithoutDepartmentInput[] | AdminCaseUncheckedCreateWithoutDepartmentInput[]
    connectOrCreate?: AdminCaseCreateOrConnectWithoutDepartmentInput | AdminCaseCreateOrConnectWithoutDepartmentInput[]
    createMany?: AdminCaseCreateManyDepartmentInputEnvelope
    connect?: AdminCaseWhereUniqueInput | AdminCaseWhereUniqueInput[]
  }

  export type AdminUpdateManyWithoutDepartmentNestedInput = {
    create?: XOR<AdminCreateWithoutDepartmentInput, AdminUncheckedCreateWithoutDepartmentInput> | AdminCreateWithoutDepartmentInput[] | AdminUncheckedCreateWithoutDepartmentInput[]
    connectOrCreate?: AdminCreateOrConnectWithoutDepartmentInput | AdminCreateOrConnectWithoutDepartmentInput[]
    upsert?: AdminUpsertWithWhereUniqueWithoutDepartmentInput | AdminUpsertWithWhereUniqueWithoutDepartmentInput[]
    createMany?: AdminCreateManyDepartmentInputEnvelope
    set?: AdminWhereUniqueInput | AdminWhereUniqueInput[]
    disconnect?: AdminWhereUniqueInput | AdminWhereUniqueInput[]
    delete?: AdminWhereUniqueInput | AdminWhereUniqueInput[]
    connect?: AdminWhereUniqueInput | AdminWhereUniqueInput[]
    update?: AdminUpdateWithWhereUniqueWithoutDepartmentInput | AdminUpdateWithWhereUniqueWithoutDepartmentInput[]
    updateMany?: AdminUpdateManyWithWhereWithoutDepartmentInput | AdminUpdateManyWithWhereWithoutDepartmentInput[]
    deleteMany?: AdminScalarWhereInput | AdminScalarWhereInput[]
  }

  export type AdminCaseUpdateManyWithoutDepartmentNestedInput = {
    create?: XOR<AdminCaseCreateWithoutDepartmentInput, AdminCaseUncheckedCreateWithoutDepartmentInput> | AdminCaseCreateWithoutDepartmentInput[] | AdminCaseUncheckedCreateWithoutDepartmentInput[]
    connectOrCreate?: AdminCaseCreateOrConnectWithoutDepartmentInput | AdminCaseCreateOrConnectWithoutDepartmentInput[]
    upsert?: AdminCaseUpsertWithWhereUniqueWithoutDepartmentInput | AdminCaseUpsertWithWhereUniqueWithoutDepartmentInput[]
    createMany?: AdminCaseCreateManyDepartmentInputEnvelope
    set?: AdminCaseWhereUniqueInput | AdminCaseWhereUniqueInput[]
    disconnect?: AdminCaseWhereUniqueInput | AdminCaseWhereUniqueInput[]
    delete?: AdminCaseWhereUniqueInput | AdminCaseWhereUniqueInput[]
    connect?: AdminCaseWhereUniqueInput | AdminCaseWhereUniqueInput[]
    update?: AdminCaseUpdateWithWhereUniqueWithoutDepartmentInput | AdminCaseUpdateWithWhereUniqueWithoutDepartmentInput[]
    updateMany?: AdminCaseUpdateManyWithWhereWithoutDepartmentInput | AdminCaseUpdateManyWithWhereWithoutDepartmentInput[]
    deleteMany?: AdminCaseScalarWhereInput | AdminCaseScalarWhereInput[]
  }

  export type AdminUncheckedUpdateManyWithoutDepartmentNestedInput = {
    create?: XOR<AdminCreateWithoutDepartmentInput, AdminUncheckedCreateWithoutDepartmentInput> | AdminCreateWithoutDepartmentInput[] | AdminUncheckedCreateWithoutDepartmentInput[]
    connectOrCreate?: AdminCreateOrConnectWithoutDepartmentInput | AdminCreateOrConnectWithoutDepartmentInput[]
    upsert?: AdminUpsertWithWhereUniqueWithoutDepartmentInput | AdminUpsertWithWhereUniqueWithoutDepartmentInput[]
    createMany?: AdminCreateManyDepartmentInputEnvelope
    set?: AdminWhereUniqueInput | AdminWhereUniqueInput[]
    disconnect?: AdminWhereUniqueInput | AdminWhereUniqueInput[]
    delete?: AdminWhereUniqueInput | AdminWhereUniqueInput[]
    connect?: AdminWhereUniqueInput | AdminWhereUniqueInput[]
    update?: AdminUpdateWithWhereUniqueWithoutDepartmentInput | AdminUpdateWithWhereUniqueWithoutDepartmentInput[]
    updateMany?: AdminUpdateManyWithWhereWithoutDepartmentInput | AdminUpdateManyWithWhereWithoutDepartmentInput[]
    deleteMany?: AdminScalarWhereInput | AdminScalarWhereInput[]
  }

  export type AdminCaseUncheckedUpdateManyWithoutDepartmentNestedInput = {
    create?: XOR<AdminCaseCreateWithoutDepartmentInput, AdminCaseUncheckedCreateWithoutDepartmentInput> | AdminCaseCreateWithoutDepartmentInput[] | AdminCaseUncheckedCreateWithoutDepartmentInput[]
    connectOrCreate?: AdminCaseCreateOrConnectWithoutDepartmentInput | AdminCaseCreateOrConnectWithoutDepartmentInput[]
    upsert?: AdminCaseUpsertWithWhereUniqueWithoutDepartmentInput | AdminCaseUpsertWithWhereUniqueWithoutDepartmentInput[]
    createMany?: AdminCaseCreateManyDepartmentInputEnvelope
    set?: AdminCaseWhereUniqueInput | AdminCaseWhereUniqueInput[]
    disconnect?: AdminCaseWhereUniqueInput | AdminCaseWhereUniqueInput[]
    delete?: AdminCaseWhereUniqueInput | AdminCaseWhereUniqueInput[]
    connect?: AdminCaseWhereUniqueInput | AdminCaseWhereUniqueInput[]
    update?: AdminCaseUpdateWithWhereUniqueWithoutDepartmentInput | AdminCaseUpdateWithWhereUniqueWithoutDepartmentInput[]
    updateMany?: AdminCaseUpdateManyWithWhereWithoutDepartmentInput | AdminCaseUpdateManyWithWhereWithoutDepartmentInput[]
    deleteMany?: AdminCaseScalarWhereInput | AdminCaseScalarWhereInput[]
  }

  export type AdminDepartmentCreateNestedOneWithoutCasesInput = {
    create?: XOR<AdminDepartmentCreateWithoutCasesInput, AdminDepartmentUncheckedCreateWithoutCasesInput>
    connectOrCreate?: AdminDepartmentCreateOrConnectWithoutCasesInput
    connect?: AdminDepartmentWhereUniqueInput
  }

  export type AdminCreateNestedOneWithoutAssignedCasesInput = {
    create?: XOR<AdminCreateWithoutAssignedCasesInput, AdminUncheckedCreateWithoutAssignedCasesInput>
    connectOrCreate?: AdminCreateOrConnectWithoutAssignedCasesInput
    connect?: AdminWhereUniqueInput
  }

  export type AdminCreateNestedOneWithoutCreatedCasesInput = {
    create?: XOR<AdminCreateWithoutCreatedCasesInput, AdminUncheckedCreateWithoutCreatedCasesInput>
    connectOrCreate?: AdminCreateOrConnectWithoutCreatedCasesInput
    connect?: AdminWhereUniqueInput
  }

  export type CaseCommentCreateNestedManyWithoutCaseInput = {
    create?: XOR<CaseCommentCreateWithoutCaseInput, CaseCommentUncheckedCreateWithoutCaseInput> | CaseCommentCreateWithoutCaseInput[] | CaseCommentUncheckedCreateWithoutCaseInput[]
    connectOrCreate?: CaseCommentCreateOrConnectWithoutCaseInput | CaseCommentCreateOrConnectWithoutCaseInput[]
    createMany?: CaseCommentCreateManyCaseInputEnvelope
    connect?: CaseCommentWhereUniqueInput | CaseCommentWhereUniqueInput[]
  }

  export type CaseStatusHistoryCreateNestedManyWithoutCaseInput = {
    create?: XOR<CaseStatusHistoryCreateWithoutCaseInput, CaseStatusHistoryUncheckedCreateWithoutCaseInput> | CaseStatusHistoryCreateWithoutCaseInput[] | CaseStatusHistoryUncheckedCreateWithoutCaseInput[]
    connectOrCreate?: CaseStatusHistoryCreateOrConnectWithoutCaseInput | CaseStatusHistoryCreateOrConnectWithoutCaseInput[]
    createMany?: CaseStatusHistoryCreateManyCaseInputEnvelope
    connect?: CaseStatusHistoryWhereUniqueInput | CaseStatusHistoryWhereUniqueInput[]
  }

  export type CaseCommentUncheckedCreateNestedManyWithoutCaseInput = {
    create?: XOR<CaseCommentCreateWithoutCaseInput, CaseCommentUncheckedCreateWithoutCaseInput> | CaseCommentCreateWithoutCaseInput[] | CaseCommentUncheckedCreateWithoutCaseInput[]
    connectOrCreate?: CaseCommentCreateOrConnectWithoutCaseInput | CaseCommentCreateOrConnectWithoutCaseInput[]
    createMany?: CaseCommentCreateManyCaseInputEnvelope
    connect?: CaseCommentWhereUniqueInput | CaseCommentWhereUniqueInput[]
  }

  export type CaseStatusHistoryUncheckedCreateNestedManyWithoutCaseInput = {
    create?: XOR<CaseStatusHistoryCreateWithoutCaseInput, CaseStatusHistoryUncheckedCreateWithoutCaseInput> | CaseStatusHistoryCreateWithoutCaseInput[] | CaseStatusHistoryUncheckedCreateWithoutCaseInput[]
    connectOrCreate?: CaseStatusHistoryCreateOrConnectWithoutCaseInput | CaseStatusHistoryCreateOrConnectWithoutCaseInput[]
    createMany?: CaseStatusHistoryCreateManyCaseInputEnvelope
    connect?: CaseStatusHistoryWhereUniqueInput | CaseStatusHistoryWhereUniqueInput[]
  }

  export type AdminDepartmentUpdateOneWithoutCasesNestedInput = {
    create?: XOR<AdminDepartmentCreateWithoutCasesInput, AdminDepartmentUncheckedCreateWithoutCasesInput>
    connectOrCreate?: AdminDepartmentCreateOrConnectWithoutCasesInput
    upsert?: AdminDepartmentUpsertWithoutCasesInput
    disconnect?: AdminDepartmentWhereInput | boolean
    delete?: AdminDepartmentWhereInput | boolean
    connect?: AdminDepartmentWhereUniqueInput
    update?: XOR<XOR<AdminDepartmentUpdateToOneWithWhereWithoutCasesInput, AdminDepartmentUpdateWithoutCasesInput>, AdminDepartmentUncheckedUpdateWithoutCasesInput>
  }

  export type AdminUpdateOneWithoutAssignedCasesNestedInput = {
    create?: XOR<AdminCreateWithoutAssignedCasesInput, AdminUncheckedCreateWithoutAssignedCasesInput>
    connectOrCreate?: AdminCreateOrConnectWithoutAssignedCasesInput
    upsert?: AdminUpsertWithoutAssignedCasesInput
    disconnect?: AdminWhereInput | boolean
    delete?: AdminWhereInput | boolean
    connect?: AdminWhereUniqueInput
    update?: XOR<XOR<AdminUpdateToOneWithWhereWithoutAssignedCasesInput, AdminUpdateWithoutAssignedCasesInput>, AdminUncheckedUpdateWithoutAssignedCasesInput>
  }

  export type AdminUpdateOneRequiredWithoutCreatedCasesNestedInput = {
    create?: XOR<AdminCreateWithoutCreatedCasesInput, AdminUncheckedCreateWithoutCreatedCasesInput>
    connectOrCreate?: AdminCreateOrConnectWithoutCreatedCasesInput
    upsert?: AdminUpsertWithoutCreatedCasesInput
    connect?: AdminWhereUniqueInput
    update?: XOR<XOR<AdminUpdateToOneWithWhereWithoutCreatedCasesInput, AdminUpdateWithoutCreatedCasesInput>, AdminUncheckedUpdateWithoutCreatedCasesInput>
  }

  export type CaseCommentUpdateManyWithoutCaseNestedInput = {
    create?: XOR<CaseCommentCreateWithoutCaseInput, CaseCommentUncheckedCreateWithoutCaseInput> | CaseCommentCreateWithoutCaseInput[] | CaseCommentUncheckedCreateWithoutCaseInput[]
    connectOrCreate?: CaseCommentCreateOrConnectWithoutCaseInput | CaseCommentCreateOrConnectWithoutCaseInput[]
    upsert?: CaseCommentUpsertWithWhereUniqueWithoutCaseInput | CaseCommentUpsertWithWhereUniqueWithoutCaseInput[]
    createMany?: CaseCommentCreateManyCaseInputEnvelope
    set?: CaseCommentWhereUniqueInput | CaseCommentWhereUniqueInput[]
    disconnect?: CaseCommentWhereUniqueInput | CaseCommentWhereUniqueInput[]
    delete?: CaseCommentWhereUniqueInput | CaseCommentWhereUniqueInput[]
    connect?: CaseCommentWhereUniqueInput | CaseCommentWhereUniqueInput[]
    update?: CaseCommentUpdateWithWhereUniqueWithoutCaseInput | CaseCommentUpdateWithWhereUniqueWithoutCaseInput[]
    updateMany?: CaseCommentUpdateManyWithWhereWithoutCaseInput | CaseCommentUpdateManyWithWhereWithoutCaseInput[]
    deleteMany?: CaseCommentScalarWhereInput | CaseCommentScalarWhereInput[]
  }

  export type CaseStatusHistoryUpdateManyWithoutCaseNestedInput = {
    create?: XOR<CaseStatusHistoryCreateWithoutCaseInput, CaseStatusHistoryUncheckedCreateWithoutCaseInput> | CaseStatusHistoryCreateWithoutCaseInput[] | CaseStatusHistoryUncheckedCreateWithoutCaseInput[]
    connectOrCreate?: CaseStatusHistoryCreateOrConnectWithoutCaseInput | CaseStatusHistoryCreateOrConnectWithoutCaseInput[]
    upsert?: CaseStatusHistoryUpsertWithWhereUniqueWithoutCaseInput | CaseStatusHistoryUpsertWithWhereUniqueWithoutCaseInput[]
    createMany?: CaseStatusHistoryCreateManyCaseInputEnvelope
    set?: CaseStatusHistoryWhereUniqueInput | CaseStatusHistoryWhereUniqueInput[]
    disconnect?: CaseStatusHistoryWhereUniqueInput | CaseStatusHistoryWhereUniqueInput[]
    delete?: CaseStatusHistoryWhereUniqueInput | CaseStatusHistoryWhereUniqueInput[]
    connect?: CaseStatusHistoryWhereUniqueInput | CaseStatusHistoryWhereUniqueInput[]
    update?: CaseStatusHistoryUpdateWithWhereUniqueWithoutCaseInput | CaseStatusHistoryUpdateWithWhereUniqueWithoutCaseInput[]
    updateMany?: CaseStatusHistoryUpdateManyWithWhereWithoutCaseInput | CaseStatusHistoryUpdateManyWithWhereWithoutCaseInput[]
    deleteMany?: CaseStatusHistoryScalarWhereInput | CaseStatusHistoryScalarWhereInput[]
  }

  export type CaseCommentUncheckedUpdateManyWithoutCaseNestedInput = {
    create?: XOR<CaseCommentCreateWithoutCaseInput, CaseCommentUncheckedCreateWithoutCaseInput> | CaseCommentCreateWithoutCaseInput[] | CaseCommentUncheckedCreateWithoutCaseInput[]
    connectOrCreate?: CaseCommentCreateOrConnectWithoutCaseInput | CaseCommentCreateOrConnectWithoutCaseInput[]
    upsert?: CaseCommentUpsertWithWhereUniqueWithoutCaseInput | CaseCommentUpsertWithWhereUniqueWithoutCaseInput[]
    createMany?: CaseCommentCreateManyCaseInputEnvelope
    set?: CaseCommentWhereUniqueInput | CaseCommentWhereUniqueInput[]
    disconnect?: CaseCommentWhereUniqueInput | CaseCommentWhereUniqueInput[]
    delete?: CaseCommentWhereUniqueInput | CaseCommentWhereUniqueInput[]
    connect?: CaseCommentWhereUniqueInput | CaseCommentWhereUniqueInput[]
    update?: CaseCommentUpdateWithWhereUniqueWithoutCaseInput | CaseCommentUpdateWithWhereUniqueWithoutCaseInput[]
    updateMany?: CaseCommentUpdateManyWithWhereWithoutCaseInput | CaseCommentUpdateManyWithWhereWithoutCaseInput[]
    deleteMany?: CaseCommentScalarWhereInput | CaseCommentScalarWhereInput[]
  }

  export type CaseStatusHistoryUncheckedUpdateManyWithoutCaseNestedInput = {
    create?: XOR<CaseStatusHistoryCreateWithoutCaseInput, CaseStatusHistoryUncheckedCreateWithoutCaseInput> | CaseStatusHistoryCreateWithoutCaseInput[] | CaseStatusHistoryUncheckedCreateWithoutCaseInput[]
    connectOrCreate?: CaseStatusHistoryCreateOrConnectWithoutCaseInput | CaseStatusHistoryCreateOrConnectWithoutCaseInput[]
    upsert?: CaseStatusHistoryUpsertWithWhereUniqueWithoutCaseInput | CaseStatusHistoryUpsertWithWhereUniqueWithoutCaseInput[]
    createMany?: CaseStatusHistoryCreateManyCaseInputEnvelope
    set?: CaseStatusHistoryWhereUniqueInput | CaseStatusHistoryWhereUniqueInput[]
    disconnect?: CaseStatusHistoryWhereUniqueInput | CaseStatusHistoryWhereUniqueInput[]
    delete?: CaseStatusHistoryWhereUniqueInput | CaseStatusHistoryWhereUniqueInput[]
    connect?: CaseStatusHistoryWhereUniqueInput | CaseStatusHistoryWhereUniqueInput[]
    update?: CaseStatusHistoryUpdateWithWhereUniqueWithoutCaseInput | CaseStatusHistoryUpdateWithWhereUniqueWithoutCaseInput[]
    updateMany?: CaseStatusHistoryUpdateManyWithWhereWithoutCaseInput | CaseStatusHistoryUpdateManyWithWhereWithoutCaseInput[]
    deleteMany?: CaseStatusHistoryScalarWhereInput | CaseStatusHistoryScalarWhereInput[]
  }

  export type AdminCaseCreateNestedOneWithoutCommentsInput = {
    create?: XOR<AdminCaseCreateWithoutCommentsInput, AdminCaseUncheckedCreateWithoutCommentsInput>
    connectOrCreate?: AdminCaseCreateOrConnectWithoutCommentsInput
    connect?: AdminCaseWhereUniqueInput
  }

  export type AdminCaseUpdateOneRequiredWithoutCommentsNestedInput = {
    create?: XOR<AdminCaseCreateWithoutCommentsInput, AdminCaseUncheckedCreateWithoutCommentsInput>
    connectOrCreate?: AdminCaseCreateOrConnectWithoutCommentsInput
    upsert?: AdminCaseUpsertWithoutCommentsInput
    connect?: AdminCaseWhereUniqueInput
    update?: XOR<XOR<AdminCaseUpdateToOneWithWhereWithoutCommentsInput, AdminCaseUpdateWithoutCommentsInput>, AdminCaseUncheckedUpdateWithoutCommentsInput>
  }

  export type AdminCaseCreateNestedOneWithoutStatusHistoryInput = {
    create?: XOR<AdminCaseCreateWithoutStatusHistoryInput, AdminCaseUncheckedCreateWithoutStatusHistoryInput>
    connectOrCreate?: AdminCaseCreateOrConnectWithoutStatusHistoryInput
    connect?: AdminCaseWhereUniqueInput
  }

  export type AdminCaseUpdateOneRequiredWithoutStatusHistoryNestedInput = {
    create?: XOR<AdminCaseCreateWithoutStatusHistoryInput, AdminCaseUncheckedCreateWithoutStatusHistoryInput>
    connectOrCreate?: AdminCaseCreateOrConnectWithoutStatusHistoryInput
    upsert?: AdminCaseUpsertWithoutStatusHistoryInput
    connect?: AdminCaseWhereUniqueInput
    update?: XOR<XOR<AdminCaseUpdateToOneWithWhereWithoutStatusHistoryInput, AdminCaseUpdateWithoutStatusHistoryInput>, AdminCaseUncheckedUpdateWithoutStatusHistoryInput>
  }

  export type AdminCreateNestedOneWithoutActionsInput = {
    create?: XOR<AdminCreateWithoutActionsInput, AdminUncheckedCreateWithoutActionsInput>
    connectOrCreate?: AdminCreateOrConnectWithoutActionsInput
    connect?: AdminWhereUniqueInput
  }

  export type AdminUpdateOneRequiredWithoutActionsNestedInput = {
    create?: XOR<AdminCreateWithoutActionsInput, AdminUncheckedCreateWithoutActionsInput>
    connectOrCreate?: AdminCreateOrConnectWithoutActionsInput
    upsert?: AdminUpsertWithoutActionsInput
    connect?: AdminWhereUniqueInput
    update?: XOR<XOR<AdminUpdateToOneWithWhereWithoutActionsInput, AdminUpdateWithoutActionsInput>, AdminUncheckedUpdateWithoutActionsInput>
  }

  export type NullableBigIntFieldUpdateOperationsInput = {
    set?: bigint | number | null
    increment?: bigint | number
    decrement?: bigint | number
    multiply?: bigint | number
    divide?: bigint | number
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableBoolFieldUpdateOperationsInput = {
    set?: boolean | null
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

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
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

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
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
  export type NestedJsonNullableFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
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

  export type NestedBigIntNullableFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel> | null
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel> | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableFilter<$PrismaModel> | bigint | number | null
  }

  export type NestedBoolNullableFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableFilter<$PrismaModel> | boolean | null
  }

  export type NestedBigIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel> | null
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel> | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableWithAggregatesFilter<$PrismaModel> | bigint | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedBigIntNullableFilter<$PrismaModel>
    _min?: NestedBigIntNullableFilter<$PrismaModel>
    _max?: NestedBigIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedBoolNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableWithAggregatesFilter<$PrismaModel> | boolean | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedBoolNullableFilter<$PrismaModel>
    _max?: NestedBoolNullableFilter<$PrismaModel>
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

  export type AdminDepartmentCreateWithoutAdminsInput = {
    id: string
    name: string
    description?: string | null
    escalationTimeoutMinutes?: number
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    version?: number
    cases?: AdminCaseCreateNestedManyWithoutDepartmentInput
  }

  export type AdminDepartmentUncheckedCreateWithoutAdminsInput = {
    id: string
    name: string
    description?: string | null
    escalationTimeoutMinutes?: number
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    version?: number
    cases?: AdminCaseUncheckedCreateNestedManyWithoutDepartmentInput
  }

  export type AdminDepartmentCreateOrConnectWithoutAdminsInput = {
    where: AdminDepartmentWhereUniqueInput
    create: XOR<AdminDepartmentCreateWithoutAdminsInput, AdminDepartmentUncheckedCreateWithoutAdminsInput>
  }

  export type AdminCreateWithoutSubordinatesInput = {
    id: string
    userId: string
    displayName: string
    avatarUrl?: string | null
    role?: string
    permissions?: AdminCreatepermissionsInput | string[]
    isActive?: boolean
    lastActiveAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deactivatedAt?: Date | string | null
    deactivatedBy?: string | null
    version?: number
    department?: AdminDepartmentCreateNestedOneWithoutAdminsInput
    reportsTo?: AdminCreateNestedOneWithoutSubordinatesInput
    assignedCases?: AdminCaseCreateNestedManyWithoutAssignedToInput
    createdCases?: AdminCaseCreateNestedManyWithoutCreatedByInput
    actions?: AdminActionCreateNestedManyWithoutAdminInput
  }

  export type AdminUncheckedCreateWithoutSubordinatesInput = {
    id: string
    userId: string
    displayName: string
    avatarUrl?: string | null
    role?: string
    permissions?: AdminCreatepermissionsInput | string[]
    departmentId?: string | null
    reportsToId?: string | null
    isActive?: boolean
    lastActiveAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deactivatedAt?: Date | string | null
    deactivatedBy?: string | null
    version?: number
    assignedCases?: AdminCaseUncheckedCreateNestedManyWithoutAssignedToInput
    createdCases?: AdminCaseUncheckedCreateNestedManyWithoutCreatedByInput
    actions?: AdminActionUncheckedCreateNestedManyWithoutAdminInput
  }

  export type AdminCreateOrConnectWithoutSubordinatesInput = {
    where: AdminWhereUniqueInput
    create: XOR<AdminCreateWithoutSubordinatesInput, AdminUncheckedCreateWithoutSubordinatesInput>
  }

  export type AdminCreateWithoutReportsToInput = {
    id: string
    userId: string
    displayName: string
    avatarUrl?: string | null
    role?: string
    permissions?: AdminCreatepermissionsInput | string[]
    isActive?: boolean
    lastActiveAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deactivatedAt?: Date | string | null
    deactivatedBy?: string | null
    version?: number
    department?: AdminDepartmentCreateNestedOneWithoutAdminsInput
    subordinates?: AdminCreateNestedManyWithoutReportsToInput
    assignedCases?: AdminCaseCreateNestedManyWithoutAssignedToInput
    createdCases?: AdminCaseCreateNestedManyWithoutCreatedByInput
    actions?: AdminActionCreateNestedManyWithoutAdminInput
  }

  export type AdminUncheckedCreateWithoutReportsToInput = {
    id: string
    userId: string
    displayName: string
    avatarUrl?: string | null
    role?: string
    permissions?: AdminCreatepermissionsInput | string[]
    departmentId?: string | null
    isActive?: boolean
    lastActiveAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deactivatedAt?: Date | string | null
    deactivatedBy?: string | null
    version?: number
    subordinates?: AdminUncheckedCreateNestedManyWithoutReportsToInput
    assignedCases?: AdminCaseUncheckedCreateNestedManyWithoutAssignedToInput
    createdCases?: AdminCaseUncheckedCreateNestedManyWithoutCreatedByInput
    actions?: AdminActionUncheckedCreateNestedManyWithoutAdminInput
  }

  export type AdminCreateOrConnectWithoutReportsToInput = {
    where: AdminWhereUniqueInput
    create: XOR<AdminCreateWithoutReportsToInput, AdminUncheckedCreateWithoutReportsToInput>
  }

  export type AdminCreateManyReportsToInputEnvelope = {
    data: AdminCreateManyReportsToInput | AdminCreateManyReportsToInput[]
    skipDuplicates?: boolean
  }

  export type AdminCaseCreateWithoutAssignedToInput = {
    id: string
    caseNumber: string
    type: string
    priority?: string
    status?: string
    subjectType: string
    subjectId: string
    title: string
    description: string
    escalatedToId?: string | null
    escalatedAt?: Date | string | null
    escalationReason?: string | null
    resolutionNotes?: string | null
    resolvedAt?: Date | string | null
    slaDeadline?: Date | string | null
    slaBreach?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    closedAt?: Date | string | null
    version?: number
    department?: AdminDepartmentCreateNestedOneWithoutCasesInput
    createdBy: AdminCreateNestedOneWithoutCreatedCasesInput
    comments?: CaseCommentCreateNestedManyWithoutCaseInput
    statusHistory?: CaseStatusHistoryCreateNestedManyWithoutCaseInput
  }

  export type AdminCaseUncheckedCreateWithoutAssignedToInput = {
    id: string
    caseNumber: string
    type: string
    priority?: string
    status?: string
    subjectType: string
    subjectId: string
    title: string
    description: string
    departmentId?: string | null
    escalatedToId?: string | null
    escalatedAt?: Date | string | null
    escalationReason?: string | null
    resolutionNotes?: string | null
    resolvedAt?: Date | string | null
    slaDeadline?: Date | string | null
    slaBreach?: boolean
    createdById: string
    createdAt?: Date | string
    updatedAt?: Date | string
    closedAt?: Date | string | null
    version?: number
    comments?: CaseCommentUncheckedCreateNestedManyWithoutCaseInput
    statusHistory?: CaseStatusHistoryUncheckedCreateNestedManyWithoutCaseInput
  }

  export type AdminCaseCreateOrConnectWithoutAssignedToInput = {
    where: AdminCaseWhereUniqueInput
    create: XOR<AdminCaseCreateWithoutAssignedToInput, AdminCaseUncheckedCreateWithoutAssignedToInput>
  }

  export type AdminCaseCreateManyAssignedToInputEnvelope = {
    data: AdminCaseCreateManyAssignedToInput | AdminCaseCreateManyAssignedToInput[]
    skipDuplicates?: boolean
  }

  export type AdminCaseCreateWithoutCreatedByInput = {
    id: string
    caseNumber: string
    type: string
    priority?: string
    status?: string
    subjectType: string
    subjectId: string
    title: string
    description: string
    escalatedToId?: string | null
    escalatedAt?: Date | string | null
    escalationReason?: string | null
    resolutionNotes?: string | null
    resolvedAt?: Date | string | null
    slaDeadline?: Date | string | null
    slaBreach?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    closedAt?: Date | string | null
    version?: number
    department?: AdminDepartmentCreateNestedOneWithoutCasesInput
    assignedTo?: AdminCreateNestedOneWithoutAssignedCasesInput
    comments?: CaseCommentCreateNestedManyWithoutCaseInput
    statusHistory?: CaseStatusHistoryCreateNestedManyWithoutCaseInput
  }

  export type AdminCaseUncheckedCreateWithoutCreatedByInput = {
    id: string
    caseNumber: string
    type: string
    priority?: string
    status?: string
    subjectType: string
    subjectId: string
    title: string
    description: string
    departmentId?: string | null
    assignedToId?: string | null
    escalatedToId?: string | null
    escalatedAt?: Date | string | null
    escalationReason?: string | null
    resolutionNotes?: string | null
    resolvedAt?: Date | string | null
    slaDeadline?: Date | string | null
    slaBreach?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    closedAt?: Date | string | null
    version?: number
    comments?: CaseCommentUncheckedCreateNestedManyWithoutCaseInput
    statusHistory?: CaseStatusHistoryUncheckedCreateNestedManyWithoutCaseInput
  }

  export type AdminCaseCreateOrConnectWithoutCreatedByInput = {
    where: AdminCaseWhereUniqueInput
    create: XOR<AdminCaseCreateWithoutCreatedByInput, AdminCaseUncheckedCreateWithoutCreatedByInput>
  }

  export type AdminCaseCreateManyCreatedByInputEnvelope = {
    data: AdminCaseCreateManyCreatedByInput | AdminCaseCreateManyCreatedByInput[]
    skipDuplicates?: boolean
  }

  export type AdminActionCreateWithoutAdminInput = {
    id: string
    actionType: string
    targetType: string
    targetId: string
    reason?: string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    ipAddress?: string | null
    userAgent?: string | null
    success?: boolean
    errorMessage?: string | null
    createdAt?: Date | string
  }

  export type AdminActionUncheckedCreateWithoutAdminInput = {
    id: string
    actionType: string
    targetType: string
    targetId: string
    reason?: string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    ipAddress?: string | null
    userAgent?: string | null
    success?: boolean
    errorMessage?: string | null
    createdAt?: Date | string
  }

  export type AdminActionCreateOrConnectWithoutAdminInput = {
    where: AdminActionWhereUniqueInput
    create: XOR<AdminActionCreateWithoutAdminInput, AdminActionUncheckedCreateWithoutAdminInput>
  }

  export type AdminActionCreateManyAdminInputEnvelope = {
    data: AdminActionCreateManyAdminInput | AdminActionCreateManyAdminInput[]
    skipDuplicates?: boolean
  }

  export type AdminDepartmentUpsertWithoutAdminsInput = {
    update: XOR<AdminDepartmentUpdateWithoutAdminsInput, AdminDepartmentUncheckedUpdateWithoutAdminsInput>
    create: XOR<AdminDepartmentCreateWithoutAdminsInput, AdminDepartmentUncheckedCreateWithoutAdminsInput>
    where?: AdminDepartmentWhereInput
  }

  export type AdminDepartmentUpdateToOneWithWhereWithoutAdminsInput = {
    where?: AdminDepartmentWhereInput
    data: XOR<AdminDepartmentUpdateWithoutAdminsInput, AdminDepartmentUncheckedUpdateWithoutAdminsInput>
  }

  export type AdminDepartmentUpdateWithoutAdminsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    escalationTimeoutMinutes?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    version?: IntFieldUpdateOperationsInput | number
    cases?: AdminCaseUpdateManyWithoutDepartmentNestedInput
  }

  export type AdminDepartmentUncheckedUpdateWithoutAdminsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    escalationTimeoutMinutes?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    version?: IntFieldUpdateOperationsInput | number
    cases?: AdminCaseUncheckedUpdateManyWithoutDepartmentNestedInput
  }

  export type AdminUpsertWithoutSubordinatesInput = {
    update: XOR<AdminUpdateWithoutSubordinatesInput, AdminUncheckedUpdateWithoutSubordinatesInput>
    create: XOR<AdminCreateWithoutSubordinatesInput, AdminUncheckedCreateWithoutSubordinatesInput>
    where?: AdminWhereInput
  }

  export type AdminUpdateToOneWithWhereWithoutSubordinatesInput = {
    where?: AdminWhereInput
    data: XOR<AdminUpdateWithoutSubordinatesInput, AdminUncheckedUpdateWithoutSubordinatesInput>
  }

  export type AdminUpdateWithoutSubordinatesInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    permissions?: AdminUpdatepermissionsInput | string[]
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastActiveAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deactivatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    version?: IntFieldUpdateOperationsInput | number
    department?: AdminDepartmentUpdateOneWithoutAdminsNestedInput
    reportsTo?: AdminUpdateOneWithoutSubordinatesNestedInput
    assignedCases?: AdminCaseUpdateManyWithoutAssignedToNestedInput
    createdCases?: AdminCaseUpdateManyWithoutCreatedByNestedInput
    actions?: AdminActionUpdateManyWithoutAdminNestedInput
  }

  export type AdminUncheckedUpdateWithoutSubordinatesInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    permissions?: AdminUpdatepermissionsInput | string[]
    departmentId?: NullableStringFieldUpdateOperationsInput | string | null
    reportsToId?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastActiveAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deactivatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    version?: IntFieldUpdateOperationsInput | number
    assignedCases?: AdminCaseUncheckedUpdateManyWithoutAssignedToNestedInput
    createdCases?: AdminCaseUncheckedUpdateManyWithoutCreatedByNestedInput
    actions?: AdminActionUncheckedUpdateManyWithoutAdminNestedInput
  }

  export type AdminUpsertWithWhereUniqueWithoutReportsToInput = {
    where: AdminWhereUniqueInput
    update: XOR<AdminUpdateWithoutReportsToInput, AdminUncheckedUpdateWithoutReportsToInput>
    create: XOR<AdminCreateWithoutReportsToInput, AdminUncheckedCreateWithoutReportsToInput>
  }

  export type AdminUpdateWithWhereUniqueWithoutReportsToInput = {
    where: AdminWhereUniqueInput
    data: XOR<AdminUpdateWithoutReportsToInput, AdminUncheckedUpdateWithoutReportsToInput>
  }

  export type AdminUpdateManyWithWhereWithoutReportsToInput = {
    where: AdminScalarWhereInput
    data: XOR<AdminUpdateManyMutationInput, AdminUncheckedUpdateManyWithoutReportsToInput>
  }

  export type AdminScalarWhereInput = {
    AND?: AdminScalarWhereInput | AdminScalarWhereInput[]
    OR?: AdminScalarWhereInput[]
    NOT?: AdminScalarWhereInput | AdminScalarWhereInput[]
    id?: StringFilter<"Admin"> | string
    userId?: StringFilter<"Admin"> | string
    displayName?: StringFilter<"Admin"> | string
    avatarUrl?: StringNullableFilter<"Admin"> | string | null
    role?: StringFilter<"Admin"> | string
    permissions?: StringNullableListFilter<"Admin">
    departmentId?: StringNullableFilter<"Admin"> | string | null
    reportsToId?: StringNullableFilter<"Admin"> | string | null
    isActive?: BoolFilter<"Admin"> | boolean
    lastActiveAt?: DateTimeNullableFilter<"Admin"> | Date | string | null
    createdAt?: DateTimeFilter<"Admin"> | Date | string
    updatedAt?: DateTimeFilter<"Admin"> | Date | string
    deactivatedAt?: DateTimeNullableFilter<"Admin"> | Date | string | null
    deactivatedBy?: StringNullableFilter<"Admin"> | string | null
    version?: IntFilter<"Admin"> | number
  }

  export type AdminCaseUpsertWithWhereUniqueWithoutAssignedToInput = {
    where: AdminCaseWhereUniqueInput
    update: XOR<AdminCaseUpdateWithoutAssignedToInput, AdminCaseUncheckedUpdateWithoutAssignedToInput>
    create: XOR<AdminCaseCreateWithoutAssignedToInput, AdminCaseUncheckedCreateWithoutAssignedToInput>
  }

  export type AdminCaseUpdateWithWhereUniqueWithoutAssignedToInput = {
    where: AdminCaseWhereUniqueInput
    data: XOR<AdminCaseUpdateWithoutAssignedToInput, AdminCaseUncheckedUpdateWithoutAssignedToInput>
  }

  export type AdminCaseUpdateManyWithWhereWithoutAssignedToInput = {
    where: AdminCaseScalarWhereInput
    data: XOR<AdminCaseUpdateManyMutationInput, AdminCaseUncheckedUpdateManyWithoutAssignedToInput>
  }

  export type AdminCaseScalarWhereInput = {
    AND?: AdminCaseScalarWhereInput | AdminCaseScalarWhereInput[]
    OR?: AdminCaseScalarWhereInput[]
    NOT?: AdminCaseScalarWhereInput | AdminCaseScalarWhereInput[]
    id?: StringFilter<"AdminCase"> | string
    caseNumber?: StringFilter<"AdminCase"> | string
    type?: StringFilter<"AdminCase"> | string
    priority?: StringFilter<"AdminCase"> | string
    status?: StringFilter<"AdminCase"> | string
    subjectType?: StringFilter<"AdminCase"> | string
    subjectId?: StringFilter<"AdminCase"> | string
    title?: StringFilter<"AdminCase"> | string
    description?: StringFilter<"AdminCase"> | string
    departmentId?: StringNullableFilter<"AdminCase"> | string | null
    assignedToId?: StringNullableFilter<"AdminCase"> | string | null
    escalatedToId?: StringNullableFilter<"AdminCase"> | string | null
    escalatedAt?: DateTimeNullableFilter<"AdminCase"> | Date | string | null
    escalationReason?: StringNullableFilter<"AdminCase"> | string | null
    resolutionNotes?: StringNullableFilter<"AdminCase"> | string | null
    resolvedAt?: DateTimeNullableFilter<"AdminCase"> | Date | string | null
    slaDeadline?: DateTimeNullableFilter<"AdminCase"> | Date | string | null
    slaBreach?: BoolFilter<"AdminCase"> | boolean
    createdById?: StringFilter<"AdminCase"> | string
    createdAt?: DateTimeFilter<"AdminCase"> | Date | string
    updatedAt?: DateTimeFilter<"AdminCase"> | Date | string
    closedAt?: DateTimeNullableFilter<"AdminCase"> | Date | string | null
    version?: IntFilter<"AdminCase"> | number
  }

  export type AdminCaseUpsertWithWhereUniqueWithoutCreatedByInput = {
    where: AdminCaseWhereUniqueInput
    update: XOR<AdminCaseUpdateWithoutCreatedByInput, AdminCaseUncheckedUpdateWithoutCreatedByInput>
    create: XOR<AdminCaseCreateWithoutCreatedByInput, AdminCaseUncheckedCreateWithoutCreatedByInput>
  }

  export type AdminCaseUpdateWithWhereUniqueWithoutCreatedByInput = {
    where: AdminCaseWhereUniqueInput
    data: XOR<AdminCaseUpdateWithoutCreatedByInput, AdminCaseUncheckedUpdateWithoutCreatedByInput>
  }

  export type AdminCaseUpdateManyWithWhereWithoutCreatedByInput = {
    where: AdminCaseScalarWhereInput
    data: XOR<AdminCaseUpdateManyMutationInput, AdminCaseUncheckedUpdateManyWithoutCreatedByInput>
  }

  export type AdminActionUpsertWithWhereUniqueWithoutAdminInput = {
    where: AdminActionWhereUniqueInput
    update: XOR<AdminActionUpdateWithoutAdminInput, AdminActionUncheckedUpdateWithoutAdminInput>
    create: XOR<AdminActionCreateWithoutAdminInput, AdminActionUncheckedCreateWithoutAdminInput>
  }

  export type AdminActionUpdateWithWhereUniqueWithoutAdminInput = {
    where: AdminActionWhereUniqueInput
    data: XOR<AdminActionUpdateWithoutAdminInput, AdminActionUncheckedUpdateWithoutAdminInput>
  }

  export type AdminActionUpdateManyWithWhereWithoutAdminInput = {
    where: AdminActionScalarWhereInput
    data: XOR<AdminActionUpdateManyMutationInput, AdminActionUncheckedUpdateManyWithoutAdminInput>
  }

  export type AdminActionScalarWhereInput = {
    AND?: AdminActionScalarWhereInput | AdminActionScalarWhereInput[]
    OR?: AdminActionScalarWhereInput[]
    NOT?: AdminActionScalarWhereInput | AdminActionScalarWhereInput[]
    id?: StringFilter<"AdminAction"> | string
    adminId?: StringFilter<"AdminAction"> | string
    actionType?: StringFilter<"AdminAction"> | string
    targetType?: StringFilter<"AdminAction"> | string
    targetId?: StringFilter<"AdminAction"> | string
    reason?: StringNullableFilter<"AdminAction"> | string | null
    metadata?: JsonNullableFilter<"AdminAction">
    ipAddress?: StringNullableFilter<"AdminAction"> | string | null
    userAgent?: StringNullableFilter<"AdminAction"> | string | null
    success?: BoolFilter<"AdminAction"> | boolean
    errorMessage?: StringNullableFilter<"AdminAction"> | string | null
    createdAt?: DateTimeFilter<"AdminAction"> | Date | string
  }

  export type AdminCreateWithoutDepartmentInput = {
    id: string
    userId: string
    displayName: string
    avatarUrl?: string | null
    role?: string
    permissions?: AdminCreatepermissionsInput | string[]
    isActive?: boolean
    lastActiveAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deactivatedAt?: Date | string | null
    deactivatedBy?: string | null
    version?: number
    reportsTo?: AdminCreateNestedOneWithoutSubordinatesInput
    subordinates?: AdminCreateNestedManyWithoutReportsToInput
    assignedCases?: AdminCaseCreateNestedManyWithoutAssignedToInput
    createdCases?: AdminCaseCreateNestedManyWithoutCreatedByInput
    actions?: AdminActionCreateNestedManyWithoutAdminInput
  }

  export type AdminUncheckedCreateWithoutDepartmentInput = {
    id: string
    userId: string
    displayName: string
    avatarUrl?: string | null
    role?: string
    permissions?: AdminCreatepermissionsInput | string[]
    reportsToId?: string | null
    isActive?: boolean
    lastActiveAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deactivatedAt?: Date | string | null
    deactivatedBy?: string | null
    version?: number
    subordinates?: AdminUncheckedCreateNestedManyWithoutReportsToInput
    assignedCases?: AdminCaseUncheckedCreateNestedManyWithoutAssignedToInput
    createdCases?: AdminCaseUncheckedCreateNestedManyWithoutCreatedByInput
    actions?: AdminActionUncheckedCreateNestedManyWithoutAdminInput
  }

  export type AdminCreateOrConnectWithoutDepartmentInput = {
    where: AdminWhereUniqueInput
    create: XOR<AdminCreateWithoutDepartmentInput, AdminUncheckedCreateWithoutDepartmentInput>
  }

  export type AdminCreateManyDepartmentInputEnvelope = {
    data: AdminCreateManyDepartmentInput | AdminCreateManyDepartmentInput[]
    skipDuplicates?: boolean
  }

  export type AdminCaseCreateWithoutDepartmentInput = {
    id: string
    caseNumber: string
    type: string
    priority?: string
    status?: string
    subjectType: string
    subjectId: string
    title: string
    description: string
    escalatedToId?: string | null
    escalatedAt?: Date | string | null
    escalationReason?: string | null
    resolutionNotes?: string | null
    resolvedAt?: Date | string | null
    slaDeadline?: Date | string | null
    slaBreach?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    closedAt?: Date | string | null
    version?: number
    assignedTo?: AdminCreateNestedOneWithoutAssignedCasesInput
    createdBy: AdminCreateNestedOneWithoutCreatedCasesInput
    comments?: CaseCommentCreateNestedManyWithoutCaseInput
    statusHistory?: CaseStatusHistoryCreateNestedManyWithoutCaseInput
  }

  export type AdminCaseUncheckedCreateWithoutDepartmentInput = {
    id: string
    caseNumber: string
    type: string
    priority?: string
    status?: string
    subjectType: string
    subjectId: string
    title: string
    description: string
    assignedToId?: string | null
    escalatedToId?: string | null
    escalatedAt?: Date | string | null
    escalationReason?: string | null
    resolutionNotes?: string | null
    resolvedAt?: Date | string | null
    slaDeadline?: Date | string | null
    slaBreach?: boolean
    createdById: string
    createdAt?: Date | string
    updatedAt?: Date | string
    closedAt?: Date | string | null
    version?: number
    comments?: CaseCommentUncheckedCreateNestedManyWithoutCaseInput
    statusHistory?: CaseStatusHistoryUncheckedCreateNestedManyWithoutCaseInput
  }

  export type AdminCaseCreateOrConnectWithoutDepartmentInput = {
    where: AdminCaseWhereUniqueInput
    create: XOR<AdminCaseCreateWithoutDepartmentInput, AdminCaseUncheckedCreateWithoutDepartmentInput>
  }

  export type AdminCaseCreateManyDepartmentInputEnvelope = {
    data: AdminCaseCreateManyDepartmentInput | AdminCaseCreateManyDepartmentInput[]
    skipDuplicates?: boolean
  }

  export type AdminUpsertWithWhereUniqueWithoutDepartmentInput = {
    where: AdminWhereUniqueInput
    update: XOR<AdminUpdateWithoutDepartmentInput, AdminUncheckedUpdateWithoutDepartmentInput>
    create: XOR<AdminCreateWithoutDepartmentInput, AdminUncheckedCreateWithoutDepartmentInput>
  }

  export type AdminUpdateWithWhereUniqueWithoutDepartmentInput = {
    where: AdminWhereUniqueInput
    data: XOR<AdminUpdateWithoutDepartmentInput, AdminUncheckedUpdateWithoutDepartmentInput>
  }

  export type AdminUpdateManyWithWhereWithoutDepartmentInput = {
    where: AdminScalarWhereInput
    data: XOR<AdminUpdateManyMutationInput, AdminUncheckedUpdateManyWithoutDepartmentInput>
  }

  export type AdminCaseUpsertWithWhereUniqueWithoutDepartmentInput = {
    where: AdminCaseWhereUniqueInput
    update: XOR<AdminCaseUpdateWithoutDepartmentInput, AdminCaseUncheckedUpdateWithoutDepartmentInput>
    create: XOR<AdminCaseCreateWithoutDepartmentInput, AdminCaseUncheckedCreateWithoutDepartmentInput>
  }

  export type AdminCaseUpdateWithWhereUniqueWithoutDepartmentInput = {
    where: AdminCaseWhereUniqueInput
    data: XOR<AdminCaseUpdateWithoutDepartmentInput, AdminCaseUncheckedUpdateWithoutDepartmentInput>
  }

  export type AdminCaseUpdateManyWithWhereWithoutDepartmentInput = {
    where: AdminCaseScalarWhereInput
    data: XOR<AdminCaseUpdateManyMutationInput, AdminCaseUncheckedUpdateManyWithoutDepartmentInput>
  }

  export type AdminDepartmentCreateWithoutCasesInput = {
    id: string
    name: string
    description?: string | null
    escalationTimeoutMinutes?: number
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    version?: number
    admins?: AdminCreateNestedManyWithoutDepartmentInput
  }

  export type AdminDepartmentUncheckedCreateWithoutCasesInput = {
    id: string
    name: string
    description?: string | null
    escalationTimeoutMinutes?: number
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    version?: number
    admins?: AdminUncheckedCreateNestedManyWithoutDepartmentInput
  }

  export type AdminDepartmentCreateOrConnectWithoutCasesInput = {
    where: AdminDepartmentWhereUniqueInput
    create: XOR<AdminDepartmentCreateWithoutCasesInput, AdminDepartmentUncheckedCreateWithoutCasesInput>
  }

  export type AdminCreateWithoutAssignedCasesInput = {
    id: string
    userId: string
    displayName: string
    avatarUrl?: string | null
    role?: string
    permissions?: AdminCreatepermissionsInput | string[]
    isActive?: boolean
    lastActiveAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deactivatedAt?: Date | string | null
    deactivatedBy?: string | null
    version?: number
    department?: AdminDepartmentCreateNestedOneWithoutAdminsInput
    reportsTo?: AdminCreateNestedOneWithoutSubordinatesInput
    subordinates?: AdminCreateNestedManyWithoutReportsToInput
    createdCases?: AdminCaseCreateNestedManyWithoutCreatedByInput
    actions?: AdminActionCreateNestedManyWithoutAdminInput
  }

  export type AdminUncheckedCreateWithoutAssignedCasesInput = {
    id: string
    userId: string
    displayName: string
    avatarUrl?: string | null
    role?: string
    permissions?: AdminCreatepermissionsInput | string[]
    departmentId?: string | null
    reportsToId?: string | null
    isActive?: boolean
    lastActiveAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deactivatedAt?: Date | string | null
    deactivatedBy?: string | null
    version?: number
    subordinates?: AdminUncheckedCreateNestedManyWithoutReportsToInput
    createdCases?: AdminCaseUncheckedCreateNestedManyWithoutCreatedByInput
    actions?: AdminActionUncheckedCreateNestedManyWithoutAdminInput
  }

  export type AdminCreateOrConnectWithoutAssignedCasesInput = {
    where: AdminWhereUniqueInput
    create: XOR<AdminCreateWithoutAssignedCasesInput, AdminUncheckedCreateWithoutAssignedCasesInput>
  }

  export type AdminCreateWithoutCreatedCasesInput = {
    id: string
    userId: string
    displayName: string
    avatarUrl?: string | null
    role?: string
    permissions?: AdminCreatepermissionsInput | string[]
    isActive?: boolean
    lastActiveAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deactivatedAt?: Date | string | null
    deactivatedBy?: string | null
    version?: number
    department?: AdminDepartmentCreateNestedOneWithoutAdminsInput
    reportsTo?: AdminCreateNestedOneWithoutSubordinatesInput
    subordinates?: AdminCreateNestedManyWithoutReportsToInput
    assignedCases?: AdminCaseCreateNestedManyWithoutAssignedToInput
    actions?: AdminActionCreateNestedManyWithoutAdminInput
  }

  export type AdminUncheckedCreateWithoutCreatedCasesInput = {
    id: string
    userId: string
    displayName: string
    avatarUrl?: string | null
    role?: string
    permissions?: AdminCreatepermissionsInput | string[]
    departmentId?: string | null
    reportsToId?: string | null
    isActive?: boolean
    lastActiveAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deactivatedAt?: Date | string | null
    deactivatedBy?: string | null
    version?: number
    subordinates?: AdminUncheckedCreateNestedManyWithoutReportsToInput
    assignedCases?: AdminCaseUncheckedCreateNestedManyWithoutAssignedToInput
    actions?: AdminActionUncheckedCreateNestedManyWithoutAdminInput
  }

  export type AdminCreateOrConnectWithoutCreatedCasesInput = {
    where: AdminWhereUniqueInput
    create: XOR<AdminCreateWithoutCreatedCasesInput, AdminUncheckedCreateWithoutCreatedCasesInput>
  }

  export type CaseCommentCreateWithoutCaseInput = {
    id: string
    content: string
    isInternal?: boolean
    attachments?: NullableJsonNullValueInput | InputJsonValue
    authorId: string
    authorName: string
    createdAt?: Date | string
  }

  export type CaseCommentUncheckedCreateWithoutCaseInput = {
    id: string
    content: string
    isInternal?: boolean
    attachments?: NullableJsonNullValueInput | InputJsonValue
    authorId: string
    authorName: string
    createdAt?: Date | string
  }

  export type CaseCommentCreateOrConnectWithoutCaseInput = {
    where: CaseCommentWhereUniqueInput
    create: XOR<CaseCommentCreateWithoutCaseInput, CaseCommentUncheckedCreateWithoutCaseInput>
  }

  export type CaseCommentCreateManyCaseInputEnvelope = {
    data: CaseCommentCreateManyCaseInput | CaseCommentCreateManyCaseInput[]
    skipDuplicates?: boolean
  }

  export type CaseStatusHistoryCreateWithoutCaseInput = {
    id: string
    previousStatus?: string | null
    newStatus: string
    changedBy: string
    reason?: string | null
    createdAt?: Date | string
  }

  export type CaseStatusHistoryUncheckedCreateWithoutCaseInput = {
    id: string
    previousStatus?: string | null
    newStatus: string
    changedBy: string
    reason?: string | null
    createdAt?: Date | string
  }

  export type CaseStatusHistoryCreateOrConnectWithoutCaseInput = {
    where: CaseStatusHistoryWhereUniqueInput
    create: XOR<CaseStatusHistoryCreateWithoutCaseInput, CaseStatusHistoryUncheckedCreateWithoutCaseInput>
  }

  export type CaseStatusHistoryCreateManyCaseInputEnvelope = {
    data: CaseStatusHistoryCreateManyCaseInput | CaseStatusHistoryCreateManyCaseInput[]
    skipDuplicates?: boolean
  }

  export type AdminDepartmentUpsertWithoutCasesInput = {
    update: XOR<AdminDepartmentUpdateWithoutCasesInput, AdminDepartmentUncheckedUpdateWithoutCasesInput>
    create: XOR<AdminDepartmentCreateWithoutCasesInput, AdminDepartmentUncheckedCreateWithoutCasesInput>
    where?: AdminDepartmentWhereInput
  }

  export type AdminDepartmentUpdateToOneWithWhereWithoutCasesInput = {
    where?: AdminDepartmentWhereInput
    data: XOR<AdminDepartmentUpdateWithoutCasesInput, AdminDepartmentUncheckedUpdateWithoutCasesInput>
  }

  export type AdminDepartmentUpdateWithoutCasesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    escalationTimeoutMinutes?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    version?: IntFieldUpdateOperationsInput | number
    admins?: AdminUpdateManyWithoutDepartmentNestedInput
  }

  export type AdminDepartmentUncheckedUpdateWithoutCasesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    escalationTimeoutMinutes?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    version?: IntFieldUpdateOperationsInput | number
    admins?: AdminUncheckedUpdateManyWithoutDepartmentNestedInput
  }

  export type AdminUpsertWithoutAssignedCasesInput = {
    update: XOR<AdminUpdateWithoutAssignedCasesInput, AdminUncheckedUpdateWithoutAssignedCasesInput>
    create: XOR<AdminCreateWithoutAssignedCasesInput, AdminUncheckedCreateWithoutAssignedCasesInput>
    where?: AdminWhereInput
  }

  export type AdminUpdateToOneWithWhereWithoutAssignedCasesInput = {
    where?: AdminWhereInput
    data: XOR<AdminUpdateWithoutAssignedCasesInput, AdminUncheckedUpdateWithoutAssignedCasesInput>
  }

  export type AdminUpdateWithoutAssignedCasesInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    permissions?: AdminUpdatepermissionsInput | string[]
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastActiveAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deactivatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    version?: IntFieldUpdateOperationsInput | number
    department?: AdminDepartmentUpdateOneWithoutAdminsNestedInput
    reportsTo?: AdminUpdateOneWithoutSubordinatesNestedInput
    subordinates?: AdminUpdateManyWithoutReportsToNestedInput
    createdCases?: AdminCaseUpdateManyWithoutCreatedByNestedInput
    actions?: AdminActionUpdateManyWithoutAdminNestedInput
  }

  export type AdminUncheckedUpdateWithoutAssignedCasesInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    permissions?: AdminUpdatepermissionsInput | string[]
    departmentId?: NullableStringFieldUpdateOperationsInput | string | null
    reportsToId?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastActiveAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deactivatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    version?: IntFieldUpdateOperationsInput | number
    subordinates?: AdminUncheckedUpdateManyWithoutReportsToNestedInput
    createdCases?: AdminCaseUncheckedUpdateManyWithoutCreatedByNestedInput
    actions?: AdminActionUncheckedUpdateManyWithoutAdminNestedInput
  }

  export type AdminUpsertWithoutCreatedCasesInput = {
    update: XOR<AdminUpdateWithoutCreatedCasesInput, AdminUncheckedUpdateWithoutCreatedCasesInput>
    create: XOR<AdminCreateWithoutCreatedCasesInput, AdminUncheckedCreateWithoutCreatedCasesInput>
    where?: AdminWhereInput
  }

  export type AdminUpdateToOneWithWhereWithoutCreatedCasesInput = {
    where?: AdminWhereInput
    data: XOR<AdminUpdateWithoutCreatedCasesInput, AdminUncheckedUpdateWithoutCreatedCasesInput>
  }

  export type AdminUpdateWithoutCreatedCasesInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    permissions?: AdminUpdatepermissionsInput | string[]
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastActiveAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deactivatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    version?: IntFieldUpdateOperationsInput | number
    department?: AdminDepartmentUpdateOneWithoutAdminsNestedInput
    reportsTo?: AdminUpdateOneWithoutSubordinatesNestedInput
    subordinates?: AdminUpdateManyWithoutReportsToNestedInput
    assignedCases?: AdminCaseUpdateManyWithoutAssignedToNestedInput
    actions?: AdminActionUpdateManyWithoutAdminNestedInput
  }

  export type AdminUncheckedUpdateWithoutCreatedCasesInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    permissions?: AdminUpdatepermissionsInput | string[]
    departmentId?: NullableStringFieldUpdateOperationsInput | string | null
    reportsToId?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastActiveAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deactivatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    version?: IntFieldUpdateOperationsInput | number
    subordinates?: AdminUncheckedUpdateManyWithoutReportsToNestedInput
    assignedCases?: AdminCaseUncheckedUpdateManyWithoutAssignedToNestedInput
    actions?: AdminActionUncheckedUpdateManyWithoutAdminNestedInput
  }

  export type CaseCommentUpsertWithWhereUniqueWithoutCaseInput = {
    where: CaseCommentWhereUniqueInput
    update: XOR<CaseCommentUpdateWithoutCaseInput, CaseCommentUncheckedUpdateWithoutCaseInput>
    create: XOR<CaseCommentCreateWithoutCaseInput, CaseCommentUncheckedCreateWithoutCaseInput>
  }

  export type CaseCommentUpdateWithWhereUniqueWithoutCaseInput = {
    where: CaseCommentWhereUniqueInput
    data: XOR<CaseCommentUpdateWithoutCaseInput, CaseCommentUncheckedUpdateWithoutCaseInput>
  }

  export type CaseCommentUpdateManyWithWhereWithoutCaseInput = {
    where: CaseCommentScalarWhereInput
    data: XOR<CaseCommentUpdateManyMutationInput, CaseCommentUncheckedUpdateManyWithoutCaseInput>
  }

  export type CaseCommentScalarWhereInput = {
    AND?: CaseCommentScalarWhereInput | CaseCommentScalarWhereInput[]
    OR?: CaseCommentScalarWhereInput[]
    NOT?: CaseCommentScalarWhereInput | CaseCommentScalarWhereInput[]
    id?: StringFilter<"CaseComment"> | string
    caseId?: StringFilter<"CaseComment"> | string
    content?: StringFilter<"CaseComment"> | string
    isInternal?: BoolFilter<"CaseComment"> | boolean
    attachments?: JsonNullableFilter<"CaseComment">
    authorId?: StringFilter<"CaseComment"> | string
    authorName?: StringFilter<"CaseComment"> | string
    createdAt?: DateTimeFilter<"CaseComment"> | Date | string
  }

  export type CaseStatusHistoryUpsertWithWhereUniqueWithoutCaseInput = {
    where: CaseStatusHistoryWhereUniqueInput
    update: XOR<CaseStatusHistoryUpdateWithoutCaseInput, CaseStatusHistoryUncheckedUpdateWithoutCaseInput>
    create: XOR<CaseStatusHistoryCreateWithoutCaseInput, CaseStatusHistoryUncheckedCreateWithoutCaseInput>
  }

  export type CaseStatusHistoryUpdateWithWhereUniqueWithoutCaseInput = {
    where: CaseStatusHistoryWhereUniqueInput
    data: XOR<CaseStatusHistoryUpdateWithoutCaseInput, CaseStatusHistoryUncheckedUpdateWithoutCaseInput>
  }

  export type CaseStatusHistoryUpdateManyWithWhereWithoutCaseInput = {
    where: CaseStatusHistoryScalarWhereInput
    data: XOR<CaseStatusHistoryUpdateManyMutationInput, CaseStatusHistoryUncheckedUpdateManyWithoutCaseInput>
  }

  export type CaseStatusHistoryScalarWhereInput = {
    AND?: CaseStatusHistoryScalarWhereInput | CaseStatusHistoryScalarWhereInput[]
    OR?: CaseStatusHistoryScalarWhereInput[]
    NOT?: CaseStatusHistoryScalarWhereInput | CaseStatusHistoryScalarWhereInput[]
    id?: StringFilter<"CaseStatusHistory"> | string
    caseId?: StringFilter<"CaseStatusHistory"> | string
    previousStatus?: StringNullableFilter<"CaseStatusHistory"> | string | null
    newStatus?: StringFilter<"CaseStatusHistory"> | string
    changedBy?: StringFilter<"CaseStatusHistory"> | string
    reason?: StringNullableFilter<"CaseStatusHistory"> | string | null
    createdAt?: DateTimeFilter<"CaseStatusHistory"> | Date | string
  }

  export type AdminCaseCreateWithoutCommentsInput = {
    id: string
    caseNumber: string
    type: string
    priority?: string
    status?: string
    subjectType: string
    subjectId: string
    title: string
    description: string
    escalatedToId?: string | null
    escalatedAt?: Date | string | null
    escalationReason?: string | null
    resolutionNotes?: string | null
    resolvedAt?: Date | string | null
    slaDeadline?: Date | string | null
    slaBreach?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    closedAt?: Date | string | null
    version?: number
    department?: AdminDepartmentCreateNestedOneWithoutCasesInput
    assignedTo?: AdminCreateNestedOneWithoutAssignedCasesInput
    createdBy: AdminCreateNestedOneWithoutCreatedCasesInput
    statusHistory?: CaseStatusHistoryCreateNestedManyWithoutCaseInput
  }

  export type AdminCaseUncheckedCreateWithoutCommentsInput = {
    id: string
    caseNumber: string
    type: string
    priority?: string
    status?: string
    subjectType: string
    subjectId: string
    title: string
    description: string
    departmentId?: string | null
    assignedToId?: string | null
    escalatedToId?: string | null
    escalatedAt?: Date | string | null
    escalationReason?: string | null
    resolutionNotes?: string | null
    resolvedAt?: Date | string | null
    slaDeadline?: Date | string | null
    slaBreach?: boolean
    createdById: string
    createdAt?: Date | string
    updatedAt?: Date | string
    closedAt?: Date | string | null
    version?: number
    statusHistory?: CaseStatusHistoryUncheckedCreateNestedManyWithoutCaseInput
  }

  export type AdminCaseCreateOrConnectWithoutCommentsInput = {
    where: AdminCaseWhereUniqueInput
    create: XOR<AdminCaseCreateWithoutCommentsInput, AdminCaseUncheckedCreateWithoutCommentsInput>
  }

  export type AdminCaseUpsertWithoutCommentsInput = {
    update: XOR<AdminCaseUpdateWithoutCommentsInput, AdminCaseUncheckedUpdateWithoutCommentsInput>
    create: XOR<AdminCaseCreateWithoutCommentsInput, AdminCaseUncheckedCreateWithoutCommentsInput>
    where?: AdminCaseWhereInput
  }

  export type AdminCaseUpdateToOneWithWhereWithoutCommentsInput = {
    where?: AdminCaseWhereInput
    data: XOR<AdminCaseUpdateWithoutCommentsInput, AdminCaseUncheckedUpdateWithoutCommentsInput>
  }

  export type AdminCaseUpdateWithoutCommentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    caseNumber?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    priority?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    subjectType?: StringFieldUpdateOperationsInput | string
    subjectId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    escalatedToId?: NullableStringFieldUpdateOperationsInput | string | null
    escalatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    escalationReason?: NullableStringFieldUpdateOperationsInput | string | null
    resolutionNotes?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    slaDeadline?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    slaBreach?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    closedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    department?: AdminDepartmentUpdateOneWithoutCasesNestedInput
    assignedTo?: AdminUpdateOneWithoutAssignedCasesNestedInput
    createdBy?: AdminUpdateOneRequiredWithoutCreatedCasesNestedInput
    statusHistory?: CaseStatusHistoryUpdateManyWithoutCaseNestedInput
  }

  export type AdminCaseUncheckedUpdateWithoutCommentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    caseNumber?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    priority?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    subjectType?: StringFieldUpdateOperationsInput | string
    subjectId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    departmentId?: NullableStringFieldUpdateOperationsInput | string | null
    assignedToId?: NullableStringFieldUpdateOperationsInput | string | null
    escalatedToId?: NullableStringFieldUpdateOperationsInput | string | null
    escalatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    escalationReason?: NullableStringFieldUpdateOperationsInput | string | null
    resolutionNotes?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    slaDeadline?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    slaBreach?: BoolFieldUpdateOperationsInput | boolean
    createdById?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    closedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    statusHistory?: CaseStatusHistoryUncheckedUpdateManyWithoutCaseNestedInput
  }

  export type AdminCaseCreateWithoutStatusHistoryInput = {
    id: string
    caseNumber: string
    type: string
    priority?: string
    status?: string
    subjectType: string
    subjectId: string
    title: string
    description: string
    escalatedToId?: string | null
    escalatedAt?: Date | string | null
    escalationReason?: string | null
    resolutionNotes?: string | null
    resolvedAt?: Date | string | null
    slaDeadline?: Date | string | null
    slaBreach?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    closedAt?: Date | string | null
    version?: number
    department?: AdminDepartmentCreateNestedOneWithoutCasesInput
    assignedTo?: AdminCreateNestedOneWithoutAssignedCasesInput
    createdBy: AdminCreateNestedOneWithoutCreatedCasesInput
    comments?: CaseCommentCreateNestedManyWithoutCaseInput
  }

  export type AdminCaseUncheckedCreateWithoutStatusHistoryInput = {
    id: string
    caseNumber: string
    type: string
    priority?: string
    status?: string
    subjectType: string
    subjectId: string
    title: string
    description: string
    departmentId?: string | null
    assignedToId?: string | null
    escalatedToId?: string | null
    escalatedAt?: Date | string | null
    escalationReason?: string | null
    resolutionNotes?: string | null
    resolvedAt?: Date | string | null
    slaDeadline?: Date | string | null
    slaBreach?: boolean
    createdById: string
    createdAt?: Date | string
    updatedAt?: Date | string
    closedAt?: Date | string | null
    version?: number
    comments?: CaseCommentUncheckedCreateNestedManyWithoutCaseInput
  }

  export type AdminCaseCreateOrConnectWithoutStatusHistoryInput = {
    where: AdminCaseWhereUniqueInput
    create: XOR<AdminCaseCreateWithoutStatusHistoryInput, AdminCaseUncheckedCreateWithoutStatusHistoryInput>
  }

  export type AdminCaseUpsertWithoutStatusHistoryInput = {
    update: XOR<AdminCaseUpdateWithoutStatusHistoryInput, AdminCaseUncheckedUpdateWithoutStatusHistoryInput>
    create: XOR<AdminCaseCreateWithoutStatusHistoryInput, AdminCaseUncheckedCreateWithoutStatusHistoryInput>
    where?: AdminCaseWhereInput
  }

  export type AdminCaseUpdateToOneWithWhereWithoutStatusHistoryInput = {
    where?: AdminCaseWhereInput
    data: XOR<AdminCaseUpdateWithoutStatusHistoryInput, AdminCaseUncheckedUpdateWithoutStatusHistoryInput>
  }

  export type AdminCaseUpdateWithoutStatusHistoryInput = {
    id?: StringFieldUpdateOperationsInput | string
    caseNumber?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    priority?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    subjectType?: StringFieldUpdateOperationsInput | string
    subjectId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    escalatedToId?: NullableStringFieldUpdateOperationsInput | string | null
    escalatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    escalationReason?: NullableStringFieldUpdateOperationsInput | string | null
    resolutionNotes?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    slaDeadline?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    slaBreach?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    closedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    department?: AdminDepartmentUpdateOneWithoutCasesNestedInput
    assignedTo?: AdminUpdateOneWithoutAssignedCasesNestedInput
    createdBy?: AdminUpdateOneRequiredWithoutCreatedCasesNestedInput
    comments?: CaseCommentUpdateManyWithoutCaseNestedInput
  }

  export type AdminCaseUncheckedUpdateWithoutStatusHistoryInput = {
    id?: StringFieldUpdateOperationsInput | string
    caseNumber?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    priority?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    subjectType?: StringFieldUpdateOperationsInput | string
    subjectId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    departmentId?: NullableStringFieldUpdateOperationsInput | string | null
    assignedToId?: NullableStringFieldUpdateOperationsInput | string | null
    escalatedToId?: NullableStringFieldUpdateOperationsInput | string | null
    escalatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    escalationReason?: NullableStringFieldUpdateOperationsInput | string | null
    resolutionNotes?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    slaDeadline?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    slaBreach?: BoolFieldUpdateOperationsInput | boolean
    createdById?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    closedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    comments?: CaseCommentUncheckedUpdateManyWithoutCaseNestedInput
  }

  export type AdminCreateWithoutActionsInput = {
    id: string
    userId: string
    displayName: string
    avatarUrl?: string | null
    role?: string
    permissions?: AdminCreatepermissionsInput | string[]
    isActive?: boolean
    lastActiveAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deactivatedAt?: Date | string | null
    deactivatedBy?: string | null
    version?: number
    department?: AdminDepartmentCreateNestedOneWithoutAdminsInput
    reportsTo?: AdminCreateNestedOneWithoutSubordinatesInput
    subordinates?: AdminCreateNestedManyWithoutReportsToInput
    assignedCases?: AdminCaseCreateNestedManyWithoutAssignedToInput
    createdCases?: AdminCaseCreateNestedManyWithoutCreatedByInput
  }

  export type AdminUncheckedCreateWithoutActionsInput = {
    id: string
    userId: string
    displayName: string
    avatarUrl?: string | null
    role?: string
    permissions?: AdminCreatepermissionsInput | string[]
    departmentId?: string | null
    reportsToId?: string | null
    isActive?: boolean
    lastActiveAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deactivatedAt?: Date | string | null
    deactivatedBy?: string | null
    version?: number
    subordinates?: AdminUncheckedCreateNestedManyWithoutReportsToInput
    assignedCases?: AdminCaseUncheckedCreateNestedManyWithoutAssignedToInput
    createdCases?: AdminCaseUncheckedCreateNestedManyWithoutCreatedByInput
  }

  export type AdminCreateOrConnectWithoutActionsInput = {
    where: AdminWhereUniqueInput
    create: XOR<AdminCreateWithoutActionsInput, AdminUncheckedCreateWithoutActionsInput>
  }

  export type AdminUpsertWithoutActionsInput = {
    update: XOR<AdminUpdateWithoutActionsInput, AdminUncheckedUpdateWithoutActionsInput>
    create: XOR<AdminCreateWithoutActionsInput, AdminUncheckedCreateWithoutActionsInput>
    where?: AdminWhereInput
  }

  export type AdminUpdateToOneWithWhereWithoutActionsInput = {
    where?: AdminWhereInput
    data: XOR<AdminUpdateWithoutActionsInput, AdminUncheckedUpdateWithoutActionsInput>
  }

  export type AdminUpdateWithoutActionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    permissions?: AdminUpdatepermissionsInput | string[]
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastActiveAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deactivatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    version?: IntFieldUpdateOperationsInput | number
    department?: AdminDepartmentUpdateOneWithoutAdminsNestedInput
    reportsTo?: AdminUpdateOneWithoutSubordinatesNestedInput
    subordinates?: AdminUpdateManyWithoutReportsToNestedInput
    assignedCases?: AdminCaseUpdateManyWithoutAssignedToNestedInput
    createdCases?: AdminCaseUpdateManyWithoutCreatedByNestedInput
  }

  export type AdminUncheckedUpdateWithoutActionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    permissions?: AdminUpdatepermissionsInput | string[]
    departmentId?: NullableStringFieldUpdateOperationsInput | string | null
    reportsToId?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastActiveAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deactivatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    version?: IntFieldUpdateOperationsInput | number
    subordinates?: AdminUncheckedUpdateManyWithoutReportsToNestedInput
    assignedCases?: AdminCaseUncheckedUpdateManyWithoutAssignedToNestedInput
    createdCases?: AdminCaseUncheckedUpdateManyWithoutCreatedByNestedInput
  }

  export type AdminCreateManyReportsToInput = {
    id: string
    userId: string
    displayName: string
    avatarUrl?: string | null
    role?: string
    permissions?: AdminCreatepermissionsInput | string[]
    departmentId?: string | null
    isActive?: boolean
    lastActiveAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deactivatedAt?: Date | string | null
    deactivatedBy?: string | null
    version?: number
  }

  export type AdminCaseCreateManyAssignedToInput = {
    id: string
    caseNumber: string
    type: string
    priority?: string
    status?: string
    subjectType: string
    subjectId: string
    title: string
    description: string
    departmentId?: string | null
    escalatedToId?: string | null
    escalatedAt?: Date | string | null
    escalationReason?: string | null
    resolutionNotes?: string | null
    resolvedAt?: Date | string | null
    slaDeadline?: Date | string | null
    slaBreach?: boolean
    createdById: string
    createdAt?: Date | string
    updatedAt?: Date | string
    closedAt?: Date | string | null
    version?: number
  }

  export type AdminCaseCreateManyCreatedByInput = {
    id: string
    caseNumber: string
    type: string
    priority?: string
    status?: string
    subjectType: string
    subjectId: string
    title: string
    description: string
    departmentId?: string | null
    assignedToId?: string | null
    escalatedToId?: string | null
    escalatedAt?: Date | string | null
    escalationReason?: string | null
    resolutionNotes?: string | null
    resolvedAt?: Date | string | null
    slaDeadline?: Date | string | null
    slaBreach?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    closedAt?: Date | string | null
    version?: number
  }

  export type AdminActionCreateManyAdminInput = {
    id: string
    actionType: string
    targetType: string
    targetId: string
    reason?: string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    ipAddress?: string | null
    userAgent?: string | null
    success?: boolean
    errorMessage?: string | null
    createdAt?: Date | string
  }

  export type AdminUpdateWithoutReportsToInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    permissions?: AdminUpdatepermissionsInput | string[]
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastActiveAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deactivatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    version?: IntFieldUpdateOperationsInput | number
    department?: AdminDepartmentUpdateOneWithoutAdminsNestedInput
    subordinates?: AdminUpdateManyWithoutReportsToNestedInput
    assignedCases?: AdminCaseUpdateManyWithoutAssignedToNestedInput
    createdCases?: AdminCaseUpdateManyWithoutCreatedByNestedInput
    actions?: AdminActionUpdateManyWithoutAdminNestedInput
  }

  export type AdminUncheckedUpdateWithoutReportsToInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    permissions?: AdminUpdatepermissionsInput | string[]
    departmentId?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastActiveAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deactivatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    version?: IntFieldUpdateOperationsInput | number
    subordinates?: AdminUncheckedUpdateManyWithoutReportsToNestedInput
    assignedCases?: AdminCaseUncheckedUpdateManyWithoutAssignedToNestedInput
    createdCases?: AdminCaseUncheckedUpdateManyWithoutCreatedByNestedInput
    actions?: AdminActionUncheckedUpdateManyWithoutAdminNestedInput
  }

  export type AdminUncheckedUpdateManyWithoutReportsToInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    permissions?: AdminUpdatepermissionsInput | string[]
    departmentId?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastActiveAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deactivatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    version?: IntFieldUpdateOperationsInput | number
  }

  export type AdminCaseUpdateWithoutAssignedToInput = {
    id?: StringFieldUpdateOperationsInput | string
    caseNumber?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    priority?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    subjectType?: StringFieldUpdateOperationsInput | string
    subjectId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    escalatedToId?: NullableStringFieldUpdateOperationsInput | string | null
    escalatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    escalationReason?: NullableStringFieldUpdateOperationsInput | string | null
    resolutionNotes?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    slaDeadline?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    slaBreach?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    closedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    department?: AdminDepartmentUpdateOneWithoutCasesNestedInput
    createdBy?: AdminUpdateOneRequiredWithoutCreatedCasesNestedInput
    comments?: CaseCommentUpdateManyWithoutCaseNestedInput
    statusHistory?: CaseStatusHistoryUpdateManyWithoutCaseNestedInput
  }

  export type AdminCaseUncheckedUpdateWithoutAssignedToInput = {
    id?: StringFieldUpdateOperationsInput | string
    caseNumber?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    priority?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    subjectType?: StringFieldUpdateOperationsInput | string
    subjectId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    departmentId?: NullableStringFieldUpdateOperationsInput | string | null
    escalatedToId?: NullableStringFieldUpdateOperationsInput | string | null
    escalatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    escalationReason?: NullableStringFieldUpdateOperationsInput | string | null
    resolutionNotes?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    slaDeadline?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    slaBreach?: BoolFieldUpdateOperationsInput | boolean
    createdById?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    closedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    comments?: CaseCommentUncheckedUpdateManyWithoutCaseNestedInput
    statusHistory?: CaseStatusHistoryUncheckedUpdateManyWithoutCaseNestedInput
  }

  export type AdminCaseUncheckedUpdateManyWithoutAssignedToInput = {
    id?: StringFieldUpdateOperationsInput | string
    caseNumber?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    priority?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    subjectType?: StringFieldUpdateOperationsInput | string
    subjectId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    departmentId?: NullableStringFieldUpdateOperationsInput | string | null
    escalatedToId?: NullableStringFieldUpdateOperationsInput | string | null
    escalatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    escalationReason?: NullableStringFieldUpdateOperationsInput | string | null
    resolutionNotes?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    slaDeadline?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    slaBreach?: BoolFieldUpdateOperationsInput | boolean
    createdById?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    closedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
  }

  export type AdminCaseUpdateWithoutCreatedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    caseNumber?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    priority?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    subjectType?: StringFieldUpdateOperationsInput | string
    subjectId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    escalatedToId?: NullableStringFieldUpdateOperationsInput | string | null
    escalatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    escalationReason?: NullableStringFieldUpdateOperationsInput | string | null
    resolutionNotes?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    slaDeadline?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    slaBreach?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    closedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    department?: AdminDepartmentUpdateOneWithoutCasesNestedInput
    assignedTo?: AdminUpdateOneWithoutAssignedCasesNestedInput
    comments?: CaseCommentUpdateManyWithoutCaseNestedInput
    statusHistory?: CaseStatusHistoryUpdateManyWithoutCaseNestedInput
  }

  export type AdminCaseUncheckedUpdateWithoutCreatedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    caseNumber?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    priority?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    subjectType?: StringFieldUpdateOperationsInput | string
    subjectId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    departmentId?: NullableStringFieldUpdateOperationsInput | string | null
    assignedToId?: NullableStringFieldUpdateOperationsInput | string | null
    escalatedToId?: NullableStringFieldUpdateOperationsInput | string | null
    escalatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    escalationReason?: NullableStringFieldUpdateOperationsInput | string | null
    resolutionNotes?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    slaDeadline?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    slaBreach?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    closedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    comments?: CaseCommentUncheckedUpdateManyWithoutCaseNestedInput
    statusHistory?: CaseStatusHistoryUncheckedUpdateManyWithoutCaseNestedInput
  }

  export type AdminCaseUncheckedUpdateManyWithoutCreatedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    caseNumber?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    priority?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    subjectType?: StringFieldUpdateOperationsInput | string
    subjectId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    departmentId?: NullableStringFieldUpdateOperationsInput | string | null
    assignedToId?: NullableStringFieldUpdateOperationsInput | string | null
    escalatedToId?: NullableStringFieldUpdateOperationsInput | string | null
    escalatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    escalationReason?: NullableStringFieldUpdateOperationsInput | string | null
    resolutionNotes?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    slaDeadline?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    slaBreach?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    closedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
  }

  export type AdminActionUpdateWithoutAdminInput = {
    id?: StringFieldUpdateOperationsInput | string
    actionType?: StringFieldUpdateOperationsInput | string
    targetType?: StringFieldUpdateOperationsInput | string
    targetId?: StringFieldUpdateOperationsInput | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    success?: BoolFieldUpdateOperationsInput | boolean
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AdminActionUncheckedUpdateWithoutAdminInput = {
    id?: StringFieldUpdateOperationsInput | string
    actionType?: StringFieldUpdateOperationsInput | string
    targetType?: StringFieldUpdateOperationsInput | string
    targetId?: StringFieldUpdateOperationsInput | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    success?: BoolFieldUpdateOperationsInput | boolean
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AdminActionUncheckedUpdateManyWithoutAdminInput = {
    id?: StringFieldUpdateOperationsInput | string
    actionType?: StringFieldUpdateOperationsInput | string
    targetType?: StringFieldUpdateOperationsInput | string
    targetId?: StringFieldUpdateOperationsInput | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    success?: BoolFieldUpdateOperationsInput | boolean
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AdminCreateManyDepartmentInput = {
    id: string
    userId: string
    displayName: string
    avatarUrl?: string | null
    role?: string
    permissions?: AdminCreatepermissionsInput | string[]
    reportsToId?: string | null
    isActive?: boolean
    lastActiveAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deactivatedAt?: Date | string | null
    deactivatedBy?: string | null
    version?: number
  }

  export type AdminCaseCreateManyDepartmentInput = {
    id: string
    caseNumber: string
    type: string
    priority?: string
    status?: string
    subjectType: string
    subjectId: string
    title: string
    description: string
    assignedToId?: string | null
    escalatedToId?: string | null
    escalatedAt?: Date | string | null
    escalationReason?: string | null
    resolutionNotes?: string | null
    resolvedAt?: Date | string | null
    slaDeadline?: Date | string | null
    slaBreach?: boolean
    createdById: string
    createdAt?: Date | string
    updatedAt?: Date | string
    closedAt?: Date | string | null
    version?: number
  }

  export type AdminUpdateWithoutDepartmentInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    permissions?: AdminUpdatepermissionsInput | string[]
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastActiveAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deactivatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    version?: IntFieldUpdateOperationsInput | number
    reportsTo?: AdminUpdateOneWithoutSubordinatesNestedInput
    subordinates?: AdminUpdateManyWithoutReportsToNestedInput
    assignedCases?: AdminCaseUpdateManyWithoutAssignedToNestedInput
    createdCases?: AdminCaseUpdateManyWithoutCreatedByNestedInput
    actions?: AdminActionUpdateManyWithoutAdminNestedInput
  }

  export type AdminUncheckedUpdateWithoutDepartmentInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    permissions?: AdminUpdatepermissionsInput | string[]
    reportsToId?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastActiveAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deactivatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    version?: IntFieldUpdateOperationsInput | number
    subordinates?: AdminUncheckedUpdateManyWithoutReportsToNestedInput
    assignedCases?: AdminCaseUncheckedUpdateManyWithoutAssignedToNestedInput
    createdCases?: AdminCaseUncheckedUpdateManyWithoutCreatedByNestedInput
    actions?: AdminActionUncheckedUpdateManyWithoutAdminNestedInput
  }

  export type AdminUncheckedUpdateManyWithoutDepartmentInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    permissions?: AdminUpdatepermissionsInput | string[]
    reportsToId?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastActiveAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deactivatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    version?: IntFieldUpdateOperationsInput | number
  }

  export type AdminCaseUpdateWithoutDepartmentInput = {
    id?: StringFieldUpdateOperationsInput | string
    caseNumber?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    priority?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    subjectType?: StringFieldUpdateOperationsInput | string
    subjectId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    escalatedToId?: NullableStringFieldUpdateOperationsInput | string | null
    escalatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    escalationReason?: NullableStringFieldUpdateOperationsInput | string | null
    resolutionNotes?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    slaDeadline?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    slaBreach?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    closedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    assignedTo?: AdminUpdateOneWithoutAssignedCasesNestedInput
    createdBy?: AdminUpdateOneRequiredWithoutCreatedCasesNestedInput
    comments?: CaseCommentUpdateManyWithoutCaseNestedInput
    statusHistory?: CaseStatusHistoryUpdateManyWithoutCaseNestedInput
  }

  export type AdminCaseUncheckedUpdateWithoutDepartmentInput = {
    id?: StringFieldUpdateOperationsInput | string
    caseNumber?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    priority?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    subjectType?: StringFieldUpdateOperationsInput | string
    subjectId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    assignedToId?: NullableStringFieldUpdateOperationsInput | string | null
    escalatedToId?: NullableStringFieldUpdateOperationsInput | string | null
    escalatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    escalationReason?: NullableStringFieldUpdateOperationsInput | string | null
    resolutionNotes?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    slaDeadline?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    slaBreach?: BoolFieldUpdateOperationsInput | boolean
    createdById?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    closedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    comments?: CaseCommentUncheckedUpdateManyWithoutCaseNestedInput
    statusHistory?: CaseStatusHistoryUncheckedUpdateManyWithoutCaseNestedInput
  }

  export type AdminCaseUncheckedUpdateManyWithoutDepartmentInput = {
    id?: StringFieldUpdateOperationsInput | string
    caseNumber?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    priority?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    subjectType?: StringFieldUpdateOperationsInput | string
    subjectId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    assignedToId?: NullableStringFieldUpdateOperationsInput | string | null
    escalatedToId?: NullableStringFieldUpdateOperationsInput | string | null
    escalatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    escalationReason?: NullableStringFieldUpdateOperationsInput | string | null
    resolutionNotes?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    slaDeadline?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    slaBreach?: BoolFieldUpdateOperationsInput | boolean
    createdById?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    closedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
  }

  export type CaseCommentCreateManyCaseInput = {
    id: string
    content: string
    isInternal?: boolean
    attachments?: NullableJsonNullValueInput | InputJsonValue
    authorId: string
    authorName: string
    createdAt?: Date | string
  }

  export type CaseStatusHistoryCreateManyCaseInput = {
    id: string
    previousStatus?: string | null
    newStatus: string
    changedBy: string
    reason?: string | null
    createdAt?: Date | string
  }

  export type CaseCommentUpdateWithoutCaseInput = {
    id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    isInternal?: BoolFieldUpdateOperationsInput | boolean
    attachments?: NullableJsonNullValueInput | InputJsonValue
    authorId?: StringFieldUpdateOperationsInput | string
    authorName?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CaseCommentUncheckedUpdateWithoutCaseInput = {
    id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    isInternal?: BoolFieldUpdateOperationsInput | boolean
    attachments?: NullableJsonNullValueInput | InputJsonValue
    authorId?: StringFieldUpdateOperationsInput | string
    authorName?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CaseCommentUncheckedUpdateManyWithoutCaseInput = {
    id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    isInternal?: BoolFieldUpdateOperationsInput | boolean
    attachments?: NullableJsonNullValueInput | InputJsonValue
    authorId?: StringFieldUpdateOperationsInput | string
    authorName?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CaseStatusHistoryUpdateWithoutCaseInput = {
    id?: StringFieldUpdateOperationsInput | string
    previousStatus?: NullableStringFieldUpdateOperationsInput | string | null
    newStatus?: StringFieldUpdateOperationsInput | string
    changedBy?: StringFieldUpdateOperationsInput | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CaseStatusHistoryUncheckedUpdateWithoutCaseInput = {
    id?: StringFieldUpdateOperationsInput | string
    previousStatus?: NullableStringFieldUpdateOperationsInput | string | null
    newStatus?: StringFieldUpdateOperationsInput | string
    changedBy?: StringFieldUpdateOperationsInput | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CaseStatusHistoryUncheckedUpdateManyWithoutCaseInput = {
    id?: StringFieldUpdateOperationsInput | string
    previousStatus?: NullableStringFieldUpdateOperationsInput | string | null
    newStatus?: StringFieldUpdateOperationsInput | string
    changedBy?: StringFieldUpdateOperationsInput | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Aliases for legacy arg types
   */
    /**
     * @deprecated Use AdminCountOutputTypeDefaultArgs instead
     */
    export type AdminCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = AdminCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use AdminDepartmentCountOutputTypeDefaultArgs instead
     */
    export type AdminDepartmentCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = AdminDepartmentCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use AdminCaseCountOutputTypeDefaultArgs instead
     */
    export type AdminCaseCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = AdminCaseCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use AdminDefaultArgs instead
     */
    export type AdminArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = AdminDefaultArgs<ExtArgs>
    /**
     * @deprecated Use AdminDepartmentDefaultArgs instead
     */
    export type AdminDepartmentArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = AdminDepartmentDefaultArgs<ExtArgs>
    /**
     * @deprecated Use AdminCaseDefaultArgs instead
     */
    export type AdminCaseArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = AdminCaseDefaultArgs<ExtArgs>
    /**
     * @deprecated Use CaseCommentDefaultArgs instead
     */
    export type CaseCommentArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = CaseCommentDefaultArgs<ExtArgs>
    /**
     * @deprecated Use CaseStatusHistoryDefaultArgs instead
     */
    export type CaseStatusHistoryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = CaseStatusHistoryDefaultArgs<ExtArgs>
    /**
     * @deprecated Use AdminActionDefaultArgs instead
     */
    export type AdminActionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = AdminActionDefaultArgs<ExtArgs>
    /**
     * @deprecated Use SystemConfigDefaultArgs instead
     */
    export type SystemConfigArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = SystemConfigDefaultArgs<ExtArgs>
    /**
     * @deprecated Use LegalDocumentDefaultArgs instead
     */
    export type LegalDocumentArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = LegalDocumentDefaultArgs<ExtArgs>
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