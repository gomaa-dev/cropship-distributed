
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
 * Model PromotionCampaign
 * 
 */
export type PromotionCampaign = $Result.DefaultSelection<Prisma.$PromotionCampaignPayload>
/**
 * Model PromoCode
 * 
 */
export type PromoCode = $Result.DefaultSelection<Prisma.$PromoCodePayload>
/**
 * Model PromoUsage
 * 
 */
export type PromoUsage = $Result.DefaultSelection<Prisma.$PromoUsagePayload>
/**
 * Model AdCarousel
 * 
 */
export type AdCarousel = $Result.DefaultSelection<Prisma.$AdCarouselPayload>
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
 * // Fetch zero or more PromotionCampaigns
 * const promotionCampaigns = await prisma.promotionCampaign.findMany()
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
   * // Fetch zero or more PromotionCampaigns
   * const promotionCampaigns = await prisma.promotionCampaign.findMany()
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
   * `prisma.promotionCampaign`: Exposes CRUD operations for the **PromotionCampaign** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PromotionCampaigns
    * const promotionCampaigns = await prisma.promotionCampaign.findMany()
    * ```
    */
  get promotionCampaign(): Prisma.PromotionCampaignDelegate<ExtArgs>;

  /**
   * `prisma.promoCode`: Exposes CRUD operations for the **PromoCode** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PromoCodes
    * const promoCodes = await prisma.promoCode.findMany()
    * ```
    */
  get promoCode(): Prisma.PromoCodeDelegate<ExtArgs>;

  /**
   * `prisma.promoUsage`: Exposes CRUD operations for the **PromoUsage** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PromoUsages
    * const promoUsages = await prisma.promoUsage.findMany()
    * ```
    */
  get promoUsage(): Prisma.PromoUsageDelegate<ExtArgs>;

  /**
   * `prisma.adCarousel`: Exposes CRUD operations for the **AdCarousel** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AdCarousels
    * const adCarousels = await prisma.adCarousel.findMany()
    * ```
    */
  get adCarousel(): Prisma.AdCarouselDelegate<ExtArgs>;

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
    PromotionCampaign: 'PromotionCampaign',
    PromoCode: 'PromoCode',
    PromoUsage: 'PromoUsage',
    AdCarousel: 'AdCarousel',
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
      modelProps: "promotionCampaign" | "promoCode" | "promoUsage" | "adCarousel" | "outboxEvent"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      PromotionCampaign: {
        payload: Prisma.$PromotionCampaignPayload<ExtArgs>
        fields: Prisma.PromotionCampaignFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PromotionCampaignFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromotionCampaignPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PromotionCampaignFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromotionCampaignPayload>
          }
          findFirst: {
            args: Prisma.PromotionCampaignFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromotionCampaignPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PromotionCampaignFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromotionCampaignPayload>
          }
          findMany: {
            args: Prisma.PromotionCampaignFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromotionCampaignPayload>[]
          }
          create: {
            args: Prisma.PromotionCampaignCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromotionCampaignPayload>
          }
          createMany: {
            args: Prisma.PromotionCampaignCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PromotionCampaignCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromotionCampaignPayload>[]
          }
          delete: {
            args: Prisma.PromotionCampaignDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromotionCampaignPayload>
          }
          update: {
            args: Prisma.PromotionCampaignUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromotionCampaignPayload>
          }
          deleteMany: {
            args: Prisma.PromotionCampaignDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PromotionCampaignUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.PromotionCampaignUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromotionCampaignPayload>
          }
          aggregate: {
            args: Prisma.PromotionCampaignAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePromotionCampaign>
          }
          groupBy: {
            args: Prisma.PromotionCampaignGroupByArgs<ExtArgs>
            result: $Utils.Optional<PromotionCampaignGroupByOutputType>[]
          }
          count: {
            args: Prisma.PromotionCampaignCountArgs<ExtArgs>
            result: $Utils.Optional<PromotionCampaignCountAggregateOutputType> | number
          }
        }
      }
      PromoCode: {
        payload: Prisma.$PromoCodePayload<ExtArgs>
        fields: Prisma.PromoCodeFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PromoCodeFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromoCodePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PromoCodeFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromoCodePayload>
          }
          findFirst: {
            args: Prisma.PromoCodeFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromoCodePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PromoCodeFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromoCodePayload>
          }
          findMany: {
            args: Prisma.PromoCodeFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromoCodePayload>[]
          }
          create: {
            args: Prisma.PromoCodeCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromoCodePayload>
          }
          createMany: {
            args: Prisma.PromoCodeCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PromoCodeCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromoCodePayload>[]
          }
          delete: {
            args: Prisma.PromoCodeDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromoCodePayload>
          }
          update: {
            args: Prisma.PromoCodeUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromoCodePayload>
          }
          deleteMany: {
            args: Prisma.PromoCodeDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PromoCodeUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.PromoCodeUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromoCodePayload>
          }
          aggregate: {
            args: Prisma.PromoCodeAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePromoCode>
          }
          groupBy: {
            args: Prisma.PromoCodeGroupByArgs<ExtArgs>
            result: $Utils.Optional<PromoCodeGroupByOutputType>[]
          }
          count: {
            args: Prisma.PromoCodeCountArgs<ExtArgs>
            result: $Utils.Optional<PromoCodeCountAggregateOutputType> | number
          }
        }
      }
      PromoUsage: {
        payload: Prisma.$PromoUsagePayload<ExtArgs>
        fields: Prisma.PromoUsageFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PromoUsageFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromoUsagePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PromoUsageFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromoUsagePayload>
          }
          findFirst: {
            args: Prisma.PromoUsageFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromoUsagePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PromoUsageFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromoUsagePayload>
          }
          findMany: {
            args: Prisma.PromoUsageFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromoUsagePayload>[]
          }
          create: {
            args: Prisma.PromoUsageCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromoUsagePayload>
          }
          createMany: {
            args: Prisma.PromoUsageCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PromoUsageCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromoUsagePayload>[]
          }
          delete: {
            args: Prisma.PromoUsageDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromoUsagePayload>
          }
          update: {
            args: Prisma.PromoUsageUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromoUsagePayload>
          }
          deleteMany: {
            args: Prisma.PromoUsageDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PromoUsageUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.PromoUsageUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromoUsagePayload>
          }
          aggregate: {
            args: Prisma.PromoUsageAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePromoUsage>
          }
          groupBy: {
            args: Prisma.PromoUsageGroupByArgs<ExtArgs>
            result: $Utils.Optional<PromoUsageGroupByOutputType>[]
          }
          count: {
            args: Prisma.PromoUsageCountArgs<ExtArgs>
            result: $Utils.Optional<PromoUsageCountAggregateOutputType> | number
          }
        }
      }
      AdCarousel: {
        payload: Prisma.$AdCarouselPayload<ExtArgs>
        fields: Prisma.AdCarouselFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AdCarouselFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdCarouselPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AdCarouselFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdCarouselPayload>
          }
          findFirst: {
            args: Prisma.AdCarouselFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdCarouselPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AdCarouselFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdCarouselPayload>
          }
          findMany: {
            args: Prisma.AdCarouselFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdCarouselPayload>[]
          }
          create: {
            args: Prisma.AdCarouselCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdCarouselPayload>
          }
          createMany: {
            args: Prisma.AdCarouselCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AdCarouselCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdCarouselPayload>[]
          }
          delete: {
            args: Prisma.AdCarouselDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdCarouselPayload>
          }
          update: {
            args: Prisma.AdCarouselUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdCarouselPayload>
          }
          deleteMany: {
            args: Prisma.AdCarouselDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AdCarouselUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.AdCarouselUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdCarouselPayload>
          }
          aggregate: {
            args: Prisma.AdCarouselAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAdCarousel>
          }
          groupBy: {
            args: Prisma.AdCarouselGroupByArgs<ExtArgs>
            result: $Utils.Optional<AdCarouselGroupByOutputType>[]
          }
          count: {
            args: Prisma.AdCarouselCountArgs<ExtArgs>
            result: $Utils.Optional<AdCarouselCountAggregateOutputType> | number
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
   * Count Type PromotionCampaignCountOutputType
   */

  export type PromotionCampaignCountOutputType = {
    promoCodes: number
  }

  export type PromotionCampaignCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    promoCodes?: boolean | PromotionCampaignCountOutputTypeCountPromoCodesArgs
  }

  // Custom InputTypes
  /**
   * PromotionCampaignCountOutputType without action
   */
  export type PromotionCampaignCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromotionCampaignCountOutputType
     */
    select?: PromotionCampaignCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PromotionCampaignCountOutputType without action
   */
  export type PromotionCampaignCountOutputTypeCountPromoCodesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PromoCodeWhereInput
  }


  /**
   * Count Type PromoCodeCountOutputType
   */

  export type PromoCodeCountOutputType = {
    usages: number
  }

  export type PromoCodeCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    usages?: boolean | PromoCodeCountOutputTypeCountUsagesArgs
  }

  // Custom InputTypes
  /**
   * PromoCodeCountOutputType without action
   */
  export type PromoCodeCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromoCodeCountOutputType
     */
    select?: PromoCodeCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PromoCodeCountOutputType without action
   */
  export type PromoCodeCountOutputTypeCountUsagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PromoUsageWhereInput
  }


  /**
   * Models
   */

  /**
   * Model PromotionCampaign
   */

  export type AggregatePromotionCampaign = {
    _count: PromotionCampaignCountAggregateOutputType | null
    _avg: PromotionCampaignAvgAggregateOutputType | null
    _sum: PromotionCampaignSumAggregateOutputType | null
    _min: PromotionCampaignMinAggregateOutputType | null
    _max: PromotionCampaignMaxAggregateOutputType | null
  }

  export type PromotionCampaignAvgAggregateOutputType = {
    totalBudget: number | null
    spentBudget: number | null
    maxRedemptions: number | null
    totalRedemptions: number | null
    version: number | null
  }

  export type PromotionCampaignSumAggregateOutputType = {
    totalBudget: bigint | null
    spentBudget: bigint | null
    maxRedemptions: number | null
    totalRedemptions: number | null
    version: number | null
  }

  export type PromotionCampaignMinAggregateOutputType = {
    id: string | null
    name: string | null
    description: string | null
    totalBudget: bigint | null
    spentBudget: bigint | null
    maxRedemptions: number | null
    totalRedemptions: number | null
    startsAt: Date | null
    endsAt: Date | null
    status: string | null
    createdAt: Date | null
    updatedAt: Date | null
    publishedAt: Date | null
    version: number | null
  }

  export type PromotionCampaignMaxAggregateOutputType = {
    id: string | null
    name: string | null
    description: string | null
    totalBudget: bigint | null
    spentBudget: bigint | null
    maxRedemptions: number | null
    totalRedemptions: number | null
    startsAt: Date | null
    endsAt: Date | null
    status: string | null
    createdAt: Date | null
    updatedAt: Date | null
    publishedAt: Date | null
    version: number | null
  }

  export type PromotionCampaignCountAggregateOutputType = {
    id: number
    name: number
    description: number
    targetSegment: number
    targetCountries: number
    targetCustomerTypes: number
    totalBudget: number
    spentBudget: number
    maxRedemptions: number
    totalRedemptions: number
    startsAt: number
    endsAt: number
    status: number
    createdBy: number
    updatedBy: number
    publishedBy: number
    createdAt: number
    updatedAt: number
    publishedAt: number
    version: number
    _all: number
  }


  export type PromotionCampaignAvgAggregateInputType = {
    totalBudget?: true
    spentBudget?: true
    maxRedemptions?: true
    totalRedemptions?: true
    version?: true
  }

  export type PromotionCampaignSumAggregateInputType = {
    totalBudget?: true
    spentBudget?: true
    maxRedemptions?: true
    totalRedemptions?: true
    version?: true
  }

  export type PromotionCampaignMinAggregateInputType = {
    id?: true
    name?: true
    description?: true
    totalBudget?: true
    spentBudget?: true
    maxRedemptions?: true
    totalRedemptions?: true
    startsAt?: true
    endsAt?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    publishedAt?: true
    version?: true
  }

  export type PromotionCampaignMaxAggregateInputType = {
    id?: true
    name?: true
    description?: true
    totalBudget?: true
    spentBudget?: true
    maxRedemptions?: true
    totalRedemptions?: true
    startsAt?: true
    endsAt?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    publishedAt?: true
    version?: true
  }

  export type PromotionCampaignCountAggregateInputType = {
    id?: true
    name?: true
    description?: true
    targetSegment?: true
    targetCountries?: true
    targetCustomerTypes?: true
    totalBudget?: true
    spentBudget?: true
    maxRedemptions?: true
    totalRedemptions?: true
    startsAt?: true
    endsAt?: true
    status?: true
    createdBy?: true
    updatedBy?: true
    publishedBy?: true
    createdAt?: true
    updatedAt?: true
    publishedAt?: true
    version?: true
    _all?: true
  }

  export type PromotionCampaignAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PromotionCampaign to aggregate.
     */
    where?: PromotionCampaignWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PromotionCampaigns to fetch.
     */
    orderBy?: PromotionCampaignOrderByWithRelationInput | PromotionCampaignOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PromotionCampaignWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PromotionCampaigns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PromotionCampaigns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PromotionCampaigns
    **/
    _count?: true | PromotionCampaignCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PromotionCampaignAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PromotionCampaignSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PromotionCampaignMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PromotionCampaignMaxAggregateInputType
  }

  export type GetPromotionCampaignAggregateType<T extends PromotionCampaignAggregateArgs> = {
        [P in keyof T & keyof AggregatePromotionCampaign]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePromotionCampaign[P]>
      : GetScalarType<T[P], AggregatePromotionCampaign[P]>
  }




  export type PromotionCampaignGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PromotionCampaignWhereInput
    orderBy?: PromotionCampaignOrderByWithAggregationInput | PromotionCampaignOrderByWithAggregationInput[]
    by: PromotionCampaignScalarFieldEnum[] | PromotionCampaignScalarFieldEnum
    having?: PromotionCampaignScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PromotionCampaignCountAggregateInputType | true
    _avg?: PromotionCampaignAvgAggregateInputType
    _sum?: PromotionCampaignSumAggregateInputType
    _min?: PromotionCampaignMinAggregateInputType
    _max?: PromotionCampaignMaxAggregateInputType
  }

  export type PromotionCampaignGroupByOutputType = {
    id: string
    name: string
    description: string | null
    targetSegment: string[]
    targetCountries: string[]
    targetCustomerTypes: string[]
    totalBudget: bigint | null
    spentBudget: bigint
    maxRedemptions: number | null
    totalRedemptions: number
    startsAt: Date
    endsAt: Date
    status: string
    createdBy: JsonValue
    updatedBy: JsonValue | null
    publishedBy: JsonValue | null
    createdAt: Date
    updatedAt: Date
    publishedAt: Date | null
    version: number
    _count: PromotionCampaignCountAggregateOutputType | null
    _avg: PromotionCampaignAvgAggregateOutputType | null
    _sum: PromotionCampaignSumAggregateOutputType | null
    _min: PromotionCampaignMinAggregateOutputType | null
    _max: PromotionCampaignMaxAggregateOutputType | null
  }

  type GetPromotionCampaignGroupByPayload<T extends PromotionCampaignGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PromotionCampaignGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PromotionCampaignGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PromotionCampaignGroupByOutputType[P]>
            : GetScalarType<T[P], PromotionCampaignGroupByOutputType[P]>
        }
      >
    >


  export type PromotionCampaignSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    targetSegment?: boolean
    targetCountries?: boolean
    targetCustomerTypes?: boolean
    totalBudget?: boolean
    spentBudget?: boolean
    maxRedemptions?: boolean
    totalRedemptions?: boolean
    startsAt?: boolean
    endsAt?: boolean
    status?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    publishedBy?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    publishedAt?: boolean
    version?: boolean
    promoCodes?: boolean | PromotionCampaign$promoCodesArgs<ExtArgs>
    _count?: boolean | PromotionCampaignCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["promotionCampaign"]>

  export type PromotionCampaignSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    targetSegment?: boolean
    targetCountries?: boolean
    targetCustomerTypes?: boolean
    totalBudget?: boolean
    spentBudget?: boolean
    maxRedemptions?: boolean
    totalRedemptions?: boolean
    startsAt?: boolean
    endsAt?: boolean
    status?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    publishedBy?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    publishedAt?: boolean
    version?: boolean
  }, ExtArgs["result"]["promotionCampaign"]>

  export type PromotionCampaignSelectScalar = {
    id?: boolean
    name?: boolean
    description?: boolean
    targetSegment?: boolean
    targetCountries?: boolean
    targetCustomerTypes?: boolean
    totalBudget?: boolean
    spentBudget?: boolean
    maxRedemptions?: boolean
    totalRedemptions?: boolean
    startsAt?: boolean
    endsAt?: boolean
    status?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    publishedBy?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    publishedAt?: boolean
    version?: boolean
  }

  export type PromotionCampaignInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    promoCodes?: boolean | PromotionCampaign$promoCodesArgs<ExtArgs>
    _count?: boolean | PromotionCampaignCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type PromotionCampaignIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $PromotionCampaignPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PromotionCampaign"
    objects: {
      promoCodes: Prisma.$PromoCodePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      description: string | null
      targetSegment: string[]
      targetCountries: string[]
      targetCustomerTypes: string[]
      totalBudget: bigint | null
      spentBudget: bigint
      maxRedemptions: number | null
      totalRedemptions: number
      startsAt: Date
      endsAt: Date
      status: string
      createdBy: Prisma.JsonValue
      updatedBy: Prisma.JsonValue | null
      publishedBy: Prisma.JsonValue | null
      createdAt: Date
      updatedAt: Date
      publishedAt: Date | null
      version: number
    }, ExtArgs["result"]["promotionCampaign"]>
    composites: {}
  }

  type PromotionCampaignGetPayload<S extends boolean | null | undefined | PromotionCampaignDefaultArgs> = $Result.GetResult<Prisma.$PromotionCampaignPayload, S>

  type PromotionCampaignCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<PromotionCampaignFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: PromotionCampaignCountAggregateInputType | true
    }

  export interface PromotionCampaignDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PromotionCampaign'], meta: { name: 'PromotionCampaign' } }
    /**
     * Find zero or one PromotionCampaign that matches the filter.
     * @param {PromotionCampaignFindUniqueArgs} args - Arguments to find a PromotionCampaign
     * @example
     * // Get one PromotionCampaign
     * const promotionCampaign = await prisma.promotionCampaign.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PromotionCampaignFindUniqueArgs>(args: SelectSubset<T, PromotionCampaignFindUniqueArgs<ExtArgs>>): Prisma__PromotionCampaignClient<$Result.GetResult<Prisma.$PromotionCampaignPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one PromotionCampaign that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {PromotionCampaignFindUniqueOrThrowArgs} args - Arguments to find a PromotionCampaign
     * @example
     * // Get one PromotionCampaign
     * const promotionCampaign = await prisma.promotionCampaign.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PromotionCampaignFindUniqueOrThrowArgs>(args: SelectSubset<T, PromotionCampaignFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PromotionCampaignClient<$Result.GetResult<Prisma.$PromotionCampaignPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first PromotionCampaign that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromotionCampaignFindFirstArgs} args - Arguments to find a PromotionCampaign
     * @example
     * // Get one PromotionCampaign
     * const promotionCampaign = await prisma.promotionCampaign.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PromotionCampaignFindFirstArgs>(args?: SelectSubset<T, PromotionCampaignFindFirstArgs<ExtArgs>>): Prisma__PromotionCampaignClient<$Result.GetResult<Prisma.$PromotionCampaignPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first PromotionCampaign that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromotionCampaignFindFirstOrThrowArgs} args - Arguments to find a PromotionCampaign
     * @example
     * // Get one PromotionCampaign
     * const promotionCampaign = await prisma.promotionCampaign.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PromotionCampaignFindFirstOrThrowArgs>(args?: SelectSubset<T, PromotionCampaignFindFirstOrThrowArgs<ExtArgs>>): Prisma__PromotionCampaignClient<$Result.GetResult<Prisma.$PromotionCampaignPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more PromotionCampaigns that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromotionCampaignFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PromotionCampaigns
     * const promotionCampaigns = await prisma.promotionCampaign.findMany()
     * 
     * // Get first 10 PromotionCampaigns
     * const promotionCampaigns = await prisma.promotionCampaign.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const promotionCampaignWithIdOnly = await prisma.promotionCampaign.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PromotionCampaignFindManyArgs>(args?: SelectSubset<T, PromotionCampaignFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PromotionCampaignPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a PromotionCampaign.
     * @param {PromotionCampaignCreateArgs} args - Arguments to create a PromotionCampaign.
     * @example
     * // Create one PromotionCampaign
     * const PromotionCampaign = await prisma.promotionCampaign.create({
     *   data: {
     *     // ... data to create a PromotionCampaign
     *   }
     * })
     * 
     */
    create<T extends PromotionCampaignCreateArgs>(args: SelectSubset<T, PromotionCampaignCreateArgs<ExtArgs>>): Prisma__PromotionCampaignClient<$Result.GetResult<Prisma.$PromotionCampaignPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many PromotionCampaigns.
     * @param {PromotionCampaignCreateManyArgs} args - Arguments to create many PromotionCampaigns.
     * @example
     * // Create many PromotionCampaigns
     * const promotionCampaign = await prisma.promotionCampaign.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PromotionCampaignCreateManyArgs>(args?: SelectSubset<T, PromotionCampaignCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PromotionCampaigns and returns the data saved in the database.
     * @param {PromotionCampaignCreateManyAndReturnArgs} args - Arguments to create many PromotionCampaigns.
     * @example
     * // Create many PromotionCampaigns
     * const promotionCampaign = await prisma.promotionCampaign.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PromotionCampaigns and only return the `id`
     * const promotionCampaignWithIdOnly = await prisma.promotionCampaign.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PromotionCampaignCreateManyAndReturnArgs>(args?: SelectSubset<T, PromotionCampaignCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PromotionCampaignPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a PromotionCampaign.
     * @param {PromotionCampaignDeleteArgs} args - Arguments to delete one PromotionCampaign.
     * @example
     * // Delete one PromotionCampaign
     * const PromotionCampaign = await prisma.promotionCampaign.delete({
     *   where: {
     *     // ... filter to delete one PromotionCampaign
     *   }
     * })
     * 
     */
    delete<T extends PromotionCampaignDeleteArgs>(args: SelectSubset<T, PromotionCampaignDeleteArgs<ExtArgs>>): Prisma__PromotionCampaignClient<$Result.GetResult<Prisma.$PromotionCampaignPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one PromotionCampaign.
     * @param {PromotionCampaignUpdateArgs} args - Arguments to update one PromotionCampaign.
     * @example
     * // Update one PromotionCampaign
     * const promotionCampaign = await prisma.promotionCampaign.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PromotionCampaignUpdateArgs>(args: SelectSubset<T, PromotionCampaignUpdateArgs<ExtArgs>>): Prisma__PromotionCampaignClient<$Result.GetResult<Prisma.$PromotionCampaignPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more PromotionCampaigns.
     * @param {PromotionCampaignDeleteManyArgs} args - Arguments to filter PromotionCampaigns to delete.
     * @example
     * // Delete a few PromotionCampaigns
     * const { count } = await prisma.promotionCampaign.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PromotionCampaignDeleteManyArgs>(args?: SelectSubset<T, PromotionCampaignDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PromotionCampaigns.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromotionCampaignUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PromotionCampaigns
     * const promotionCampaign = await prisma.promotionCampaign.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PromotionCampaignUpdateManyArgs>(args: SelectSubset<T, PromotionCampaignUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one PromotionCampaign.
     * @param {PromotionCampaignUpsertArgs} args - Arguments to update or create a PromotionCampaign.
     * @example
     * // Update or create a PromotionCampaign
     * const promotionCampaign = await prisma.promotionCampaign.upsert({
     *   create: {
     *     // ... data to create a PromotionCampaign
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PromotionCampaign we want to update
     *   }
     * })
     */
    upsert<T extends PromotionCampaignUpsertArgs>(args: SelectSubset<T, PromotionCampaignUpsertArgs<ExtArgs>>): Prisma__PromotionCampaignClient<$Result.GetResult<Prisma.$PromotionCampaignPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of PromotionCampaigns.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromotionCampaignCountArgs} args - Arguments to filter PromotionCampaigns to count.
     * @example
     * // Count the number of PromotionCampaigns
     * const count = await prisma.promotionCampaign.count({
     *   where: {
     *     // ... the filter for the PromotionCampaigns we want to count
     *   }
     * })
    **/
    count<T extends PromotionCampaignCountArgs>(
      args?: Subset<T, PromotionCampaignCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PromotionCampaignCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PromotionCampaign.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromotionCampaignAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends PromotionCampaignAggregateArgs>(args: Subset<T, PromotionCampaignAggregateArgs>): Prisma.PrismaPromise<GetPromotionCampaignAggregateType<T>>

    /**
     * Group by PromotionCampaign.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromotionCampaignGroupByArgs} args - Group by arguments.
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
      T extends PromotionCampaignGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PromotionCampaignGroupByArgs['orderBy'] }
        : { orderBy?: PromotionCampaignGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, PromotionCampaignGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPromotionCampaignGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PromotionCampaign model
   */
  readonly fields: PromotionCampaignFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PromotionCampaign.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PromotionCampaignClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    promoCodes<T extends PromotionCampaign$promoCodesArgs<ExtArgs> = {}>(args?: Subset<T, PromotionCampaign$promoCodesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PromoCodePayload<ExtArgs>, T, "findMany"> | Null>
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
   * Fields of the PromotionCampaign model
   */ 
  interface PromotionCampaignFieldRefs {
    readonly id: FieldRef<"PromotionCampaign", 'String'>
    readonly name: FieldRef<"PromotionCampaign", 'String'>
    readonly description: FieldRef<"PromotionCampaign", 'String'>
    readonly targetSegment: FieldRef<"PromotionCampaign", 'String[]'>
    readonly targetCountries: FieldRef<"PromotionCampaign", 'String[]'>
    readonly targetCustomerTypes: FieldRef<"PromotionCampaign", 'String[]'>
    readonly totalBudget: FieldRef<"PromotionCampaign", 'BigInt'>
    readonly spentBudget: FieldRef<"PromotionCampaign", 'BigInt'>
    readonly maxRedemptions: FieldRef<"PromotionCampaign", 'Int'>
    readonly totalRedemptions: FieldRef<"PromotionCampaign", 'Int'>
    readonly startsAt: FieldRef<"PromotionCampaign", 'DateTime'>
    readonly endsAt: FieldRef<"PromotionCampaign", 'DateTime'>
    readonly status: FieldRef<"PromotionCampaign", 'String'>
    readonly createdBy: FieldRef<"PromotionCampaign", 'Json'>
    readonly updatedBy: FieldRef<"PromotionCampaign", 'Json'>
    readonly publishedBy: FieldRef<"PromotionCampaign", 'Json'>
    readonly createdAt: FieldRef<"PromotionCampaign", 'DateTime'>
    readonly updatedAt: FieldRef<"PromotionCampaign", 'DateTime'>
    readonly publishedAt: FieldRef<"PromotionCampaign", 'DateTime'>
    readonly version: FieldRef<"PromotionCampaign", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * PromotionCampaign findUnique
   */
  export type PromotionCampaignFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromotionCampaign
     */
    select?: PromotionCampaignSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromotionCampaignInclude<ExtArgs> | null
    /**
     * Filter, which PromotionCampaign to fetch.
     */
    where: PromotionCampaignWhereUniqueInput
  }

  /**
   * PromotionCampaign findUniqueOrThrow
   */
  export type PromotionCampaignFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromotionCampaign
     */
    select?: PromotionCampaignSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromotionCampaignInclude<ExtArgs> | null
    /**
     * Filter, which PromotionCampaign to fetch.
     */
    where: PromotionCampaignWhereUniqueInput
  }

  /**
   * PromotionCampaign findFirst
   */
  export type PromotionCampaignFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromotionCampaign
     */
    select?: PromotionCampaignSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromotionCampaignInclude<ExtArgs> | null
    /**
     * Filter, which PromotionCampaign to fetch.
     */
    where?: PromotionCampaignWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PromotionCampaigns to fetch.
     */
    orderBy?: PromotionCampaignOrderByWithRelationInput | PromotionCampaignOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PromotionCampaigns.
     */
    cursor?: PromotionCampaignWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PromotionCampaigns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PromotionCampaigns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PromotionCampaigns.
     */
    distinct?: PromotionCampaignScalarFieldEnum | PromotionCampaignScalarFieldEnum[]
  }

  /**
   * PromotionCampaign findFirstOrThrow
   */
  export type PromotionCampaignFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromotionCampaign
     */
    select?: PromotionCampaignSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromotionCampaignInclude<ExtArgs> | null
    /**
     * Filter, which PromotionCampaign to fetch.
     */
    where?: PromotionCampaignWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PromotionCampaigns to fetch.
     */
    orderBy?: PromotionCampaignOrderByWithRelationInput | PromotionCampaignOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PromotionCampaigns.
     */
    cursor?: PromotionCampaignWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PromotionCampaigns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PromotionCampaigns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PromotionCampaigns.
     */
    distinct?: PromotionCampaignScalarFieldEnum | PromotionCampaignScalarFieldEnum[]
  }

  /**
   * PromotionCampaign findMany
   */
  export type PromotionCampaignFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromotionCampaign
     */
    select?: PromotionCampaignSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromotionCampaignInclude<ExtArgs> | null
    /**
     * Filter, which PromotionCampaigns to fetch.
     */
    where?: PromotionCampaignWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PromotionCampaigns to fetch.
     */
    orderBy?: PromotionCampaignOrderByWithRelationInput | PromotionCampaignOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PromotionCampaigns.
     */
    cursor?: PromotionCampaignWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PromotionCampaigns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PromotionCampaigns.
     */
    skip?: number
    distinct?: PromotionCampaignScalarFieldEnum | PromotionCampaignScalarFieldEnum[]
  }

  /**
   * PromotionCampaign create
   */
  export type PromotionCampaignCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromotionCampaign
     */
    select?: PromotionCampaignSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromotionCampaignInclude<ExtArgs> | null
    /**
     * The data needed to create a PromotionCampaign.
     */
    data: XOR<PromotionCampaignCreateInput, PromotionCampaignUncheckedCreateInput>
  }

  /**
   * PromotionCampaign createMany
   */
  export type PromotionCampaignCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PromotionCampaigns.
     */
    data: PromotionCampaignCreateManyInput | PromotionCampaignCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PromotionCampaign createManyAndReturn
   */
  export type PromotionCampaignCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromotionCampaign
     */
    select?: PromotionCampaignSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many PromotionCampaigns.
     */
    data: PromotionCampaignCreateManyInput | PromotionCampaignCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PromotionCampaign update
   */
  export type PromotionCampaignUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromotionCampaign
     */
    select?: PromotionCampaignSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromotionCampaignInclude<ExtArgs> | null
    /**
     * The data needed to update a PromotionCampaign.
     */
    data: XOR<PromotionCampaignUpdateInput, PromotionCampaignUncheckedUpdateInput>
    /**
     * Choose, which PromotionCampaign to update.
     */
    where: PromotionCampaignWhereUniqueInput
  }

  /**
   * PromotionCampaign updateMany
   */
  export type PromotionCampaignUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PromotionCampaigns.
     */
    data: XOR<PromotionCampaignUpdateManyMutationInput, PromotionCampaignUncheckedUpdateManyInput>
    /**
     * Filter which PromotionCampaigns to update
     */
    where?: PromotionCampaignWhereInput
  }

  /**
   * PromotionCampaign upsert
   */
  export type PromotionCampaignUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromotionCampaign
     */
    select?: PromotionCampaignSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromotionCampaignInclude<ExtArgs> | null
    /**
     * The filter to search for the PromotionCampaign to update in case it exists.
     */
    where: PromotionCampaignWhereUniqueInput
    /**
     * In case the PromotionCampaign found by the `where` argument doesn't exist, create a new PromotionCampaign with this data.
     */
    create: XOR<PromotionCampaignCreateInput, PromotionCampaignUncheckedCreateInput>
    /**
     * In case the PromotionCampaign was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PromotionCampaignUpdateInput, PromotionCampaignUncheckedUpdateInput>
  }

  /**
   * PromotionCampaign delete
   */
  export type PromotionCampaignDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromotionCampaign
     */
    select?: PromotionCampaignSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromotionCampaignInclude<ExtArgs> | null
    /**
     * Filter which PromotionCampaign to delete.
     */
    where: PromotionCampaignWhereUniqueInput
  }

  /**
   * PromotionCampaign deleteMany
   */
  export type PromotionCampaignDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PromotionCampaigns to delete
     */
    where?: PromotionCampaignWhereInput
  }

  /**
   * PromotionCampaign.promoCodes
   */
  export type PromotionCampaign$promoCodesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromoCode
     */
    select?: PromoCodeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromoCodeInclude<ExtArgs> | null
    where?: PromoCodeWhereInput
    orderBy?: PromoCodeOrderByWithRelationInput | PromoCodeOrderByWithRelationInput[]
    cursor?: PromoCodeWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PromoCodeScalarFieldEnum | PromoCodeScalarFieldEnum[]
  }

  /**
   * PromotionCampaign without action
   */
  export type PromotionCampaignDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromotionCampaign
     */
    select?: PromotionCampaignSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromotionCampaignInclude<ExtArgs> | null
  }


  /**
   * Model PromoCode
   */

  export type AggregatePromoCode = {
    _count: PromoCodeCountAggregateOutputType | null
    _avg: PromoCodeAvgAggregateOutputType | null
    _sum: PromoCodeSumAggregateOutputType | null
    _min: PromoCodeMinAggregateOutputType | null
    _max: PromoCodeMaxAggregateOutputType | null
  }

  export type PromoCodeAvgAggregateOutputType = {
    discountValue: number | null
    maxDiscountAmount: number | null
    minOrderValue: number | null
    maxUsesTotal: number | null
    maxUsesPerCustomer: number | null
    currentUsageCount: number | null
    version: number | null
  }

  export type PromoCodeSumAggregateOutputType = {
    discountValue: bigint | null
    maxDiscountAmount: bigint | null
    minOrderValue: bigint | null
    maxUsesTotal: number | null
    maxUsesPerCustomer: number | null
    currentUsageCount: number | null
    version: number | null
  }

  export type PromoCodeMinAggregateOutputType = {
    id: string | null
    campaignId: string | null
    code: string | null
    discountType: string | null
    discountValue: bigint | null
    currency: string | null
    maxDiscountAmount: bigint | null
    minOrderValue: bigint | null
    maxUsesTotal: number | null
    maxUsesPerCustomer: number | null
    currentUsageCount: number | null
    validFrom: Date | null
    validUntil: Date | null
    isActive: boolean | null
    restrictToFirstOrder: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
    version: number | null
  }

  export type PromoCodeMaxAggregateOutputType = {
    id: string | null
    campaignId: string | null
    code: string | null
    discountType: string | null
    discountValue: bigint | null
    currency: string | null
    maxDiscountAmount: bigint | null
    minOrderValue: bigint | null
    maxUsesTotal: number | null
    maxUsesPerCustomer: number | null
    currentUsageCount: number | null
    validFrom: Date | null
    validUntil: Date | null
    isActive: boolean | null
    restrictToFirstOrder: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
    version: number | null
  }

  export type PromoCodeCountAggregateOutputType = {
    id: number
    campaignId: number
    code: number
    discountType: number
    discountValue: number
    currency: number
    maxDiscountAmount: number
    minOrderValue: number
    maxUsesTotal: number
    maxUsesPerCustomer: number
    currentUsageCount: number
    validFrom: number
    validUntil: number
    isActive: number
    applicableProductIds: number
    applicableCategoryIds: number
    excludedProductIds: number
    restrictToCustomerIds: number
    restrictToFirstOrder: number
    createdBy: number
    updatedBy: number
    createdAt: number
    updatedAt: number
    version: number
    _all: number
  }


  export type PromoCodeAvgAggregateInputType = {
    discountValue?: true
    maxDiscountAmount?: true
    minOrderValue?: true
    maxUsesTotal?: true
    maxUsesPerCustomer?: true
    currentUsageCount?: true
    version?: true
  }

  export type PromoCodeSumAggregateInputType = {
    discountValue?: true
    maxDiscountAmount?: true
    minOrderValue?: true
    maxUsesTotal?: true
    maxUsesPerCustomer?: true
    currentUsageCount?: true
    version?: true
  }

  export type PromoCodeMinAggregateInputType = {
    id?: true
    campaignId?: true
    code?: true
    discountType?: true
    discountValue?: true
    currency?: true
    maxDiscountAmount?: true
    minOrderValue?: true
    maxUsesTotal?: true
    maxUsesPerCustomer?: true
    currentUsageCount?: true
    validFrom?: true
    validUntil?: true
    isActive?: true
    restrictToFirstOrder?: true
    createdAt?: true
    updatedAt?: true
    version?: true
  }

  export type PromoCodeMaxAggregateInputType = {
    id?: true
    campaignId?: true
    code?: true
    discountType?: true
    discountValue?: true
    currency?: true
    maxDiscountAmount?: true
    minOrderValue?: true
    maxUsesTotal?: true
    maxUsesPerCustomer?: true
    currentUsageCount?: true
    validFrom?: true
    validUntil?: true
    isActive?: true
    restrictToFirstOrder?: true
    createdAt?: true
    updatedAt?: true
    version?: true
  }

  export type PromoCodeCountAggregateInputType = {
    id?: true
    campaignId?: true
    code?: true
    discountType?: true
    discountValue?: true
    currency?: true
    maxDiscountAmount?: true
    minOrderValue?: true
    maxUsesTotal?: true
    maxUsesPerCustomer?: true
    currentUsageCount?: true
    validFrom?: true
    validUntil?: true
    isActive?: true
    applicableProductIds?: true
    applicableCategoryIds?: true
    excludedProductIds?: true
    restrictToCustomerIds?: true
    restrictToFirstOrder?: true
    createdBy?: true
    updatedBy?: true
    createdAt?: true
    updatedAt?: true
    version?: true
    _all?: true
  }

  export type PromoCodeAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PromoCode to aggregate.
     */
    where?: PromoCodeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PromoCodes to fetch.
     */
    orderBy?: PromoCodeOrderByWithRelationInput | PromoCodeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PromoCodeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PromoCodes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PromoCodes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PromoCodes
    **/
    _count?: true | PromoCodeCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PromoCodeAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PromoCodeSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PromoCodeMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PromoCodeMaxAggregateInputType
  }

  export type GetPromoCodeAggregateType<T extends PromoCodeAggregateArgs> = {
        [P in keyof T & keyof AggregatePromoCode]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePromoCode[P]>
      : GetScalarType<T[P], AggregatePromoCode[P]>
  }




  export type PromoCodeGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PromoCodeWhereInput
    orderBy?: PromoCodeOrderByWithAggregationInput | PromoCodeOrderByWithAggregationInput[]
    by: PromoCodeScalarFieldEnum[] | PromoCodeScalarFieldEnum
    having?: PromoCodeScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PromoCodeCountAggregateInputType | true
    _avg?: PromoCodeAvgAggregateInputType
    _sum?: PromoCodeSumAggregateInputType
    _min?: PromoCodeMinAggregateInputType
    _max?: PromoCodeMaxAggregateInputType
  }

  export type PromoCodeGroupByOutputType = {
    id: string
    campaignId: string | null
    code: string
    discountType: string
    discountValue: bigint
    currency: string
    maxDiscountAmount: bigint | null
    minOrderValue: bigint | null
    maxUsesTotal: number | null
    maxUsesPerCustomer: number
    currentUsageCount: number
    validFrom: Date
    validUntil: Date
    isActive: boolean
    applicableProductIds: string[]
    applicableCategoryIds: string[]
    excludedProductIds: string[]
    restrictToCustomerIds: string[]
    restrictToFirstOrder: boolean
    createdBy: JsonValue
    updatedBy: JsonValue | null
    createdAt: Date
    updatedAt: Date
    version: number
    _count: PromoCodeCountAggregateOutputType | null
    _avg: PromoCodeAvgAggregateOutputType | null
    _sum: PromoCodeSumAggregateOutputType | null
    _min: PromoCodeMinAggregateOutputType | null
    _max: PromoCodeMaxAggregateOutputType | null
  }

  type GetPromoCodeGroupByPayload<T extends PromoCodeGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PromoCodeGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PromoCodeGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PromoCodeGroupByOutputType[P]>
            : GetScalarType<T[P], PromoCodeGroupByOutputType[P]>
        }
      >
    >


  export type PromoCodeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    campaignId?: boolean
    code?: boolean
    discountType?: boolean
    discountValue?: boolean
    currency?: boolean
    maxDiscountAmount?: boolean
    minOrderValue?: boolean
    maxUsesTotal?: boolean
    maxUsesPerCustomer?: boolean
    currentUsageCount?: boolean
    validFrom?: boolean
    validUntil?: boolean
    isActive?: boolean
    applicableProductIds?: boolean
    applicableCategoryIds?: boolean
    excludedProductIds?: boolean
    restrictToCustomerIds?: boolean
    restrictToFirstOrder?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    version?: boolean
    campaign?: boolean | PromoCode$campaignArgs<ExtArgs>
    usages?: boolean | PromoCode$usagesArgs<ExtArgs>
    _count?: boolean | PromoCodeCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["promoCode"]>

  export type PromoCodeSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    campaignId?: boolean
    code?: boolean
    discountType?: boolean
    discountValue?: boolean
    currency?: boolean
    maxDiscountAmount?: boolean
    minOrderValue?: boolean
    maxUsesTotal?: boolean
    maxUsesPerCustomer?: boolean
    currentUsageCount?: boolean
    validFrom?: boolean
    validUntil?: boolean
    isActive?: boolean
    applicableProductIds?: boolean
    applicableCategoryIds?: boolean
    excludedProductIds?: boolean
    restrictToCustomerIds?: boolean
    restrictToFirstOrder?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    version?: boolean
    campaign?: boolean | PromoCode$campaignArgs<ExtArgs>
  }, ExtArgs["result"]["promoCode"]>

  export type PromoCodeSelectScalar = {
    id?: boolean
    campaignId?: boolean
    code?: boolean
    discountType?: boolean
    discountValue?: boolean
    currency?: boolean
    maxDiscountAmount?: boolean
    minOrderValue?: boolean
    maxUsesTotal?: boolean
    maxUsesPerCustomer?: boolean
    currentUsageCount?: boolean
    validFrom?: boolean
    validUntil?: boolean
    isActive?: boolean
    applicableProductIds?: boolean
    applicableCategoryIds?: boolean
    excludedProductIds?: boolean
    restrictToCustomerIds?: boolean
    restrictToFirstOrder?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    version?: boolean
  }

  export type PromoCodeInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    campaign?: boolean | PromoCode$campaignArgs<ExtArgs>
    usages?: boolean | PromoCode$usagesArgs<ExtArgs>
    _count?: boolean | PromoCodeCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type PromoCodeIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    campaign?: boolean | PromoCode$campaignArgs<ExtArgs>
  }

  export type $PromoCodePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PromoCode"
    objects: {
      campaign: Prisma.$PromotionCampaignPayload<ExtArgs> | null
      usages: Prisma.$PromoUsagePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      campaignId: string | null
      code: string
      discountType: string
      discountValue: bigint
      currency: string
      maxDiscountAmount: bigint | null
      minOrderValue: bigint | null
      maxUsesTotal: number | null
      maxUsesPerCustomer: number
      currentUsageCount: number
      validFrom: Date
      validUntil: Date
      isActive: boolean
      applicableProductIds: string[]
      applicableCategoryIds: string[]
      excludedProductIds: string[]
      restrictToCustomerIds: string[]
      restrictToFirstOrder: boolean
      createdBy: Prisma.JsonValue
      updatedBy: Prisma.JsonValue | null
      createdAt: Date
      updatedAt: Date
      version: number
    }, ExtArgs["result"]["promoCode"]>
    composites: {}
  }

  type PromoCodeGetPayload<S extends boolean | null | undefined | PromoCodeDefaultArgs> = $Result.GetResult<Prisma.$PromoCodePayload, S>

  type PromoCodeCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<PromoCodeFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: PromoCodeCountAggregateInputType | true
    }

  export interface PromoCodeDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PromoCode'], meta: { name: 'PromoCode' } }
    /**
     * Find zero or one PromoCode that matches the filter.
     * @param {PromoCodeFindUniqueArgs} args - Arguments to find a PromoCode
     * @example
     * // Get one PromoCode
     * const promoCode = await prisma.promoCode.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PromoCodeFindUniqueArgs>(args: SelectSubset<T, PromoCodeFindUniqueArgs<ExtArgs>>): Prisma__PromoCodeClient<$Result.GetResult<Prisma.$PromoCodePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one PromoCode that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {PromoCodeFindUniqueOrThrowArgs} args - Arguments to find a PromoCode
     * @example
     * // Get one PromoCode
     * const promoCode = await prisma.promoCode.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PromoCodeFindUniqueOrThrowArgs>(args: SelectSubset<T, PromoCodeFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PromoCodeClient<$Result.GetResult<Prisma.$PromoCodePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first PromoCode that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromoCodeFindFirstArgs} args - Arguments to find a PromoCode
     * @example
     * // Get one PromoCode
     * const promoCode = await prisma.promoCode.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PromoCodeFindFirstArgs>(args?: SelectSubset<T, PromoCodeFindFirstArgs<ExtArgs>>): Prisma__PromoCodeClient<$Result.GetResult<Prisma.$PromoCodePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first PromoCode that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromoCodeFindFirstOrThrowArgs} args - Arguments to find a PromoCode
     * @example
     * // Get one PromoCode
     * const promoCode = await prisma.promoCode.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PromoCodeFindFirstOrThrowArgs>(args?: SelectSubset<T, PromoCodeFindFirstOrThrowArgs<ExtArgs>>): Prisma__PromoCodeClient<$Result.GetResult<Prisma.$PromoCodePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more PromoCodes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromoCodeFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PromoCodes
     * const promoCodes = await prisma.promoCode.findMany()
     * 
     * // Get first 10 PromoCodes
     * const promoCodes = await prisma.promoCode.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const promoCodeWithIdOnly = await prisma.promoCode.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PromoCodeFindManyArgs>(args?: SelectSubset<T, PromoCodeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PromoCodePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a PromoCode.
     * @param {PromoCodeCreateArgs} args - Arguments to create a PromoCode.
     * @example
     * // Create one PromoCode
     * const PromoCode = await prisma.promoCode.create({
     *   data: {
     *     // ... data to create a PromoCode
     *   }
     * })
     * 
     */
    create<T extends PromoCodeCreateArgs>(args: SelectSubset<T, PromoCodeCreateArgs<ExtArgs>>): Prisma__PromoCodeClient<$Result.GetResult<Prisma.$PromoCodePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many PromoCodes.
     * @param {PromoCodeCreateManyArgs} args - Arguments to create many PromoCodes.
     * @example
     * // Create many PromoCodes
     * const promoCode = await prisma.promoCode.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PromoCodeCreateManyArgs>(args?: SelectSubset<T, PromoCodeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PromoCodes and returns the data saved in the database.
     * @param {PromoCodeCreateManyAndReturnArgs} args - Arguments to create many PromoCodes.
     * @example
     * // Create many PromoCodes
     * const promoCode = await prisma.promoCode.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PromoCodes and only return the `id`
     * const promoCodeWithIdOnly = await prisma.promoCode.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PromoCodeCreateManyAndReturnArgs>(args?: SelectSubset<T, PromoCodeCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PromoCodePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a PromoCode.
     * @param {PromoCodeDeleteArgs} args - Arguments to delete one PromoCode.
     * @example
     * // Delete one PromoCode
     * const PromoCode = await prisma.promoCode.delete({
     *   where: {
     *     // ... filter to delete one PromoCode
     *   }
     * })
     * 
     */
    delete<T extends PromoCodeDeleteArgs>(args: SelectSubset<T, PromoCodeDeleteArgs<ExtArgs>>): Prisma__PromoCodeClient<$Result.GetResult<Prisma.$PromoCodePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one PromoCode.
     * @param {PromoCodeUpdateArgs} args - Arguments to update one PromoCode.
     * @example
     * // Update one PromoCode
     * const promoCode = await prisma.promoCode.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PromoCodeUpdateArgs>(args: SelectSubset<T, PromoCodeUpdateArgs<ExtArgs>>): Prisma__PromoCodeClient<$Result.GetResult<Prisma.$PromoCodePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more PromoCodes.
     * @param {PromoCodeDeleteManyArgs} args - Arguments to filter PromoCodes to delete.
     * @example
     * // Delete a few PromoCodes
     * const { count } = await prisma.promoCode.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PromoCodeDeleteManyArgs>(args?: SelectSubset<T, PromoCodeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PromoCodes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromoCodeUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PromoCodes
     * const promoCode = await prisma.promoCode.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PromoCodeUpdateManyArgs>(args: SelectSubset<T, PromoCodeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one PromoCode.
     * @param {PromoCodeUpsertArgs} args - Arguments to update or create a PromoCode.
     * @example
     * // Update or create a PromoCode
     * const promoCode = await prisma.promoCode.upsert({
     *   create: {
     *     // ... data to create a PromoCode
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PromoCode we want to update
     *   }
     * })
     */
    upsert<T extends PromoCodeUpsertArgs>(args: SelectSubset<T, PromoCodeUpsertArgs<ExtArgs>>): Prisma__PromoCodeClient<$Result.GetResult<Prisma.$PromoCodePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of PromoCodes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromoCodeCountArgs} args - Arguments to filter PromoCodes to count.
     * @example
     * // Count the number of PromoCodes
     * const count = await prisma.promoCode.count({
     *   where: {
     *     // ... the filter for the PromoCodes we want to count
     *   }
     * })
    **/
    count<T extends PromoCodeCountArgs>(
      args?: Subset<T, PromoCodeCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PromoCodeCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PromoCode.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromoCodeAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends PromoCodeAggregateArgs>(args: Subset<T, PromoCodeAggregateArgs>): Prisma.PrismaPromise<GetPromoCodeAggregateType<T>>

    /**
     * Group by PromoCode.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromoCodeGroupByArgs} args - Group by arguments.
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
      T extends PromoCodeGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PromoCodeGroupByArgs['orderBy'] }
        : { orderBy?: PromoCodeGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, PromoCodeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPromoCodeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PromoCode model
   */
  readonly fields: PromoCodeFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PromoCode.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PromoCodeClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    campaign<T extends PromoCode$campaignArgs<ExtArgs> = {}>(args?: Subset<T, PromoCode$campaignArgs<ExtArgs>>): Prisma__PromotionCampaignClient<$Result.GetResult<Prisma.$PromotionCampaignPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    usages<T extends PromoCode$usagesArgs<ExtArgs> = {}>(args?: Subset<T, PromoCode$usagesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PromoUsagePayload<ExtArgs>, T, "findMany"> | Null>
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
   * Fields of the PromoCode model
   */ 
  interface PromoCodeFieldRefs {
    readonly id: FieldRef<"PromoCode", 'String'>
    readonly campaignId: FieldRef<"PromoCode", 'String'>
    readonly code: FieldRef<"PromoCode", 'String'>
    readonly discountType: FieldRef<"PromoCode", 'String'>
    readonly discountValue: FieldRef<"PromoCode", 'BigInt'>
    readonly currency: FieldRef<"PromoCode", 'String'>
    readonly maxDiscountAmount: FieldRef<"PromoCode", 'BigInt'>
    readonly minOrderValue: FieldRef<"PromoCode", 'BigInt'>
    readonly maxUsesTotal: FieldRef<"PromoCode", 'Int'>
    readonly maxUsesPerCustomer: FieldRef<"PromoCode", 'Int'>
    readonly currentUsageCount: FieldRef<"PromoCode", 'Int'>
    readonly validFrom: FieldRef<"PromoCode", 'DateTime'>
    readonly validUntil: FieldRef<"PromoCode", 'DateTime'>
    readonly isActive: FieldRef<"PromoCode", 'Boolean'>
    readonly applicableProductIds: FieldRef<"PromoCode", 'String[]'>
    readonly applicableCategoryIds: FieldRef<"PromoCode", 'String[]'>
    readonly excludedProductIds: FieldRef<"PromoCode", 'String[]'>
    readonly restrictToCustomerIds: FieldRef<"PromoCode", 'String[]'>
    readonly restrictToFirstOrder: FieldRef<"PromoCode", 'Boolean'>
    readonly createdBy: FieldRef<"PromoCode", 'Json'>
    readonly updatedBy: FieldRef<"PromoCode", 'Json'>
    readonly createdAt: FieldRef<"PromoCode", 'DateTime'>
    readonly updatedAt: FieldRef<"PromoCode", 'DateTime'>
    readonly version: FieldRef<"PromoCode", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * PromoCode findUnique
   */
  export type PromoCodeFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromoCode
     */
    select?: PromoCodeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromoCodeInclude<ExtArgs> | null
    /**
     * Filter, which PromoCode to fetch.
     */
    where: PromoCodeWhereUniqueInput
  }

  /**
   * PromoCode findUniqueOrThrow
   */
  export type PromoCodeFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromoCode
     */
    select?: PromoCodeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromoCodeInclude<ExtArgs> | null
    /**
     * Filter, which PromoCode to fetch.
     */
    where: PromoCodeWhereUniqueInput
  }

  /**
   * PromoCode findFirst
   */
  export type PromoCodeFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromoCode
     */
    select?: PromoCodeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromoCodeInclude<ExtArgs> | null
    /**
     * Filter, which PromoCode to fetch.
     */
    where?: PromoCodeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PromoCodes to fetch.
     */
    orderBy?: PromoCodeOrderByWithRelationInput | PromoCodeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PromoCodes.
     */
    cursor?: PromoCodeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PromoCodes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PromoCodes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PromoCodes.
     */
    distinct?: PromoCodeScalarFieldEnum | PromoCodeScalarFieldEnum[]
  }

  /**
   * PromoCode findFirstOrThrow
   */
  export type PromoCodeFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromoCode
     */
    select?: PromoCodeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromoCodeInclude<ExtArgs> | null
    /**
     * Filter, which PromoCode to fetch.
     */
    where?: PromoCodeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PromoCodes to fetch.
     */
    orderBy?: PromoCodeOrderByWithRelationInput | PromoCodeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PromoCodes.
     */
    cursor?: PromoCodeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PromoCodes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PromoCodes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PromoCodes.
     */
    distinct?: PromoCodeScalarFieldEnum | PromoCodeScalarFieldEnum[]
  }

  /**
   * PromoCode findMany
   */
  export type PromoCodeFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromoCode
     */
    select?: PromoCodeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromoCodeInclude<ExtArgs> | null
    /**
     * Filter, which PromoCodes to fetch.
     */
    where?: PromoCodeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PromoCodes to fetch.
     */
    orderBy?: PromoCodeOrderByWithRelationInput | PromoCodeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PromoCodes.
     */
    cursor?: PromoCodeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PromoCodes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PromoCodes.
     */
    skip?: number
    distinct?: PromoCodeScalarFieldEnum | PromoCodeScalarFieldEnum[]
  }

  /**
   * PromoCode create
   */
  export type PromoCodeCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromoCode
     */
    select?: PromoCodeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromoCodeInclude<ExtArgs> | null
    /**
     * The data needed to create a PromoCode.
     */
    data: XOR<PromoCodeCreateInput, PromoCodeUncheckedCreateInput>
  }

  /**
   * PromoCode createMany
   */
  export type PromoCodeCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PromoCodes.
     */
    data: PromoCodeCreateManyInput | PromoCodeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PromoCode createManyAndReturn
   */
  export type PromoCodeCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromoCode
     */
    select?: PromoCodeSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many PromoCodes.
     */
    data: PromoCodeCreateManyInput | PromoCodeCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromoCodeIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PromoCode update
   */
  export type PromoCodeUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromoCode
     */
    select?: PromoCodeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromoCodeInclude<ExtArgs> | null
    /**
     * The data needed to update a PromoCode.
     */
    data: XOR<PromoCodeUpdateInput, PromoCodeUncheckedUpdateInput>
    /**
     * Choose, which PromoCode to update.
     */
    where: PromoCodeWhereUniqueInput
  }

  /**
   * PromoCode updateMany
   */
  export type PromoCodeUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PromoCodes.
     */
    data: XOR<PromoCodeUpdateManyMutationInput, PromoCodeUncheckedUpdateManyInput>
    /**
     * Filter which PromoCodes to update
     */
    where?: PromoCodeWhereInput
  }

  /**
   * PromoCode upsert
   */
  export type PromoCodeUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromoCode
     */
    select?: PromoCodeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromoCodeInclude<ExtArgs> | null
    /**
     * The filter to search for the PromoCode to update in case it exists.
     */
    where: PromoCodeWhereUniqueInput
    /**
     * In case the PromoCode found by the `where` argument doesn't exist, create a new PromoCode with this data.
     */
    create: XOR<PromoCodeCreateInput, PromoCodeUncheckedCreateInput>
    /**
     * In case the PromoCode was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PromoCodeUpdateInput, PromoCodeUncheckedUpdateInput>
  }

  /**
   * PromoCode delete
   */
  export type PromoCodeDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromoCode
     */
    select?: PromoCodeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromoCodeInclude<ExtArgs> | null
    /**
     * Filter which PromoCode to delete.
     */
    where: PromoCodeWhereUniqueInput
  }

  /**
   * PromoCode deleteMany
   */
  export type PromoCodeDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PromoCodes to delete
     */
    where?: PromoCodeWhereInput
  }

  /**
   * PromoCode.campaign
   */
  export type PromoCode$campaignArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromotionCampaign
     */
    select?: PromotionCampaignSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromotionCampaignInclude<ExtArgs> | null
    where?: PromotionCampaignWhereInput
  }

  /**
   * PromoCode.usages
   */
  export type PromoCode$usagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromoUsage
     */
    select?: PromoUsageSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromoUsageInclude<ExtArgs> | null
    where?: PromoUsageWhereInput
    orderBy?: PromoUsageOrderByWithRelationInput | PromoUsageOrderByWithRelationInput[]
    cursor?: PromoUsageWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PromoUsageScalarFieldEnum | PromoUsageScalarFieldEnum[]
  }

  /**
   * PromoCode without action
   */
  export type PromoCodeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromoCode
     */
    select?: PromoCodeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromoCodeInclude<ExtArgs> | null
  }


  /**
   * Model PromoUsage
   */

  export type AggregatePromoUsage = {
    _count: PromoUsageCountAggregateOutputType | null
    _avg: PromoUsageAvgAggregateOutputType | null
    _sum: PromoUsageSumAggregateOutputType | null
    _min: PromoUsageMinAggregateOutputType | null
    _max: PromoUsageMaxAggregateOutputType | null
  }

  export type PromoUsageAvgAggregateOutputType = {
    discountValue: number | null
    discountApplied: number | null
    orderTotalBefore: number | null
    orderTotalAfter: number | null
  }

  export type PromoUsageSumAggregateOutputType = {
    discountValue: bigint | null
    discountApplied: bigint | null
    orderTotalBefore: bigint | null
    orderTotalAfter: bigint | null
  }

  export type PromoUsageMinAggregateOutputType = {
    id: string | null
    promoCodeId: string | null
    orderId: string | null
    customerId: string | null
    discountType: string | null
    discountValue: bigint | null
    discountApplied: bigint | null
    currency: string | null
    orderTotalBefore: bigint | null
    orderTotalAfter: bigint | null
    usedAt: Date | null
  }

  export type PromoUsageMaxAggregateOutputType = {
    id: string | null
    promoCodeId: string | null
    orderId: string | null
    customerId: string | null
    discountType: string | null
    discountValue: bigint | null
    discountApplied: bigint | null
    currency: string | null
    orderTotalBefore: bigint | null
    orderTotalAfter: bigint | null
    usedAt: Date | null
  }

  export type PromoUsageCountAggregateOutputType = {
    id: number
    promoCodeId: number
    orderId: number
    customerId: number
    discountType: number
    discountValue: number
    discountApplied: number
    currency: number
    orderTotalBefore: number
    orderTotalAfter: number
    usedAt: number
    _all: number
  }


  export type PromoUsageAvgAggregateInputType = {
    discountValue?: true
    discountApplied?: true
    orderTotalBefore?: true
    orderTotalAfter?: true
  }

  export type PromoUsageSumAggregateInputType = {
    discountValue?: true
    discountApplied?: true
    orderTotalBefore?: true
    orderTotalAfter?: true
  }

  export type PromoUsageMinAggregateInputType = {
    id?: true
    promoCodeId?: true
    orderId?: true
    customerId?: true
    discountType?: true
    discountValue?: true
    discountApplied?: true
    currency?: true
    orderTotalBefore?: true
    orderTotalAfter?: true
    usedAt?: true
  }

  export type PromoUsageMaxAggregateInputType = {
    id?: true
    promoCodeId?: true
    orderId?: true
    customerId?: true
    discountType?: true
    discountValue?: true
    discountApplied?: true
    currency?: true
    orderTotalBefore?: true
    orderTotalAfter?: true
    usedAt?: true
  }

  export type PromoUsageCountAggregateInputType = {
    id?: true
    promoCodeId?: true
    orderId?: true
    customerId?: true
    discountType?: true
    discountValue?: true
    discountApplied?: true
    currency?: true
    orderTotalBefore?: true
    orderTotalAfter?: true
    usedAt?: true
    _all?: true
  }

  export type PromoUsageAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PromoUsage to aggregate.
     */
    where?: PromoUsageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PromoUsages to fetch.
     */
    orderBy?: PromoUsageOrderByWithRelationInput | PromoUsageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PromoUsageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PromoUsages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PromoUsages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PromoUsages
    **/
    _count?: true | PromoUsageCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PromoUsageAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PromoUsageSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PromoUsageMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PromoUsageMaxAggregateInputType
  }

  export type GetPromoUsageAggregateType<T extends PromoUsageAggregateArgs> = {
        [P in keyof T & keyof AggregatePromoUsage]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePromoUsage[P]>
      : GetScalarType<T[P], AggregatePromoUsage[P]>
  }




  export type PromoUsageGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PromoUsageWhereInput
    orderBy?: PromoUsageOrderByWithAggregationInput | PromoUsageOrderByWithAggregationInput[]
    by: PromoUsageScalarFieldEnum[] | PromoUsageScalarFieldEnum
    having?: PromoUsageScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PromoUsageCountAggregateInputType | true
    _avg?: PromoUsageAvgAggregateInputType
    _sum?: PromoUsageSumAggregateInputType
    _min?: PromoUsageMinAggregateInputType
    _max?: PromoUsageMaxAggregateInputType
  }

  export type PromoUsageGroupByOutputType = {
    id: string
    promoCodeId: string
    orderId: string
    customerId: string
    discountType: string
    discountValue: bigint
    discountApplied: bigint
    currency: string
    orderTotalBefore: bigint
    orderTotalAfter: bigint
    usedAt: Date
    _count: PromoUsageCountAggregateOutputType | null
    _avg: PromoUsageAvgAggregateOutputType | null
    _sum: PromoUsageSumAggregateOutputType | null
    _min: PromoUsageMinAggregateOutputType | null
    _max: PromoUsageMaxAggregateOutputType | null
  }

  type GetPromoUsageGroupByPayload<T extends PromoUsageGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PromoUsageGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PromoUsageGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PromoUsageGroupByOutputType[P]>
            : GetScalarType<T[P], PromoUsageGroupByOutputType[P]>
        }
      >
    >


  export type PromoUsageSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    promoCodeId?: boolean
    orderId?: boolean
    customerId?: boolean
    discountType?: boolean
    discountValue?: boolean
    discountApplied?: boolean
    currency?: boolean
    orderTotalBefore?: boolean
    orderTotalAfter?: boolean
    usedAt?: boolean
    promoCode?: boolean | PromoCodeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["promoUsage"]>

  export type PromoUsageSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    promoCodeId?: boolean
    orderId?: boolean
    customerId?: boolean
    discountType?: boolean
    discountValue?: boolean
    discountApplied?: boolean
    currency?: boolean
    orderTotalBefore?: boolean
    orderTotalAfter?: boolean
    usedAt?: boolean
    promoCode?: boolean | PromoCodeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["promoUsage"]>

  export type PromoUsageSelectScalar = {
    id?: boolean
    promoCodeId?: boolean
    orderId?: boolean
    customerId?: boolean
    discountType?: boolean
    discountValue?: boolean
    discountApplied?: boolean
    currency?: boolean
    orderTotalBefore?: boolean
    orderTotalAfter?: boolean
    usedAt?: boolean
  }

  export type PromoUsageInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    promoCode?: boolean | PromoCodeDefaultArgs<ExtArgs>
  }
  export type PromoUsageIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    promoCode?: boolean | PromoCodeDefaultArgs<ExtArgs>
  }

  export type $PromoUsagePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PromoUsage"
    objects: {
      promoCode: Prisma.$PromoCodePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      promoCodeId: string
      orderId: string
      customerId: string
      discountType: string
      discountValue: bigint
      discountApplied: bigint
      currency: string
      orderTotalBefore: bigint
      orderTotalAfter: bigint
      usedAt: Date
    }, ExtArgs["result"]["promoUsage"]>
    composites: {}
  }

  type PromoUsageGetPayload<S extends boolean | null | undefined | PromoUsageDefaultArgs> = $Result.GetResult<Prisma.$PromoUsagePayload, S>

  type PromoUsageCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<PromoUsageFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: PromoUsageCountAggregateInputType | true
    }

  export interface PromoUsageDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PromoUsage'], meta: { name: 'PromoUsage' } }
    /**
     * Find zero or one PromoUsage that matches the filter.
     * @param {PromoUsageFindUniqueArgs} args - Arguments to find a PromoUsage
     * @example
     * // Get one PromoUsage
     * const promoUsage = await prisma.promoUsage.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PromoUsageFindUniqueArgs>(args: SelectSubset<T, PromoUsageFindUniqueArgs<ExtArgs>>): Prisma__PromoUsageClient<$Result.GetResult<Prisma.$PromoUsagePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one PromoUsage that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {PromoUsageFindUniqueOrThrowArgs} args - Arguments to find a PromoUsage
     * @example
     * // Get one PromoUsage
     * const promoUsage = await prisma.promoUsage.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PromoUsageFindUniqueOrThrowArgs>(args: SelectSubset<T, PromoUsageFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PromoUsageClient<$Result.GetResult<Prisma.$PromoUsagePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first PromoUsage that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromoUsageFindFirstArgs} args - Arguments to find a PromoUsage
     * @example
     * // Get one PromoUsage
     * const promoUsage = await prisma.promoUsage.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PromoUsageFindFirstArgs>(args?: SelectSubset<T, PromoUsageFindFirstArgs<ExtArgs>>): Prisma__PromoUsageClient<$Result.GetResult<Prisma.$PromoUsagePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first PromoUsage that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromoUsageFindFirstOrThrowArgs} args - Arguments to find a PromoUsage
     * @example
     * // Get one PromoUsage
     * const promoUsage = await prisma.promoUsage.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PromoUsageFindFirstOrThrowArgs>(args?: SelectSubset<T, PromoUsageFindFirstOrThrowArgs<ExtArgs>>): Prisma__PromoUsageClient<$Result.GetResult<Prisma.$PromoUsagePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more PromoUsages that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromoUsageFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PromoUsages
     * const promoUsages = await prisma.promoUsage.findMany()
     * 
     * // Get first 10 PromoUsages
     * const promoUsages = await prisma.promoUsage.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const promoUsageWithIdOnly = await prisma.promoUsage.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PromoUsageFindManyArgs>(args?: SelectSubset<T, PromoUsageFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PromoUsagePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a PromoUsage.
     * @param {PromoUsageCreateArgs} args - Arguments to create a PromoUsage.
     * @example
     * // Create one PromoUsage
     * const PromoUsage = await prisma.promoUsage.create({
     *   data: {
     *     // ... data to create a PromoUsage
     *   }
     * })
     * 
     */
    create<T extends PromoUsageCreateArgs>(args: SelectSubset<T, PromoUsageCreateArgs<ExtArgs>>): Prisma__PromoUsageClient<$Result.GetResult<Prisma.$PromoUsagePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many PromoUsages.
     * @param {PromoUsageCreateManyArgs} args - Arguments to create many PromoUsages.
     * @example
     * // Create many PromoUsages
     * const promoUsage = await prisma.promoUsage.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PromoUsageCreateManyArgs>(args?: SelectSubset<T, PromoUsageCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PromoUsages and returns the data saved in the database.
     * @param {PromoUsageCreateManyAndReturnArgs} args - Arguments to create many PromoUsages.
     * @example
     * // Create many PromoUsages
     * const promoUsage = await prisma.promoUsage.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PromoUsages and only return the `id`
     * const promoUsageWithIdOnly = await prisma.promoUsage.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PromoUsageCreateManyAndReturnArgs>(args?: SelectSubset<T, PromoUsageCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PromoUsagePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a PromoUsage.
     * @param {PromoUsageDeleteArgs} args - Arguments to delete one PromoUsage.
     * @example
     * // Delete one PromoUsage
     * const PromoUsage = await prisma.promoUsage.delete({
     *   where: {
     *     // ... filter to delete one PromoUsage
     *   }
     * })
     * 
     */
    delete<T extends PromoUsageDeleteArgs>(args: SelectSubset<T, PromoUsageDeleteArgs<ExtArgs>>): Prisma__PromoUsageClient<$Result.GetResult<Prisma.$PromoUsagePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one PromoUsage.
     * @param {PromoUsageUpdateArgs} args - Arguments to update one PromoUsage.
     * @example
     * // Update one PromoUsage
     * const promoUsage = await prisma.promoUsage.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PromoUsageUpdateArgs>(args: SelectSubset<T, PromoUsageUpdateArgs<ExtArgs>>): Prisma__PromoUsageClient<$Result.GetResult<Prisma.$PromoUsagePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more PromoUsages.
     * @param {PromoUsageDeleteManyArgs} args - Arguments to filter PromoUsages to delete.
     * @example
     * // Delete a few PromoUsages
     * const { count } = await prisma.promoUsage.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PromoUsageDeleteManyArgs>(args?: SelectSubset<T, PromoUsageDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PromoUsages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromoUsageUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PromoUsages
     * const promoUsage = await prisma.promoUsage.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PromoUsageUpdateManyArgs>(args: SelectSubset<T, PromoUsageUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one PromoUsage.
     * @param {PromoUsageUpsertArgs} args - Arguments to update or create a PromoUsage.
     * @example
     * // Update or create a PromoUsage
     * const promoUsage = await prisma.promoUsage.upsert({
     *   create: {
     *     // ... data to create a PromoUsage
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PromoUsage we want to update
     *   }
     * })
     */
    upsert<T extends PromoUsageUpsertArgs>(args: SelectSubset<T, PromoUsageUpsertArgs<ExtArgs>>): Prisma__PromoUsageClient<$Result.GetResult<Prisma.$PromoUsagePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of PromoUsages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromoUsageCountArgs} args - Arguments to filter PromoUsages to count.
     * @example
     * // Count the number of PromoUsages
     * const count = await prisma.promoUsage.count({
     *   where: {
     *     // ... the filter for the PromoUsages we want to count
     *   }
     * })
    **/
    count<T extends PromoUsageCountArgs>(
      args?: Subset<T, PromoUsageCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PromoUsageCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PromoUsage.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromoUsageAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends PromoUsageAggregateArgs>(args: Subset<T, PromoUsageAggregateArgs>): Prisma.PrismaPromise<GetPromoUsageAggregateType<T>>

    /**
     * Group by PromoUsage.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromoUsageGroupByArgs} args - Group by arguments.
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
      T extends PromoUsageGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PromoUsageGroupByArgs['orderBy'] }
        : { orderBy?: PromoUsageGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, PromoUsageGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPromoUsageGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PromoUsage model
   */
  readonly fields: PromoUsageFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PromoUsage.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PromoUsageClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    promoCode<T extends PromoCodeDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PromoCodeDefaultArgs<ExtArgs>>): Prisma__PromoCodeClient<$Result.GetResult<Prisma.$PromoCodePayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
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
   * Fields of the PromoUsage model
   */ 
  interface PromoUsageFieldRefs {
    readonly id: FieldRef<"PromoUsage", 'String'>
    readonly promoCodeId: FieldRef<"PromoUsage", 'String'>
    readonly orderId: FieldRef<"PromoUsage", 'String'>
    readonly customerId: FieldRef<"PromoUsage", 'String'>
    readonly discountType: FieldRef<"PromoUsage", 'String'>
    readonly discountValue: FieldRef<"PromoUsage", 'BigInt'>
    readonly discountApplied: FieldRef<"PromoUsage", 'BigInt'>
    readonly currency: FieldRef<"PromoUsage", 'String'>
    readonly orderTotalBefore: FieldRef<"PromoUsage", 'BigInt'>
    readonly orderTotalAfter: FieldRef<"PromoUsage", 'BigInt'>
    readonly usedAt: FieldRef<"PromoUsage", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PromoUsage findUnique
   */
  export type PromoUsageFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromoUsage
     */
    select?: PromoUsageSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromoUsageInclude<ExtArgs> | null
    /**
     * Filter, which PromoUsage to fetch.
     */
    where: PromoUsageWhereUniqueInput
  }

  /**
   * PromoUsage findUniqueOrThrow
   */
  export type PromoUsageFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromoUsage
     */
    select?: PromoUsageSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromoUsageInclude<ExtArgs> | null
    /**
     * Filter, which PromoUsage to fetch.
     */
    where: PromoUsageWhereUniqueInput
  }

  /**
   * PromoUsage findFirst
   */
  export type PromoUsageFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromoUsage
     */
    select?: PromoUsageSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromoUsageInclude<ExtArgs> | null
    /**
     * Filter, which PromoUsage to fetch.
     */
    where?: PromoUsageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PromoUsages to fetch.
     */
    orderBy?: PromoUsageOrderByWithRelationInput | PromoUsageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PromoUsages.
     */
    cursor?: PromoUsageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PromoUsages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PromoUsages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PromoUsages.
     */
    distinct?: PromoUsageScalarFieldEnum | PromoUsageScalarFieldEnum[]
  }

  /**
   * PromoUsage findFirstOrThrow
   */
  export type PromoUsageFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromoUsage
     */
    select?: PromoUsageSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromoUsageInclude<ExtArgs> | null
    /**
     * Filter, which PromoUsage to fetch.
     */
    where?: PromoUsageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PromoUsages to fetch.
     */
    orderBy?: PromoUsageOrderByWithRelationInput | PromoUsageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PromoUsages.
     */
    cursor?: PromoUsageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PromoUsages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PromoUsages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PromoUsages.
     */
    distinct?: PromoUsageScalarFieldEnum | PromoUsageScalarFieldEnum[]
  }

  /**
   * PromoUsage findMany
   */
  export type PromoUsageFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromoUsage
     */
    select?: PromoUsageSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromoUsageInclude<ExtArgs> | null
    /**
     * Filter, which PromoUsages to fetch.
     */
    where?: PromoUsageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PromoUsages to fetch.
     */
    orderBy?: PromoUsageOrderByWithRelationInput | PromoUsageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PromoUsages.
     */
    cursor?: PromoUsageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PromoUsages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PromoUsages.
     */
    skip?: number
    distinct?: PromoUsageScalarFieldEnum | PromoUsageScalarFieldEnum[]
  }

  /**
   * PromoUsage create
   */
  export type PromoUsageCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromoUsage
     */
    select?: PromoUsageSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromoUsageInclude<ExtArgs> | null
    /**
     * The data needed to create a PromoUsage.
     */
    data: XOR<PromoUsageCreateInput, PromoUsageUncheckedCreateInput>
  }

  /**
   * PromoUsage createMany
   */
  export type PromoUsageCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PromoUsages.
     */
    data: PromoUsageCreateManyInput | PromoUsageCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PromoUsage createManyAndReturn
   */
  export type PromoUsageCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromoUsage
     */
    select?: PromoUsageSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many PromoUsages.
     */
    data: PromoUsageCreateManyInput | PromoUsageCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromoUsageIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PromoUsage update
   */
  export type PromoUsageUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromoUsage
     */
    select?: PromoUsageSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromoUsageInclude<ExtArgs> | null
    /**
     * The data needed to update a PromoUsage.
     */
    data: XOR<PromoUsageUpdateInput, PromoUsageUncheckedUpdateInput>
    /**
     * Choose, which PromoUsage to update.
     */
    where: PromoUsageWhereUniqueInput
  }

  /**
   * PromoUsage updateMany
   */
  export type PromoUsageUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PromoUsages.
     */
    data: XOR<PromoUsageUpdateManyMutationInput, PromoUsageUncheckedUpdateManyInput>
    /**
     * Filter which PromoUsages to update
     */
    where?: PromoUsageWhereInput
  }

  /**
   * PromoUsage upsert
   */
  export type PromoUsageUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromoUsage
     */
    select?: PromoUsageSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromoUsageInclude<ExtArgs> | null
    /**
     * The filter to search for the PromoUsage to update in case it exists.
     */
    where: PromoUsageWhereUniqueInput
    /**
     * In case the PromoUsage found by the `where` argument doesn't exist, create a new PromoUsage with this data.
     */
    create: XOR<PromoUsageCreateInput, PromoUsageUncheckedCreateInput>
    /**
     * In case the PromoUsage was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PromoUsageUpdateInput, PromoUsageUncheckedUpdateInput>
  }

  /**
   * PromoUsage delete
   */
  export type PromoUsageDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromoUsage
     */
    select?: PromoUsageSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromoUsageInclude<ExtArgs> | null
    /**
     * Filter which PromoUsage to delete.
     */
    where: PromoUsageWhereUniqueInput
  }

  /**
   * PromoUsage deleteMany
   */
  export type PromoUsageDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PromoUsages to delete
     */
    where?: PromoUsageWhereInput
  }

  /**
   * PromoUsage without action
   */
  export type PromoUsageDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromoUsage
     */
    select?: PromoUsageSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromoUsageInclude<ExtArgs> | null
  }


  /**
   * Model AdCarousel
   */

  export type AggregateAdCarousel = {
    _count: AdCarouselCountAggregateOutputType | null
    _avg: AdCarouselAvgAggregateOutputType | null
    _sum: AdCarouselSumAggregateOutputType | null
    _min: AdCarouselMinAggregateOutputType | null
    _max: AdCarouselMaxAggregateOutputType | null
  }

  export type AdCarouselAvgAggregateOutputType = {
    displayOrder: number | null
    version: number | null
  }

  export type AdCarouselSumAggregateOutputType = {
    displayOrder: number | null
    version: number | null
  }

  export type AdCarouselMinAggregateOutputType = {
    id: string | null
    imageUrl: string | null
    displayOrder: number | null
    isActive: boolean | null
    linkUrl: string | null
    createdAt: Date | null
    updatedAt: Date | null
    version: number | null
  }

  export type AdCarouselMaxAggregateOutputType = {
    id: string | null
    imageUrl: string | null
    displayOrder: number | null
    isActive: boolean | null
    linkUrl: string | null
    createdAt: Date | null
    updatedAt: Date | null
    version: number | null
  }

  export type AdCarouselCountAggregateOutputType = {
    id: number
    imageUrl: number
    displayOrder: number
    isActive: number
    linkUrl: number
    createdAt: number
    updatedAt: number
    version: number
    _all: number
  }


  export type AdCarouselAvgAggregateInputType = {
    displayOrder?: true
    version?: true
  }

  export type AdCarouselSumAggregateInputType = {
    displayOrder?: true
    version?: true
  }

  export type AdCarouselMinAggregateInputType = {
    id?: true
    imageUrl?: true
    displayOrder?: true
    isActive?: true
    linkUrl?: true
    createdAt?: true
    updatedAt?: true
    version?: true
  }

  export type AdCarouselMaxAggregateInputType = {
    id?: true
    imageUrl?: true
    displayOrder?: true
    isActive?: true
    linkUrl?: true
    createdAt?: true
    updatedAt?: true
    version?: true
  }

  export type AdCarouselCountAggregateInputType = {
    id?: true
    imageUrl?: true
    displayOrder?: true
    isActive?: true
    linkUrl?: true
    createdAt?: true
    updatedAt?: true
    version?: true
    _all?: true
  }

  export type AdCarouselAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AdCarousel to aggregate.
     */
    where?: AdCarouselWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AdCarousels to fetch.
     */
    orderBy?: AdCarouselOrderByWithRelationInput | AdCarouselOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AdCarouselWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AdCarousels from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AdCarousels.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AdCarousels
    **/
    _count?: true | AdCarouselCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AdCarouselAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AdCarouselSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AdCarouselMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AdCarouselMaxAggregateInputType
  }

  export type GetAdCarouselAggregateType<T extends AdCarouselAggregateArgs> = {
        [P in keyof T & keyof AggregateAdCarousel]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAdCarousel[P]>
      : GetScalarType<T[P], AggregateAdCarousel[P]>
  }




  export type AdCarouselGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AdCarouselWhereInput
    orderBy?: AdCarouselOrderByWithAggregationInput | AdCarouselOrderByWithAggregationInput[]
    by: AdCarouselScalarFieldEnum[] | AdCarouselScalarFieldEnum
    having?: AdCarouselScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AdCarouselCountAggregateInputType | true
    _avg?: AdCarouselAvgAggregateInputType
    _sum?: AdCarouselSumAggregateInputType
    _min?: AdCarouselMinAggregateInputType
    _max?: AdCarouselMaxAggregateInputType
  }

  export type AdCarouselGroupByOutputType = {
    id: string
    imageUrl: string
    displayOrder: number
    isActive: boolean
    linkUrl: string | null
    createdAt: Date
    updatedAt: Date
    version: number
    _count: AdCarouselCountAggregateOutputType | null
    _avg: AdCarouselAvgAggregateOutputType | null
    _sum: AdCarouselSumAggregateOutputType | null
    _min: AdCarouselMinAggregateOutputType | null
    _max: AdCarouselMaxAggregateOutputType | null
  }

  type GetAdCarouselGroupByPayload<T extends AdCarouselGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AdCarouselGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AdCarouselGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AdCarouselGroupByOutputType[P]>
            : GetScalarType<T[P], AdCarouselGroupByOutputType[P]>
        }
      >
    >


  export type AdCarouselSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    imageUrl?: boolean
    displayOrder?: boolean
    isActive?: boolean
    linkUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    version?: boolean
  }, ExtArgs["result"]["adCarousel"]>

  export type AdCarouselSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    imageUrl?: boolean
    displayOrder?: boolean
    isActive?: boolean
    linkUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    version?: boolean
  }, ExtArgs["result"]["adCarousel"]>

  export type AdCarouselSelectScalar = {
    id?: boolean
    imageUrl?: boolean
    displayOrder?: boolean
    isActive?: boolean
    linkUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    version?: boolean
  }


  export type $AdCarouselPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AdCarousel"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      imageUrl: string
      displayOrder: number
      isActive: boolean
      linkUrl: string | null
      createdAt: Date
      updatedAt: Date
      version: number
    }, ExtArgs["result"]["adCarousel"]>
    composites: {}
  }

  type AdCarouselGetPayload<S extends boolean | null | undefined | AdCarouselDefaultArgs> = $Result.GetResult<Prisma.$AdCarouselPayload, S>

  type AdCarouselCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<AdCarouselFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: AdCarouselCountAggregateInputType | true
    }

  export interface AdCarouselDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AdCarousel'], meta: { name: 'AdCarousel' } }
    /**
     * Find zero or one AdCarousel that matches the filter.
     * @param {AdCarouselFindUniqueArgs} args - Arguments to find a AdCarousel
     * @example
     * // Get one AdCarousel
     * const adCarousel = await prisma.adCarousel.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AdCarouselFindUniqueArgs>(args: SelectSubset<T, AdCarouselFindUniqueArgs<ExtArgs>>): Prisma__AdCarouselClient<$Result.GetResult<Prisma.$AdCarouselPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one AdCarousel that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {AdCarouselFindUniqueOrThrowArgs} args - Arguments to find a AdCarousel
     * @example
     * // Get one AdCarousel
     * const adCarousel = await prisma.adCarousel.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AdCarouselFindUniqueOrThrowArgs>(args: SelectSubset<T, AdCarouselFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AdCarouselClient<$Result.GetResult<Prisma.$AdCarouselPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first AdCarousel that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdCarouselFindFirstArgs} args - Arguments to find a AdCarousel
     * @example
     * // Get one AdCarousel
     * const adCarousel = await prisma.adCarousel.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AdCarouselFindFirstArgs>(args?: SelectSubset<T, AdCarouselFindFirstArgs<ExtArgs>>): Prisma__AdCarouselClient<$Result.GetResult<Prisma.$AdCarouselPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first AdCarousel that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdCarouselFindFirstOrThrowArgs} args - Arguments to find a AdCarousel
     * @example
     * // Get one AdCarousel
     * const adCarousel = await prisma.adCarousel.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AdCarouselFindFirstOrThrowArgs>(args?: SelectSubset<T, AdCarouselFindFirstOrThrowArgs<ExtArgs>>): Prisma__AdCarouselClient<$Result.GetResult<Prisma.$AdCarouselPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more AdCarousels that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdCarouselFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AdCarousels
     * const adCarousels = await prisma.adCarousel.findMany()
     * 
     * // Get first 10 AdCarousels
     * const adCarousels = await prisma.adCarousel.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const adCarouselWithIdOnly = await prisma.adCarousel.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AdCarouselFindManyArgs>(args?: SelectSubset<T, AdCarouselFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdCarouselPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a AdCarousel.
     * @param {AdCarouselCreateArgs} args - Arguments to create a AdCarousel.
     * @example
     * // Create one AdCarousel
     * const AdCarousel = await prisma.adCarousel.create({
     *   data: {
     *     // ... data to create a AdCarousel
     *   }
     * })
     * 
     */
    create<T extends AdCarouselCreateArgs>(args: SelectSubset<T, AdCarouselCreateArgs<ExtArgs>>): Prisma__AdCarouselClient<$Result.GetResult<Prisma.$AdCarouselPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many AdCarousels.
     * @param {AdCarouselCreateManyArgs} args - Arguments to create many AdCarousels.
     * @example
     * // Create many AdCarousels
     * const adCarousel = await prisma.adCarousel.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AdCarouselCreateManyArgs>(args?: SelectSubset<T, AdCarouselCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AdCarousels and returns the data saved in the database.
     * @param {AdCarouselCreateManyAndReturnArgs} args - Arguments to create many AdCarousels.
     * @example
     * // Create many AdCarousels
     * const adCarousel = await prisma.adCarousel.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AdCarousels and only return the `id`
     * const adCarouselWithIdOnly = await prisma.adCarousel.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AdCarouselCreateManyAndReturnArgs>(args?: SelectSubset<T, AdCarouselCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdCarouselPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a AdCarousel.
     * @param {AdCarouselDeleteArgs} args - Arguments to delete one AdCarousel.
     * @example
     * // Delete one AdCarousel
     * const AdCarousel = await prisma.adCarousel.delete({
     *   where: {
     *     // ... filter to delete one AdCarousel
     *   }
     * })
     * 
     */
    delete<T extends AdCarouselDeleteArgs>(args: SelectSubset<T, AdCarouselDeleteArgs<ExtArgs>>): Prisma__AdCarouselClient<$Result.GetResult<Prisma.$AdCarouselPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one AdCarousel.
     * @param {AdCarouselUpdateArgs} args - Arguments to update one AdCarousel.
     * @example
     * // Update one AdCarousel
     * const adCarousel = await prisma.adCarousel.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AdCarouselUpdateArgs>(args: SelectSubset<T, AdCarouselUpdateArgs<ExtArgs>>): Prisma__AdCarouselClient<$Result.GetResult<Prisma.$AdCarouselPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more AdCarousels.
     * @param {AdCarouselDeleteManyArgs} args - Arguments to filter AdCarousels to delete.
     * @example
     * // Delete a few AdCarousels
     * const { count } = await prisma.adCarousel.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AdCarouselDeleteManyArgs>(args?: SelectSubset<T, AdCarouselDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AdCarousels.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdCarouselUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AdCarousels
     * const adCarousel = await prisma.adCarousel.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AdCarouselUpdateManyArgs>(args: SelectSubset<T, AdCarouselUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one AdCarousel.
     * @param {AdCarouselUpsertArgs} args - Arguments to update or create a AdCarousel.
     * @example
     * // Update or create a AdCarousel
     * const adCarousel = await prisma.adCarousel.upsert({
     *   create: {
     *     // ... data to create a AdCarousel
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AdCarousel we want to update
     *   }
     * })
     */
    upsert<T extends AdCarouselUpsertArgs>(args: SelectSubset<T, AdCarouselUpsertArgs<ExtArgs>>): Prisma__AdCarouselClient<$Result.GetResult<Prisma.$AdCarouselPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of AdCarousels.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdCarouselCountArgs} args - Arguments to filter AdCarousels to count.
     * @example
     * // Count the number of AdCarousels
     * const count = await prisma.adCarousel.count({
     *   where: {
     *     // ... the filter for the AdCarousels we want to count
     *   }
     * })
    **/
    count<T extends AdCarouselCountArgs>(
      args?: Subset<T, AdCarouselCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AdCarouselCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AdCarousel.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdCarouselAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AdCarouselAggregateArgs>(args: Subset<T, AdCarouselAggregateArgs>): Prisma.PrismaPromise<GetAdCarouselAggregateType<T>>

    /**
     * Group by AdCarousel.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdCarouselGroupByArgs} args - Group by arguments.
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
      T extends AdCarouselGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AdCarouselGroupByArgs['orderBy'] }
        : { orderBy?: AdCarouselGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, AdCarouselGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAdCarouselGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AdCarousel model
   */
  readonly fields: AdCarouselFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AdCarousel.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AdCarouselClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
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
   * Fields of the AdCarousel model
   */ 
  interface AdCarouselFieldRefs {
    readonly id: FieldRef<"AdCarousel", 'String'>
    readonly imageUrl: FieldRef<"AdCarousel", 'String'>
    readonly displayOrder: FieldRef<"AdCarousel", 'Int'>
    readonly isActive: FieldRef<"AdCarousel", 'Boolean'>
    readonly linkUrl: FieldRef<"AdCarousel", 'String'>
    readonly createdAt: FieldRef<"AdCarousel", 'DateTime'>
    readonly updatedAt: FieldRef<"AdCarousel", 'DateTime'>
    readonly version: FieldRef<"AdCarousel", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * AdCarousel findUnique
   */
  export type AdCarouselFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdCarousel
     */
    select?: AdCarouselSelect<ExtArgs> | null
    /**
     * Filter, which AdCarousel to fetch.
     */
    where: AdCarouselWhereUniqueInput
  }

  /**
   * AdCarousel findUniqueOrThrow
   */
  export type AdCarouselFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdCarousel
     */
    select?: AdCarouselSelect<ExtArgs> | null
    /**
     * Filter, which AdCarousel to fetch.
     */
    where: AdCarouselWhereUniqueInput
  }

  /**
   * AdCarousel findFirst
   */
  export type AdCarouselFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdCarousel
     */
    select?: AdCarouselSelect<ExtArgs> | null
    /**
     * Filter, which AdCarousel to fetch.
     */
    where?: AdCarouselWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AdCarousels to fetch.
     */
    orderBy?: AdCarouselOrderByWithRelationInput | AdCarouselOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AdCarousels.
     */
    cursor?: AdCarouselWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AdCarousels from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AdCarousels.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AdCarousels.
     */
    distinct?: AdCarouselScalarFieldEnum | AdCarouselScalarFieldEnum[]
  }

  /**
   * AdCarousel findFirstOrThrow
   */
  export type AdCarouselFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdCarousel
     */
    select?: AdCarouselSelect<ExtArgs> | null
    /**
     * Filter, which AdCarousel to fetch.
     */
    where?: AdCarouselWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AdCarousels to fetch.
     */
    orderBy?: AdCarouselOrderByWithRelationInput | AdCarouselOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AdCarousels.
     */
    cursor?: AdCarouselWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AdCarousels from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AdCarousels.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AdCarousels.
     */
    distinct?: AdCarouselScalarFieldEnum | AdCarouselScalarFieldEnum[]
  }

  /**
   * AdCarousel findMany
   */
  export type AdCarouselFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdCarousel
     */
    select?: AdCarouselSelect<ExtArgs> | null
    /**
     * Filter, which AdCarousels to fetch.
     */
    where?: AdCarouselWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AdCarousels to fetch.
     */
    orderBy?: AdCarouselOrderByWithRelationInput | AdCarouselOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AdCarousels.
     */
    cursor?: AdCarouselWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AdCarousels from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AdCarousels.
     */
    skip?: number
    distinct?: AdCarouselScalarFieldEnum | AdCarouselScalarFieldEnum[]
  }

  /**
   * AdCarousel create
   */
  export type AdCarouselCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdCarousel
     */
    select?: AdCarouselSelect<ExtArgs> | null
    /**
     * The data needed to create a AdCarousel.
     */
    data: XOR<AdCarouselCreateInput, AdCarouselUncheckedCreateInput>
  }

  /**
   * AdCarousel createMany
   */
  export type AdCarouselCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AdCarousels.
     */
    data: AdCarouselCreateManyInput | AdCarouselCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AdCarousel createManyAndReturn
   */
  export type AdCarouselCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdCarousel
     */
    select?: AdCarouselSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many AdCarousels.
     */
    data: AdCarouselCreateManyInput | AdCarouselCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AdCarousel update
   */
  export type AdCarouselUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdCarousel
     */
    select?: AdCarouselSelect<ExtArgs> | null
    /**
     * The data needed to update a AdCarousel.
     */
    data: XOR<AdCarouselUpdateInput, AdCarouselUncheckedUpdateInput>
    /**
     * Choose, which AdCarousel to update.
     */
    where: AdCarouselWhereUniqueInput
  }

  /**
   * AdCarousel updateMany
   */
  export type AdCarouselUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AdCarousels.
     */
    data: XOR<AdCarouselUpdateManyMutationInput, AdCarouselUncheckedUpdateManyInput>
    /**
     * Filter which AdCarousels to update
     */
    where?: AdCarouselWhereInput
  }

  /**
   * AdCarousel upsert
   */
  export type AdCarouselUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdCarousel
     */
    select?: AdCarouselSelect<ExtArgs> | null
    /**
     * The filter to search for the AdCarousel to update in case it exists.
     */
    where: AdCarouselWhereUniqueInput
    /**
     * In case the AdCarousel found by the `where` argument doesn't exist, create a new AdCarousel with this data.
     */
    create: XOR<AdCarouselCreateInput, AdCarouselUncheckedCreateInput>
    /**
     * In case the AdCarousel was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AdCarouselUpdateInput, AdCarouselUncheckedUpdateInput>
  }

  /**
   * AdCarousel delete
   */
  export type AdCarouselDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdCarousel
     */
    select?: AdCarouselSelect<ExtArgs> | null
    /**
     * Filter which AdCarousel to delete.
     */
    where: AdCarouselWhereUniqueInput
  }

  /**
   * AdCarousel deleteMany
   */
  export type AdCarouselDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AdCarousels to delete
     */
    where?: AdCarouselWhereInput
  }

  /**
   * AdCarousel without action
   */
  export type AdCarouselDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdCarousel
     */
    select?: AdCarouselSelect<ExtArgs> | null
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


  export const PromotionCampaignScalarFieldEnum: {
    id: 'id',
    name: 'name',
    description: 'description',
    targetSegment: 'targetSegment',
    targetCountries: 'targetCountries',
    targetCustomerTypes: 'targetCustomerTypes',
    totalBudget: 'totalBudget',
    spentBudget: 'spentBudget',
    maxRedemptions: 'maxRedemptions',
    totalRedemptions: 'totalRedemptions',
    startsAt: 'startsAt',
    endsAt: 'endsAt',
    status: 'status',
    createdBy: 'createdBy',
    updatedBy: 'updatedBy',
    publishedBy: 'publishedBy',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    publishedAt: 'publishedAt',
    version: 'version'
  };

  export type PromotionCampaignScalarFieldEnum = (typeof PromotionCampaignScalarFieldEnum)[keyof typeof PromotionCampaignScalarFieldEnum]


  export const PromoCodeScalarFieldEnum: {
    id: 'id',
    campaignId: 'campaignId',
    code: 'code',
    discountType: 'discountType',
    discountValue: 'discountValue',
    currency: 'currency',
    maxDiscountAmount: 'maxDiscountAmount',
    minOrderValue: 'minOrderValue',
    maxUsesTotal: 'maxUsesTotal',
    maxUsesPerCustomer: 'maxUsesPerCustomer',
    currentUsageCount: 'currentUsageCount',
    validFrom: 'validFrom',
    validUntil: 'validUntil',
    isActive: 'isActive',
    applicableProductIds: 'applicableProductIds',
    applicableCategoryIds: 'applicableCategoryIds',
    excludedProductIds: 'excludedProductIds',
    restrictToCustomerIds: 'restrictToCustomerIds',
    restrictToFirstOrder: 'restrictToFirstOrder',
    createdBy: 'createdBy',
    updatedBy: 'updatedBy',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    version: 'version'
  };

  export type PromoCodeScalarFieldEnum = (typeof PromoCodeScalarFieldEnum)[keyof typeof PromoCodeScalarFieldEnum]


  export const PromoUsageScalarFieldEnum: {
    id: 'id',
    promoCodeId: 'promoCodeId',
    orderId: 'orderId',
    customerId: 'customerId',
    discountType: 'discountType',
    discountValue: 'discountValue',
    discountApplied: 'discountApplied',
    currency: 'currency',
    orderTotalBefore: 'orderTotalBefore',
    orderTotalAfter: 'orderTotalAfter',
    usedAt: 'usedAt'
  };

  export type PromoUsageScalarFieldEnum = (typeof PromoUsageScalarFieldEnum)[keyof typeof PromoUsageScalarFieldEnum]


  export const AdCarouselScalarFieldEnum: {
    id: 'id',
    imageUrl: 'imageUrl',
    displayOrder: 'displayOrder',
    isActive: 'isActive',
    linkUrl: 'linkUrl',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    version: 'version'
  };

  export type AdCarouselScalarFieldEnum = (typeof AdCarouselScalarFieldEnum)[keyof typeof AdCarouselScalarFieldEnum]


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


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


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
   * Reference to a field of type 'BigInt'
   */
  export type BigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt'>
    


  /**
   * Reference to a field of type 'BigInt[]'
   */
  export type ListBigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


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


  export type PromotionCampaignWhereInput = {
    AND?: PromotionCampaignWhereInput | PromotionCampaignWhereInput[]
    OR?: PromotionCampaignWhereInput[]
    NOT?: PromotionCampaignWhereInput | PromotionCampaignWhereInput[]
    id?: StringFilter<"PromotionCampaign"> | string
    name?: StringFilter<"PromotionCampaign"> | string
    description?: StringNullableFilter<"PromotionCampaign"> | string | null
    targetSegment?: StringNullableListFilter<"PromotionCampaign">
    targetCountries?: StringNullableListFilter<"PromotionCampaign">
    targetCustomerTypes?: StringNullableListFilter<"PromotionCampaign">
    totalBudget?: BigIntNullableFilter<"PromotionCampaign"> | bigint | number | null
    spentBudget?: BigIntFilter<"PromotionCampaign"> | bigint | number
    maxRedemptions?: IntNullableFilter<"PromotionCampaign"> | number | null
    totalRedemptions?: IntFilter<"PromotionCampaign"> | number
    startsAt?: DateTimeFilter<"PromotionCampaign"> | Date | string
    endsAt?: DateTimeFilter<"PromotionCampaign"> | Date | string
    status?: StringFilter<"PromotionCampaign"> | string
    createdBy?: JsonFilter<"PromotionCampaign">
    updatedBy?: JsonNullableFilter<"PromotionCampaign">
    publishedBy?: JsonNullableFilter<"PromotionCampaign">
    createdAt?: DateTimeFilter<"PromotionCampaign"> | Date | string
    updatedAt?: DateTimeFilter<"PromotionCampaign"> | Date | string
    publishedAt?: DateTimeNullableFilter<"PromotionCampaign"> | Date | string | null
    version?: IntFilter<"PromotionCampaign"> | number
    promoCodes?: PromoCodeListRelationFilter
  }

  export type PromotionCampaignOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    targetSegment?: SortOrder
    targetCountries?: SortOrder
    targetCustomerTypes?: SortOrder
    totalBudget?: SortOrderInput | SortOrder
    spentBudget?: SortOrder
    maxRedemptions?: SortOrderInput | SortOrder
    totalRedemptions?: SortOrder
    startsAt?: SortOrder
    endsAt?: SortOrder
    status?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrderInput | SortOrder
    publishedBy?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    publishedAt?: SortOrderInput | SortOrder
    version?: SortOrder
    promoCodes?: PromoCodeOrderByRelationAggregateInput
  }

  export type PromotionCampaignWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: PromotionCampaignWhereInput | PromotionCampaignWhereInput[]
    OR?: PromotionCampaignWhereInput[]
    NOT?: PromotionCampaignWhereInput | PromotionCampaignWhereInput[]
    name?: StringFilter<"PromotionCampaign"> | string
    description?: StringNullableFilter<"PromotionCampaign"> | string | null
    targetSegment?: StringNullableListFilter<"PromotionCampaign">
    targetCountries?: StringNullableListFilter<"PromotionCampaign">
    targetCustomerTypes?: StringNullableListFilter<"PromotionCampaign">
    totalBudget?: BigIntNullableFilter<"PromotionCampaign"> | bigint | number | null
    spentBudget?: BigIntFilter<"PromotionCampaign"> | bigint | number
    maxRedemptions?: IntNullableFilter<"PromotionCampaign"> | number | null
    totalRedemptions?: IntFilter<"PromotionCampaign"> | number
    startsAt?: DateTimeFilter<"PromotionCampaign"> | Date | string
    endsAt?: DateTimeFilter<"PromotionCampaign"> | Date | string
    status?: StringFilter<"PromotionCampaign"> | string
    createdBy?: JsonFilter<"PromotionCampaign">
    updatedBy?: JsonNullableFilter<"PromotionCampaign">
    publishedBy?: JsonNullableFilter<"PromotionCampaign">
    createdAt?: DateTimeFilter<"PromotionCampaign"> | Date | string
    updatedAt?: DateTimeFilter<"PromotionCampaign"> | Date | string
    publishedAt?: DateTimeNullableFilter<"PromotionCampaign"> | Date | string | null
    version?: IntFilter<"PromotionCampaign"> | number
    promoCodes?: PromoCodeListRelationFilter
  }, "id">

  export type PromotionCampaignOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    targetSegment?: SortOrder
    targetCountries?: SortOrder
    targetCustomerTypes?: SortOrder
    totalBudget?: SortOrderInput | SortOrder
    spentBudget?: SortOrder
    maxRedemptions?: SortOrderInput | SortOrder
    totalRedemptions?: SortOrder
    startsAt?: SortOrder
    endsAt?: SortOrder
    status?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrderInput | SortOrder
    publishedBy?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    publishedAt?: SortOrderInput | SortOrder
    version?: SortOrder
    _count?: PromotionCampaignCountOrderByAggregateInput
    _avg?: PromotionCampaignAvgOrderByAggregateInput
    _max?: PromotionCampaignMaxOrderByAggregateInput
    _min?: PromotionCampaignMinOrderByAggregateInput
    _sum?: PromotionCampaignSumOrderByAggregateInput
  }

  export type PromotionCampaignScalarWhereWithAggregatesInput = {
    AND?: PromotionCampaignScalarWhereWithAggregatesInput | PromotionCampaignScalarWhereWithAggregatesInput[]
    OR?: PromotionCampaignScalarWhereWithAggregatesInput[]
    NOT?: PromotionCampaignScalarWhereWithAggregatesInput | PromotionCampaignScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"PromotionCampaign"> | string
    name?: StringWithAggregatesFilter<"PromotionCampaign"> | string
    description?: StringNullableWithAggregatesFilter<"PromotionCampaign"> | string | null
    targetSegment?: StringNullableListFilter<"PromotionCampaign">
    targetCountries?: StringNullableListFilter<"PromotionCampaign">
    targetCustomerTypes?: StringNullableListFilter<"PromotionCampaign">
    totalBudget?: BigIntNullableWithAggregatesFilter<"PromotionCampaign"> | bigint | number | null
    spentBudget?: BigIntWithAggregatesFilter<"PromotionCampaign"> | bigint | number
    maxRedemptions?: IntNullableWithAggregatesFilter<"PromotionCampaign"> | number | null
    totalRedemptions?: IntWithAggregatesFilter<"PromotionCampaign"> | number
    startsAt?: DateTimeWithAggregatesFilter<"PromotionCampaign"> | Date | string
    endsAt?: DateTimeWithAggregatesFilter<"PromotionCampaign"> | Date | string
    status?: StringWithAggregatesFilter<"PromotionCampaign"> | string
    createdBy?: JsonWithAggregatesFilter<"PromotionCampaign">
    updatedBy?: JsonNullableWithAggregatesFilter<"PromotionCampaign">
    publishedBy?: JsonNullableWithAggregatesFilter<"PromotionCampaign">
    createdAt?: DateTimeWithAggregatesFilter<"PromotionCampaign"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"PromotionCampaign"> | Date | string
    publishedAt?: DateTimeNullableWithAggregatesFilter<"PromotionCampaign"> | Date | string | null
    version?: IntWithAggregatesFilter<"PromotionCampaign"> | number
  }

  export type PromoCodeWhereInput = {
    AND?: PromoCodeWhereInput | PromoCodeWhereInput[]
    OR?: PromoCodeWhereInput[]
    NOT?: PromoCodeWhereInput | PromoCodeWhereInput[]
    id?: StringFilter<"PromoCode"> | string
    campaignId?: StringNullableFilter<"PromoCode"> | string | null
    code?: StringFilter<"PromoCode"> | string
    discountType?: StringFilter<"PromoCode"> | string
    discountValue?: BigIntFilter<"PromoCode"> | bigint | number
    currency?: StringFilter<"PromoCode"> | string
    maxDiscountAmount?: BigIntNullableFilter<"PromoCode"> | bigint | number | null
    minOrderValue?: BigIntNullableFilter<"PromoCode"> | bigint | number | null
    maxUsesTotal?: IntNullableFilter<"PromoCode"> | number | null
    maxUsesPerCustomer?: IntFilter<"PromoCode"> | number
    currentUsageCount?: IntFilter<"PromoCode"> | number
    validFrom?: DateTimeFilter<"PromoCode"> | Date | string
    validUntil?: DateTimeFilter<"PromoCode"> | Date | string
    isActive?: BoolFilter<"PromoCode"> | boolean
    applicableProductIds?: StringNullableListFilter<"PromoCode">
    applicableCategoryIds?: StringNullableListFilter<"PromoCode">
    excludedProductIds?: StringNullableListFilter<"PromoCode">
    restrictToCustomerIds?: StringNullableListFilter<"PromoCode">
    restrictToFirstOrder?: BoolFilter<"PromoCode"> | boolean
    createdBy?: JsonFilter<"PromoCode">
    updatedBy?: JsonNullableFilter<"PromoCode">
    createdAt?: DateTimeFilter<"PromoCode"> | Date | string
    updatedAt?: DateTimeFilter<"PromoCode"> | Date | string
    version?: IntFilter<"PromoCode"> | number
    campaign?: XOR<PromotionCampaignNullableRelationFilter, PromotionCampaignWhereInput> | null
    usages?: PromoUsageListRelationFilter
  }

  export type PromoCodeOrderByWithRelationInput = {
    id?: SortOrder
    campaignId?: SortOrderInput | SortOrder
    code?: SortOrder
    discountType?: SortOrder
    discountValue?: SortOrder
    currency?: SortOrder
    maxDiscountAmount?: SortOrderInput | SortOrder
    minOrderValue?: SortOrderInput | SortOrder
    maxUsesTotal?: SortOrderInput | SortOrder
    maxUsesPerCustomer?: SortOrder
    currentUsageCount?: SortOrder
    validFrom?: SortOrder
    validUntil?: SortOrder
    isActive?: SortOrder
    applicableProductIds?: SortOrder
    applicableCategoryIds?: SortOrder
    excludedProductIds?: SortOrder
    restrictToCustomerIds?: SortOrder
    restrictToFirstOrder?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    version?: SortOrder
    campaign?: PromotionCampaignOrderByWithRelationInput
    usages?: PromoUsageOrderByRelationAggregateInput
  }

  export type PromoCodeWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    code?: string
    AND?: PromoCodeWhereInput | PromoCodeWhereInput[]
    OR?: PromoCodeWhereInput[]
    NOT?: PromoCodeWhereInput | PromoCodeWhereInput[]
    campaignId?: StringNullableFilter<"PromoCode"> | string | null
    discountType?: StringFilter<"PromoCode"> | string
    discountValue?: BigIntFilter<"PromoCode"> | bigint | number
    currency?: StringFilter<"PromoCode"> | string
    maxDiscountAmount?: BigIntNullableFilter<"PromoCode"> | bigint | number | null
    minOrderValue?: BigIntNullableFilter<"PromoCode"> | bigint | number | null
    maxUsesTotal?: IntNullableFilter<"PromoCode"> | number | null
    maxUsesPerCustomer?: IntFilter<"PromoCode"> | number
    currentUsageCount?: IntFilter<"PromoCode"> | number
    validFrom?: DateTimeFilter<"PromoCode"> | Date | string
    validUntil?: DateTimeFilter<"PromoCode"> | Date | string
    isActive?: BoolFilter<"PromoCode"> | boolean
    applicableProductIds?: StringNullableListFilter<"PromoCode">
    applicableCategoryIds?: StringNullableListFilter<"PromoCode">
    excludedProductIds?: StringNullableListFilter<"PromoCode">
    restrictToCustomerIds?: StringNullableListFilter<"PromoCode">
    restrictToFirstOrder?: BoolFilter<"PromoCode"> | boolean
    createdBy?: JsonFilter<"PromoCode">
    updatedBy?: JsonNullableFilter<"PromoCode">
    createdAt?: DateTimeFilter<"PromoCode"> | Date | string
    updatedAt?: DateTimeFilter<"PromoCode"> | Date | string
    version?: IntFilter<"PromoCode"> | number
    campaign?: XOR<PromotionCampaignNullableRelationFilter, PromotionCampaignWhereInput> | null
    usages?: PromoUsageListRelationFilter
  }, "id" | "code">

  export type PromoCodeOrderByWithAggregationInput = {
    id?: SortOrder
    campaignId?: SortOrderInput | SortOrder
    code?: SortOrder
    discountType?: SortOrder
    discountValue?: SortOrder
    currency?: SortOrder
    maxDiscountAmount?: SortOrderInput | SortOrder
    minOrderValue?: SortOrderInput | SortOrder
    maxUsesTotal?: SortOrderInput | SortOrder
    maxUsesPerCustomer?: SortOrder
    currentUsageCount?: SortOrder
    validFrom?: SortOrder
    validUntil?: SortOrder
    isActive?: SortOrder
    applicableProductIds?: SortOrder
    applicableCategoryIds?: SortOrder
    excludedProductIds?: SortOrder
    restrictToCustomerIds?: SortOrder
    restrictToFirstOrder?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    version?: SortOrder
    _count?: PromoCodeCountOrderByAggregateInput
    _avg?: PromoCodeAvgOrderByAggregateInput
    _max?: PromoCodeMaxOrderByAggregateInput
    _min?: PromoCodeMinOrderByAggregateInput
    _sum?: PromoCodeSumOrderByAggregateInput
  }

  export type PromoCodeScalarWhereWithAggregatesInput = {
    AND?: PromoCodeScalarWhereWithAggregatesInput | PromoCodeScalarWhereWithAggregatesInput[]
    OR?: PromoCodeScalarWhereWithAggregatesInput[]
    NOT?: PromoCodeScalarWhereWithAggregatesInput | PromoCodeScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"PromoCode"> | string
    campaignId?: StringNullableWithAggregatesFilter<"PromoCode"> | string | null
    code?: StringWithAggregatesFilter<"PromoCode"> | string
    discountType?: StringWithAggregatesFilter<"PromoCode"> | string
    discountValue?: BigIntWithAggregatesFilter<"PromoCode"> | bigint | number
    currency?: StringWithAggregatesFilter<"PromoCode"> | string
    maxDiscountAmount?: BigIntNullableWithAggregatesFilter<"PromoCode"> | bigint | number | null
    minOrderValue?: BigIntNullableWithAggregatesFilter<"PromoCode"> | bigint | number | null
    maxUsesTotal?: IntNullableWithAggregatesFilter<"PromoCode"> | number | null
    maxUsesPerCustomer?: IntWithAggregatesFilter<"PromoCode"> | number
    currentUsageCount?: IntWithAggregatesFilter<"PromoCode"> | number
    validFrom?: DateTimeWithAggregatesFilter<"PromoCode"> | Date | string
    validUntil?: DateTimeWithAggregatesFilter<"PromoCode"> | Date | string
    isActive?: BoolWithAggregatesFilter<"PromoCode"> | boolean
    applicableProductIds?: StringNullableListFilter<"PromoCode">
    applicableCategoryIds?: StringNullableListFilter<"PromoCode">
    excludedProductIds?: StringNullableListFilter<"PromoCode">
    restrictToCustomerIds?: StringNullableListFilter<"PromoCode">
    restrictToFirstOrder?: BoolWithAggregatesFilter<"PromoCode"> | boolean
    createdBy?: JsonWithAggregatesFilter<"PromoCode">
    updatedBy?: JsonNullableWithAggregatesFilter<"PromoCode">
    createdAt?: DateTimeWithAggregatesFilter<"PromoCode"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"PromoCode"> | Date | string
    version?: IntWithAggregatesFilter<"PromoCode"> | number
  }

  export type PromoUsageWhereInput = {
    AND?: PromoUsageWhereInput | PromoUsageWhereInput[]
    OR?: PromoUsageWhereInput[]
    NOT?: PromoUsageWhereInput | PromoUsageWhereInput[]
    id?: StringFilter<"PromoUsage"> | string
    promoCodeId?: StringFilter<"PromoUsage"> | string
    orderId?: StringFilter<"PromoUsage"> | string
    customerId?: StringFilter<"PromoUsage"> | string
    discountType?: StringFilter<"PromoUsage"> | string
    discountValue?: BigIntFilter<"PromoUsage"> | bigint | number
    discountApplied?: BigIntFilter<"PromoUsage"> | bigint | number
    currency?: StringFilter<"PromoUsage"> | string
    orderTotalBefore?: BigIntFilter<"PromoUsage"> | bigint | number
    orderTotalAfter?: BigIntFilter<"PromoUsage"> | bigint | number
    usedAt?: DateTimeFilter<"PromoUsage"> | Date | string
    promoCode?: XOR<PromoCodeRelationFilter, PromoCodeWhereInput>
  }

  export type PromoUsageOrderByWithRelationInput = {
    id?: SortOrder
    promoCodeId?: SortOrder
    orderId?: SortOrder
    customerId?: SortOrder
    discountType?: SortOrder
    discountValue?: SortOrder
    discountApplied?: SortOrder
    currency?: SortOrder
    orderTotalBefore?: SortOrder
    orderTotalAfter?: SortOrder
    usedAt?: SortOrder
    promoCode?: PromoCodeOrderByWithRelationInput
  }

  export type PromoUsageWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: PromoUsageWhereInput | PromoUsageWhereInput[]
    OR?: PromoUsageWhereInput[]
    NOT?: PromoUsageWhereInput | PromoUsageWhereInput[]
    promoCodeId?: StringFilter<"PromoUsage"> | string
    orderId?: StringFilter<"PromoUsage"> | string
    customerId?: StringFilter<"PromoUsage"> | string
    discountType?: StringFilter<"PromoUsage"> | string
    discountValue?: BigIntFilter<"PromoUsage"> | bigint | number
    discountApplied?: BigIntFilter<"PromoUsage"> | bigint | number
    currency?: StringFilter<"PromoUsage"> | string
    orderTotalBefore?: BigIntFilter<"PromoUsage"> | bigint | number
    orderTotalAfter?: BigIntFilter<"PromoUsage"> | bigint | number
    usedAt?: DateTimeFilter<"PromoUsage"> | Date | string
    promoCode?: XOR<PromoCodeRelationFilter, PromoCodeWhereInput>
  }, "id">

  export type PromoUsageOrderByWithAggregationInput = {
    id?: SortOrder
    promoCodeId?: SortOrder
    orderId?: SortOrder
    customerId?: SortOrder
    discountType?: SortOrder
    discountValue?: SortOrder
    discountApplied?: SortOrder
    currency?: SortOrder
    orderTotalBefore?: SortOrder
    orderTotalAfter?: SortOrder
    usedAt?: SortOrder
    _count?: PromoUsageCountOrderByAggregateInput
    _avg?: PromoUsageAvgOrderByAggregateInput
    _max?: PromoUsageMaxOrderByAggregateInput
    _min?: PromoUsageMinOrderByAggregateInput
    _sum?: PromoUsageSumOrderByAggregateInput
  }

  export type PromoUsageScalarWhereWithAggregatesInput = {
    AND?: PromoUsageScalarWhereWithAggregatesInput | PromoUsageScalarWhereWithAggregatesInput[]
    OR?: PromoUsageScalarWhereWithAggregatesInput[]
    NOT?: PromoUsageScalarWhereWithAggregatesInput | PromoUsageScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"PromoUsage"> | string
    promoCodeId?: StringWithAggregatesFilter<"PromoUsage"> | string
    orderId?: StringWithAggregatesFilter<"PromoUsage"> | string
    customerId?: StringWithAggregatesFilter<"PromoUsage"> | string
    discountType?: StringWithAggregatesFilter<"PromoUsage"> | string
    discountValue?: BigIntWithAggregatesFilter<"PromoUsage"> | bigint | number
    discountApplied?: BigIntWithAggregatesFilter<"PromoUsage"> | bigint | number
    currency?: StringWithAggregatesFilter<"PromoUsage"> | string
    orderTotalBefore?: BigIntWithAggregatesFilter<"PromoUsage"> | bigint | number
    orderTotalAfter?: BigIntWithAggregatesFilter<"PromoUsage"> | bigint | number
    usedAt?: DateTimeWithAggregatesFilter<"PromoUsage"> | Date | string
  }

  export type AdCarouselWhereInput = {
    AND?: AdCarouselWhereInput | AdCarouselWhereInput[]
    OR?: AdCarouselWhereInput[]
    NOT?: AdCarouselWhereInput | AdCarouselWhereInput[]
    id?: StringFilter<"AdCarousel"> | string
    imageUrl?: StringFilter<"AdCarousel"> | string
    displayOrder?: IntFilter<"AdCarousel"> | number
    isActive?: BoolFilter<"AdCarousel"> | boolean
    linkUrl?: StringNullableFilter<"AdCarousel"> | string | null
    createdAt?: DateTimeFilter<"AdCarousel"> | Date | string
    updatedAt?: DateTimeFilter<"AdCarousel"> | Date | string
    version?: IntFilter<"AdCarousel"> | number
  }

  export type AdCarouselOrderByWithRelationInput = {
    id?: SortOrder
    imageUrl?: SortOrder
    displayOrder?: SortOrder
    isActive?: SortOrder
    linkUrl?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    version?: SortOrder
  }

  export type AdCarouselWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: AdCarouselWhereInput | AdCarouselWhereInput[]
    OR?: AdCarouselWhereInput[]
    NOT?: AdCarouselWhereInput | AdCarouselWhereInput[]
    imageUrl?: StringFilter<"AdCarousel"> | string
    displayOrder?: IntFilter<"AdCarousel"> | number
    isActive?: BoolFilter<"AdCarousel"> | boolean
    linkUrl?: StringNullableFilter<"AdCarousel"> | string | null
    createdAt?: DateTimeFilter<"AdCarousel"> | Date | string
    updatedAt?: DateTimeFilter<"AdCarousel"> | Date | string
    version?: IntFilter<"AdCarousel"> | number
  }, "id">

  export type AdCarouselOrderByWithAggregationInput = {
    id?: SortOrder
    imageUrl?: SortOrder
    displayOrder?: SortOrder
    isActive?: SortOrder
    linkUrl?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    version?: SortOrder
    _count?: AdCarouselCountOrderByAggregateInput
    _avg?: AdCarouselAvgOrderByAggregateInput
    _max?: AdCarouselMaxOrderByAggregateInput
    _min?: AdCarouselMinOrderByAggregateInput
    _sum?: AdCarouselSumOrderByAggregateInput
  }

  export type AdCarouselScalarWhereWithAggregatesInput = {
    AND?: AdCarouselScalarWhereWithAggregatesInput | AdCarouselScalarWhereWithAggregatesInput[]
    OR?: AdCarouselScalarWhereWithAggregatesInput[]
    NOT?: AdCarouselScalarWhereWithAggregatesInput | AdCarouselScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"AdCarousel"> | string
    imageUrl?: StringWithAggregatesFilter<"AdCarousel"> | string
    displayOrder?: IntWithAggregatesFilter<"AdCarousel"> | number
    isActive?: BoolWithAggregatesFilter<"AdCarousel"> | boolean
    linkUrl?: StringNullableWithAggregatesFilter<"AdCarousel"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"AdCarousel"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"AdCarousel"> | Date | string
    version?: IntWithAggregatesFilter<"AdCarousel"> | number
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

  export type PromotionCampaignCreateInput = {
    id: string
    name: string
    description?: string | null
    targetSegment?: PromotionCampaignCreatetargetSegmentInput | string[]
    targetCountries?: PromotionCampaignCreatetargetCountriesInput | string[]
    targetCustomerTypes?: PromotionCampaignCreatetargetCustomerTypesInput | string[]
    totalBudget?: bigint | number | null
    spentBudget?: bigint | number
    maxRedemptions?: number | null
    totalRedemptions?: number
    startsAt: Date | string
    endsAt: Date | string
    status?: string
    createdBy: JsonNullValueInput | InputJsonValue
    updatedBy?: NullableJsonNullValueInput | InputJsonValue
    publishedBy?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    publishedAt?: Date | string | null
    version?: number
    promoCodes?: PromoCodeCreateNestedManyWithoutCampaignInput
  }

  export type PromotionCampaignUncheckedCreateInput = {
    id: string
    name: string
    description?: string | null
    targetSegment?: PromotionCampaignCreatetargetSegmentInput | string[]
    targetCountries?: PromotionCampaignCreatetargetCountriesInput | string[]
    targetCustomerTypes?: PromotionCampaignCreatetargetCustomerTypesInput | string[]
    totalBudget?: bigint | number | null
    spentBudget?: bigint | number
    maxRedemptions?: number | null
    totalRedemptions?: number
    startsAt: Date | string
    endsAt: Date | string
    status?: string
    createdBy: JsonNullValueInput | InputJsonValue
    updatedBy?: NullableJsonNullValueInput | InputJsonValue
    publishedBy?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    publishedAt?: Date | string | null
    version?: number
    promoCodes?: PromoCodeUncheckedCreateNestedManyWithoutCampaignInput
  }

  export type PromotionCampaignUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    targetSegment?: PromotionCampaignUpdatetargetSegmentInput | string[]
    targetCountries?: PromotionCampaignUpdatetargetCountriesInput | string[]
    targetCustomerTypes?: PromotionCampaignUpdatetargetCustomerTypesInput | string[]
    totalBudget?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    spentBudget?: BigIntFieldUpdateOperationsInput | bigint | number
    maxRedemptions?: NullableIntFieldUpdateOperationsInput | number | null
    totalRedemptions?: IntFieldUpdateOperationsInput | number
    startsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    createdBy?: JsonNullValueInput | InputJsonValue
    updatedBy?: NullableJsonNullValueInput | InputJsonValue
    publishedBy?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    promoCodes?: PromoCodeUpdateManyWithoutCampaignNestedInput
  }

  export type PromotionCampaignUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    targetSegment?: PromotionCampaignUpdatetargetSegmentInput | string[]
    targetCountries?: PromotionCampaignUpdatetargetCountriesInput | string[]
    targetCustomerTypes?: PromotionCampaignUpdatetargetCustomerTypesInput | string[]
    totalBudget?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    spentBudget?: BigIntFieldUpdateOperationsInput | bigint | number
    maxRedemptions?: NullableIntFieldUpdateOperationsInput | number | null
    totalRedemptions?: IntFieldUpdateOperationsInput | number
    startsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    createdBy?: JsonNullValueInput | InputJsonValue
    updatedBy?: NullableJsonNullValueInput | InputJsonValue
    publishedBy?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    promoCodes?: PromoCodeUncheckedUpdateManyWithoutCampaignNestedInput
  }

  export type PromotionCampaignCreateManyInput = {
    id: string
    name: string
    description?: string | null
    targetSegment?: PromotionCampaignCreatetargetSegmentInput | string[]
    targetCountries?: PromotionCampaignCreatetargetCountriesInput | string[]
    targetCustomerTypes?: PromotionCampaignCreatetargetCustomerTypesInput | string[]
    totalBudget?: bigint | number | null
    spentBudget?: bigint | number
    maxRedemptions?: number | null
    totalRedemptions?: number
    startsAt: Date | string
    endsAt: Date | string
    status?: string
    createdBy: JsonNullValueInput | InputJsonValue
    updatedBy?: NullableJsonNullValueInput | InputJsonValue
    publishedBy?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    publishedAt?: Date | string | null
    version?: number
  }

  export type PromotionCampaignUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    targetSegment?: PromotionCampaignUpdatetargetSegmentInput | string[]
    targetCountries?: PromotionCampaignUpdatetargetCountriesInput | string[]
    targetCustomerTypes?: PromotionCampaignUpdatetargetCustomerTypesInput | string[]
    totalBudget?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    spentBudget?: BigIntFieldUpdateOperationsInput | bigint | number
    maxRedemptions?: NullableIntFieldUpdateOperationsInput | number | null
    totalRedemptions?: IntFieldUpdateOperationsInput | number
    startsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    createdBy?: JsonNullValueInput | InputJsonValue
    updatedBy?: NullableJsonNullValueInput | InputJsonValue
    publishedBy?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
  }

  export type PromotionCampaignUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    targetSegment?: PromotionCampaignUpdatetargetSegmentInput | string[]
    targetCountries?: PromotionCampaignUpdatetargetCountriesInput | string[]
    targetCustomerTypes?: PromotionCampaignUpdatetargetCustomerTypesInput | string[]
    totalBudget?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    spentBudget?: BigIntFieldUpdateOperationsInput | bigint | number
    maxRedemptions?: NullableIntFieldUpdateOperationsInput | number | null
    totalRedemptions?: IntFieldUpdateOperationsInput | number
    startsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    createdBy?: JsonNullValueInput | InputJsonValue
    updatedBy?: NullableJsonNullValueInput | InputJsonValue
    publishedBy?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
  }

  export type PromoCodeCreateInput = {
    id: string
    code: string
    discountType: string
    discountValue: bigint | number
    currency?: string
    maxDiscountAmount?: bigint | number | null
    minOrderValue?: bigint | number | null
    maxUsesTotal?: number | null
    maxUsesPerCustomer?: number
    currentUsageCount?: number
    validFrom: Date | string
    validUntil: Date | string
    isActive?: boolean
    applicableProductIds?: PromoCodeCreateapplicableProductIdsInput | string[]
    applicableCategoryIds?: PromoCodeCreateapplicableCategoryIdsInput | string[]
    excludedProductIds?: PromoCodeCreateexcludedProductIdsInput | string[]
    restrictToCustomerIds?: PromoCodeCreaterestrictToCustomerIdsInput | string[]
    restrictToFirstOrder?: boolean
    createdBy: JsonNullValueInput | InputJsonValue
    updatedBy?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    version?: number
    campaign?: PromotionCampaignCreateNestedOneWithoutPromoCodesInput
    usages?: PromoUsageCreateNestedManyWithoutPromoCodeInput
  }

  export type PromoCodeUncheckedCreateInput = {
    id: string
    campaignId?: string | null
    code: string
    discountType: string
    discountValue: bigint | number
    currency?: string
    maxDiscountAmount?: bigint | number | null
    minOrderValue?: bigint | number | null
    maxUsesTotal?: number | null
    maxUsesPerCustomer?: number
    currentUsageCount?: number
    validFrom: Date | string
    validUntil: Date | string
    isActive?: boolean
    applicableProductIds?: PromoCodeCreateapplicableProductIdsInput | string[]
    applicableCategoryIds?: PromoCodeCreateapplicableCategoryIdsInput | string[]
    excludedProductIds?: PromoCodeCreateexcludedProductIdsInput | string[]
    restrictToCustomerIds?: PromoCodeCreaterestrictToCustomerIdsInput | string[]
    restrictToFirstOrder?: boolean
    createdBy: JsonNullValueInput | InputJsonValue
    updatedBy?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    version?: number
    usages?: PromoUsageUncheckedCreateNestedManyWithoutPromoCodeInput
  }

  export type PromoCodeUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    discountType?: StringFieldUpdateOperationsInput | string
    discountValue?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    maxDiscountAmount?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    minOrderValue?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    maxUsesTotal?: NullableIntFieldUpdateOperationsInput | number | null
    maxUsesPerCustomer?: IntFieldUpdateOperationsInput | number
    currentUsageCount?: IntFieldUpdateOperationsInput | number
    validFrom?: DateTimeFieldUpdateOperationsInput | Date | string
    validUntil?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    applicableProductIds?: PromoCodeUpdateapplicableProductIdsInput | string[]
    applicableCategoryIds?: PromoCodeUpdateapplicableCategoryIdsInput | string[]
    excludedProductIds?: PromoCodeUpdateexcludedProductIdsInput | string[]
    restrictToCustomerIds?: PromoCodeUpdaterestrictToCustomerIdsInput | string[]
    restrictToFirstOrder?: BoolFieldUpdateOperationsInput | boolean
    createdBy?: JsonNullValueInput | InputJsonValue
    updatedBy?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    version?: IntFieldUpdateOperationsInput | number
    campaign?: PromotionCampaignUpdateOneWithoutPromoCodesNestedInput
    usages?: PromoUsageUpdateManyWithoutPromoCodeNestedInput
  }

  export type PromoCodeUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    campaignId?: NullableStringFieldUpdateOperationsInput | string | null
    code?: StringFieldUpdateOperationsInput | string
    discountType?: StringFieldUpdateOperationsInput | string
    discountValue?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    maxDiscountAmount?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    minOrderValue?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    maxUsesTotal?: NullableIntFieldUpdateOperationsInput | number | null
    maxUsesPerCustomer?: IntFieldUpdateOperationsInput | number
    currentUsageCount?: IntFieldUpdateOperationsInput | number
    validFrom?: DateTimeFieldUpdateOperationsInput | Date | string
    validUntil?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    applicableProductIds?: PromoCodeUpdateapplicableProductIdsInput | string[]
    applicableCategoryIds?: PromoCodeUpdateapplicableCategoryIdsInput | string[]
    excludedProductIds?: PromoCodeUpdateexcludedProductIdsInput | string[]
    restrictToCustomerIds?: PromoCodeUpdaterestrictToCustomerIdsInput | string[]
    restrictToFirstOrder?: BoolFieldUpdateOperationsInput | boolean
    createdBy?: JsonNullValueInput | InputJsonValue
    updatedBy?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    version?: IntFieldUpdateOperationsInput | number
    usages?: PromoUsageUncheckedUpdateManyWithoutPromoCodeNestedInput
  }

  export type PromoCodeCreateManyInput = {
    id: string
    campaignId?: string | null
    code: string
    discountType: string
    discountValue: bigint | number
    currency?: string
    maxDiscountAmount?: bigint | number | null
    minOrderValue?: bigint | number | null
    maxUsesTotal?: number | null
    maxUsesPerCustomer?: number
    currentUsageCount?: number
    validFrom: Date | string
    validUntil: Date | string
    isActive?: boolean
    applicableProductIds?: PromoCodeCreateapplicableProductIdsInput | string[]
    applicableCategoryIds?: PromoCodeCreateapplicableCategoryIdsInput | string[]
    excludedProductIds?: PromoCodeCreateexcludedProductIdsInput | string[]
    restrictToCustomerIds?: PromoCodeCreaterestrictToCustomerIdsInput | string[]
    restrictToFirstOrder?: boolean
    createdBy: JsonNullValueInput | InputJsonValue
    updatedBy?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    version?: number
  }

  export type PromoCodeUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    discountType?: StringFieldUpdateOperationsInput | string
    discountValue?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    maxDiscountAmount?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    minOrderValue?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    maxUsesTotal?: NullableIntFieldUpdateOperationsInput | number | null
    maxUsesPerCustomer?: IntFieldUpdateOperationsInput | number
    currentUsageCount?: IntFieldUpdateOperationsInput | number
    validFrom?: DateTimeFieldUpdateOperationsInput | Date | string
    validUntil?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    applicableProductIds?: PromoCodeUpdateapplicableProductIdsInput | string[]
    applicableCategoryIds?: PromoCodeUpdateapplicableCategoryIdsInput | string[]
    excludedProductIds?: PromoCodeUpdateexcludedProductIdsInput | string[]
    restrictToCustomerIds?: PromoCodeUpdaterestrictToCustomerIdsInput | string[]
    restrictToFirstOrder?: BoolFieldUpdateOperationsInput | boolean
    createdBy?: JsonNullValueInput | InputJsonValue
    updatedBy?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    version?: IntFieldUpdateOperationsInput | number
  }

  export type PromoCodeUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    campaignId?: NullableStringFieldUpdateOperationsInput | string | null
    code?: StringFieldUpdateOperationsInput | string
    discountType?: StringFieldUpdateOperationsInput | string
    discountValue?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    maxDiscountAmount?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    minOrderValue?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    maxUsesTotal?: NullableIntFieldUpdateOperationsInput | number | null
    maxUsesPerCustomer?: IntFieldUpdateOperationsInput | number
    currentUsageCount?: IntFieldUpdateOperationsInput | number
    validFrom?: DateTimeFieldUpdateOperationsInput | Date | string
    validUntil?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    applicableProductIds?: PromoCodeUpdateapplicableProductIdsInput | string[]
    applicableCategoryIds?: PromoCodeUpdateapplicableCategoryIdsInput | string[]
    excludedProductIds?: PromoCodeUpdateexcludedProductIdsInput | string[]
    restrictToCustomerIds?: PromoCodeUpdaterestrictToCustomerIdsInput | string[]
    restrictToFirstOrder?: BoolFieldUpdateOperationsInput | boolean
    createdBy?: JsonNullValueInput | InputJsonValue
    updatedBy?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    version?: IntFieldUpdateOperationsInput | number
  }

  export type PromoUsageCreateInput = {
    id: string
    orderId: string
    customerId: string
    discountType: string
    discountValue: bigint | number
    discountApplied: bigint | number
    currency: string
    orderTotalBefore: bigint | number
    orderTotalAfter: bigint | number
    usedAt?: Date | string
    promoCode: PromoCodeCreateNestedOneWithoutUsagesInput
  }

  export type PromoUsageUncheckedCreateInput = {
    id: string
    promoCodeId: string
    orderId: string
    customerId: string
    discountType: string
    discountValue: bigint | number
    discountApplied: bigint | number
    currency: string
    orderTotalBefore: bigint | number
    orderTotalAfter: bigint | number
    usedAt?: Date | string
  }

  export type PromoUsageUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    customerId?: StringFieldUpdateOperationsInput | string
    discountType?: StringFieldUpdateOperationsInput | string
    discountValue?: BigIntFieldUpdateOperationsInput | bigint | number
    discountApplied?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    orderTotalBefore?: BigIntFieldUpdateOperationsInput | bigint | number
    orderTotalAfter?: BigIntFieldUpdateOperationsInput | bigint | number
    usedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    promoCode?: PromoCodeUpdateOneRequiredWithoutUsagesNestedInput
  }

  export type PromoUsageUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    promoCodeId?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    customerId?: StringFieldUpdateOperationsInput | string
    discountType?: StringFieldUpdateOperationsInput | string
    discountValue?: BigIntFieldUpdateOperationsInput | bigint | number
    discountApplied?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    orderTotalBefore?: BigIntFieldUpdateOperationsInput | bigint | number
    orderTotalAfter?: BigIntFieldUpdateOperationsInput | bigint | number
    usedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PromoUsageCreateManyInput = {
    id: string
    promoCodeId: string
    orderId: string
    customerId: string
    discountType: string
    discountValue: bigint | number
    discountApplied: bigint | number
    currency: string
    orderTotalBefore: bigint | number
    orderTotalAfter: bigint | number
    usedAt?: Date | string
  }

  export type PromoUsageUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    customerId?: StringFieldUpdateOperationsInput | string
    discountType?: StringFieldUpdateOperationsInput | string
    discountValue?: BigIntFieldUpdateOperationsInput | bigint | number
    discountApplied?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    orderTotalBefore?: BigIntFieldUpdateOperationsInput | bigint | number
    orderTotalAfter?: BigIntFieldUpdateOperationsInput | bigint | number
    usedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PromoUsageUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    promoCodeId?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    customerId?: StringFieldUpdateOperationsInput | string
    discountType?: StringFieldUpdateOperationsInput | string
    discountValue?: BigIntFieldUpdateOperationsInput | bigint | number
    discountApplied?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    orderTotalBefore?: BigIntFieldUpdateOperationsInput | bigint | number
    orderTotalAfter?: BigIntFieldUpdateOperationsInput | bigint | number
    usedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AdCarouselCreateInput = {
    id: string
    imageUrl: string
    displayOrder: number
    isActive?: boolean
    linkUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    version?: number
  }

  export type AdCarouselUncheckedCreateInput = {
    id: string
    imageUrl: string
    displayOrder: number
    isActive?: boolean
    linkUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    version?: number
  }

  export type AdCarouselUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    imageUrl?: StringFieldUpdateOperationsInput | string
    displayOrder?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    linkUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    version?: IntFieldUpdateOperationsInput | number
  }

  export type AdCarouselUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    imageUrl?: StringFieldUpdateOperationsInput | string
    displayOrder?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    linkUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    version?: IntFieldUpdateOperationsInput | number
  }

  export type AdCarouselCreateManyInput = {
    id: string
    imageUrl: string
    displayOrder: number
    isActive?: boolean
    linkUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    version?: number
  }

  export type AdCarouselUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    imageUrl?: StringFieldUpdateOperationsInput | string
    displayOrder?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    linkUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    version?: IntFieldUpdateOperationsInput | number
  }

  export type AdCarouselUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    imageUrl?: StringFieldUpdateOperationsInput | string
    displayOrder?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    linkUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    version?: IntFieldUpdateOperationsInput | number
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

  export type PromoCodeListRelationFilter = {
    every?: PromoCodeWhereInput
    some?: PromoCodeWhereInput
    none?: PromoCodeWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type PromoCodeOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PromotionCampaignCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    targetSegment?: SortOrder
    targetCountries?: SortOrder
    targetCustomerTypes?: SortOrder
    totalBudget?: SortOrder
    spentBudget?: SortOrder
    maxRedemptions?: SortOrder
    totalRedemptions?: SortOrder
    startsAt?: SortOrder
    endsAt?: SortOrder
    status?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
    publishedBy?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    publishedAt?: SortOrder
    version?: SortOrder
  }

  export type PromotionCampaignAvgOrderByAggregateInput = {
    totalBudget?: SortOrder
    spentBudget?: SortOrder
    maxRedemptions?: SortOrder
    totalRedemptions?: SortOrder
    version?: SortOrder
  }

  export type PromotionCampaignMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    totalBudget?: SortOrder
    spentBudget?: SortOrder
    maxRedemptions?: SortOrder
    totalRedemptions?: SortOrder
    startsAt?: SortOrder
    endsAt?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    publishedAt?: SortOrder
    version?: SortOrder
  }

  export type PromotionCampaignMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    totalBudget?: SortOrder
    spentBudget?: SortOrder
    maxRedemptions?: SortOrder
    totalRedemptions?: SortOrder
    startsAt?: SortOrder
    endsAt?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    publishedAt?: SortOrder
    version?: SortOrder
  }

  export type PromotionCampaignSumOrderByAggregateInput = {
    totalBudget?: SortOrder
    spentBudget?: SortOrder
    maxRedemptions?: SortOrder
    totalRedemptions?: SortOrder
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

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type PromotionCampaignNullableRelationFilter = {
    is?: PromotionCampaignWhereInput | null
    isNot?: PromotionCampaignWhereInput | null
  }

  export type PromoUsageListRelationFilter = {
    every?: PromoUsageWhereInput
    some?: PromoUsageWhereInput
    none?: PromoUsageWhereInput
  }

  export type PromoUsageOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PromoCodeCountOrderByAggregateInput = {
    id?: SortOrder
    campaignId?: SortOrder
    code?: SortOrder
    discountType?: SortOrder
    discountValue?: SortOrder
    currency?: SortOrder
    maxDiscountAmount?: SortOrder
    minOrderValue?: SortOrder
    maxUsesTotal?: SortOrder
    maxUsesPerCustomer?: SortOrder
    currentUsageCount?: SortOrder
    validFrom?: SortOrder
    validUntil?: SortOrder
    isActive?: SortOrder
    applicableProductIds?: SortOrder
    applicableCategoryIds?: SortOrder
    excludedProductIds?: SortOrder
    restrictToCustomerIds?: SortOrder
    restrictToFirstOrder?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    version?: SortOrder
  }

  export type PromoCodeAvgOrderByAggregateInput = {
    discountValue?: SortOrder
    maxDiscountAmount?: SortOrder
    minOrderValue?: SortOrder
    maxUsesTotal?: SortOrder
    maxUsesPerCustomer?: SortOrder
    currentUsageCount?: SortOrder
    version?: SortOrder
  }

  export type PromoCodeMaxOrderByAggregateInput = {
    id?: SortOrder
    campaignId?: SortOrder
    code?: SortOrder
    discountType?: SortOrder
    discountValue?: SortOrder
    currency?: SortOrder
    maxDiscountAmount?: SortOrder
    minOrderValue?: SortOrder
    maxUsesTotal?: SortOrder
    maxUsesPerCustomer?: SortOrder
    currentUsageCount?: SortOrder
    validFrom?: SortOrder
    validUntil?: SortOrder
    isActive?: SortOrder
    restrictToFirstOrder?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    version?: SortOrder
  }

  export type PromoCodeMinOrderByAggregateInput = {
    id?: SortOrder
    campaignId?: SortOrder
    code?: SortOrder
    discountType?: SortOrder
    discountValue?: SortOrder
    currency?: SortOrder
    maxDiscountAmount?: SortOrder
    minOrderValue?: SortOrder
    maxUsesTotal?: SortOrder
    maxUsesPerCustomer?: SortOrder
    currentUsageCount?: SortOrder
    validFrom?: SortOrder
    validUntil?: SortOrder
    isActive?: SortOrder
    restrictToFirstOrder?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    version?: SortOrder
  }

  export type PromoCodeSumOrderByAggregateInput = {
    discountValue?: SortOrder
    maxDiscountAmount?: SortOrder
    minOrderValue?: SortOrder
    maxUsesTotal?: SortOrder
    maxUsesPerCustomer?: SortOrder
    currentUsageCount?: SortOrder
    version?: SortOrder
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type PromoCodeRelationFilter = {
    is?: PromoCodeWhereInput
    isNot?: PromoCodeWhereInput
  }

  export type PromoUsageCountOrderByAggregateInput = {
    id?: SortOrder
    promoCodeId?: SortOrder
    orderId?: SortOrder
    customerId?: SortOrder
    discountType?: SortOrder
    discountValue?: SortOrder
    discountApplied?: SortOrder
    currency?: SortOrder
    orderTotalBefore?: SortOrder
    orderTotalAfter?: SortOrder
    usedAt?: SortOrder
  }

  export type PromoUsageAvgOrderByAggregateInput = {
    discountValue?: SortOrder
    discountApplied?: SortOrder
    orderTotalBefore?: SortOrder
    orderTotalAfter?: SortOrder
  }

  export type PromoUsageMaxOrderByAggregateInput = {
    id?: SortOrder
    promoCodeId?: SortOrder
    orderId?: SortOrder
    customerId?: SortOrder
    discountType?: SortOrder
    discountValue?: SortOrder
    discountApplied?: SortOrder
    currency?: SortOrder
    orderTotalBefore?: SortOrder
    orderTotalAfter?: SortOrder
    usedAt?: SortOrder
  }

  export type PromoUsageMinOrderByAggregateInput = {
    id?: SortOrder
    promoCodeId?: SortOrder
    orderId?: SortOrder
    customerId?: SortOrder
    discountType?: SortOrder
    discountValue?: SortOrder
    discountApplied?: SortOrder
    currency?: SortOrder
    orderTotalBefore?: SortOrder
    orderTotalAfter?: SortOrder
    usedAt?: SortOrder
  }

  export type PromoUsageSumOrderByAggregateInput = {
    discountValue?: SortOrder
    discountApplied?: SortOrder
    orderTotalBefore?: SortOrder
    orderTotalAfter?: SortOrder
  }

  export type AdCarouselCountOrderByAggregateInput = {
    id?: SortOrder
    imageUrl?: SortOrder
    displayOrder?: SortOrder
    isActive?: SortOrder
    linkUrl?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    version?: SortOrder
  }

  export type AdCarouselAvgOrderByAggregateInput = {
    displayOrder?: SortOrder
    version?: SortOrder
  }

  export type AdCarouselMaxOrderByAggregateInput = {
    id?: SortOrder
    imageUrl?: SortOrder
    displayOrder?: SortOrder
    isActive?: SortOrder
    linkUrl?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    version?: SortOrder
  }

  export type AdCarouselMinOrderByAggregateInput = {
    id?: SortOrder
    imageUrl?: SortOrder
    displayOrder?: SortOrder
    isActive?: SortOrder
    linkUrl?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    version?: SortOrder
  }

  export type AdCarouselSumOrderByAggregateInput = {
    displayOrder?: SortOrder
    version?: SortOrder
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

  export type PromotionCampaignCreatetargetSegmentInput = {
    set: string[]
  }

  export type PromotionCampaignCreatetargetCountriesInput = {
    set: string[]
  }

  export type PromotionCampaignCreatetargetCustomerTypesInput = {
    set: string[]
  }

  export type PromoCodeCreateNestedManyWithoutCampaignInput = {
    create?: XOR<PromoCodeCreateWithoutCampaignInput, PromoCodeUncheckedCreateWithoutCampaignInput> | PromoCodeCreateWithoutCampaignInput[] | PromoCodeUncheckedCreateWithoutCampaignInput[]
    connectOrCreate?: PromoCodeCreateOrConnectWithoutCampaignInput | PromoCodeCreateOrConnectWithoutCampaignInput[]
    createMany?: PromoCodeCreateManyCampaignInputEnvelope
    connect?: PromoCodeWhereUniqueInput | PromoCodeWhereUniqueInput[]
  }

  export type PromoCodeUncheckedCreateNestedManyWithoutCampaignInput = {
    create?: XOR<PromoCodeCreateWithoutCampaignInput, PromoCodeUncheckedCreateWithoutCampaignInput> | PromoCodeCreateWithoutCampaignInput[] | PromoCodeUncheckedCreateWithoutCampaignInput[]
    connectOrCreate?: PromoCodeCreateOrConnectWithoutCampaignInput | PromoCodeCreateOrConnectWithoutCampaignInput[]
    createMany?: PromoCodeCreateManyCampaignInputEnvelope
    connect?: PromoCodeWhereUniqueInput | PromoCodeWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type PromotionCampaignUpdatetargetSegmentInput = {
    set?: string[]
    push?: string | string[]
  }

  export type PromotionCampaignUpdatetargetCountriesInput = {
    set?: string[]
    push?: string | string[]
  }

  export type PromotionCampaignUpdatetargetCustomerTypesInput = {
    set?: string[]
    push?: string | string[]
  }

  export type NullableBigIntFieldUpdateOperationsInput = {
    set?: bigint | number | null
    increment?: bigint | number
    decrement?: bigint | number
    multiply?: bigint | number
    divide?: bigint | number
  }

  export type BigIntFieldUpdateOperationsInput = {
    set?: bigint | number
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

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type PromoCodeUpdateManyWithoutCampaignNestedInput = {
    create?: XOR<PromoCodeCreateWithoutCampaignInput, PromoCodeUncheckedCreateWithoutCampaignInput> | PromoCodeCreateWithoutCampaignInput[] | PromoCodeUncheckedCreateWithoutCampaignInput[]
    connectOrCreate?: PromoCodeCreateOrConnectWithoutCampaignInput | PromoCodeCreateOrConnectWithoutCampaignInput[]
    upsert?: PromoCodeUpsertWithWhereUniqueWithoutCampaignInput | PromoCodeUpsertWithWhereUniqueWithoutCampaignInput[]
    createMany?: PromoCodeCreateManyCampaignInputEnvelope
    set?: PromoCodeWhereUniqueInput | PromoCodeWhereUniqueInput[]
    disconnect?: PromoCodeWhereUniqueInput | PromoCodeWhereUniqueInput[]
    delete?: PromoCodeWhereUniqueInput | PromoCodeWhereUniqueInput[]
    connect?: PromoCodeWhereUniqueInput | PromoCodeWhereUniqueInput[]
    update?: PromoCodeUpdateWithWhereUniqueWithoutCampaignInput | PromoCodeUpdateWithWhereUniqueWithoutCampaignInput[]
    updateMany?: PromoCodeUpdateManyWithWhereWithoutCampaignInput | PromoCodeUpdateManyWithWhereWithoutCampaignInput[]
    deleteMany?: PromoCodeScalarWhereInput | PromoCodeScalarWhereInput[]
  }

  export type PromoCodeUncheckedUpdateManyWithoutCampaignNestedInput = {
    create?: XOR<PromoCodeCreateWithoutCampaignInput, PromoCodeUncheckedCreateWithoutCampaignInput> | PromoCodeCreateWithoutCampaignInput[] | PromoCodeUncheckedCreateWithoutCampaignInput[]
    connectOrCreate?: PromoCodeCreateOrConnectWithoutCampaignInput | PromoCodeCreateOrConnectWithoutCampaignInput[]
    upsert?: PromoCodeUpsertWithWhereUniqueWithoutCampaignInput | PromoCodeUpsertWithWhereUniqueWithoutCampaignInput[]
    createMany?: PromoCodeCreateManyCampaignInputEnvelope
    set?: PromoCodeWhereUniqueInput | PromoCodeWhereUniqueInput[]
    disconnect?: PromoCodeWhereUniqueInput | PromoCodeWhereUniqueInput[]
    delete?: PromoCodeWhereUniqueInput | PromoCodeWhereUniqueInput[]
    connect?: PromoCodeWhereUniqueInput | PromoCodeWhereUniqueInput[]
    update?: PromoCodeUpdateWithWhereUniqueWithoutCampaignInput | PromoCodeUpdateWithWhereUniqueWithoutCampaignInput[]
    updateMany?: PromoCodeUpdateManyWithWhereWithoutCampaignInput | PromoCodeUpdateManyWithWhereWithoutCampaignInput[]
    deleteMany?: PromoCodeScalarWhereInput | PromoCodeScalarWhereInput[]
  }

  export type PromoCodeCreateapplicableProductIdsInput = {
    set: string[]
  }

  export type PromoCodeCreateapplicableCategoryIdsInput = {
    set: string[]
  }

  export type PromoCodeCreateexcludedProductIdsInput = {
    set: string[]
  }

  export type PromoCodeCreaterestrictToCustomerIdsInput = {
    set: string[]
  }

  export type PromotionCampaignCreateNestedOneWithoutPromoCodesInput = {
    create?: XOR<PromotionCampaignCreateWithoutPromoCodesInput, PromotionCampaignUncheckedCreateWithoutPromoCodesInput>
    connectOrCreate?: PromotionCampaignCreateOrConnectWithoutPromoCodesInput
    connect?: PromotionCampaignWhereUniqueInput
  }

  export type PromoUsageCreateNestedManyWithoutPromoCodeInput = {
    create?: XOR<PromoUsageCreateWithoutPromoCodeInput, PromoUsageUncheckedCreateWithoutPromoCodeInput> | PromoUsageCreateWithoutPromoCodeInput[] | PromoUsageUncheckedCreateWithoutPromoCodeInput[]
    connectOrCreate?: PromoUsageCreateOrConnectWithoutPromoCodeInput | PromoUsageCreateOrConnectWithoutPromoCodeInput[]
    createMany?: PromoUsageCreateManyPromoCodeInputEnvelope
    connect?: PromoUsageWhereUniqueInput | PromoUsageWhereUniqueInput[]
  }

  export type PromoUsageUncheckedCreateNestedManyWithoutPromoCodeInput = {
    create?: XOR<PromoUsageCreateWithoutPromoCodeInput, PromoUsageUncheckedCreateWithoutPromoCodeInput> | PromoUsageCreateWithoutPromoCodeInput[] | PromoUsageUncheckedCreateWithoutPromoCodeInput[]
    connectOrCreate?: PromoUsageCreateOrConnectWithoutPromoCodeInput | PromoUsageCreateOrConnectWithoutPromoCodeInput[]
    createMany?: PromoUsageCreateManyPromoCodeInputEnvelope
    connect?: PromoUsageWhereUniqueInput | PromoUsageWhereUniqueInput[]
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type PromoCodeUpdateapplicableProductIdsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type PromoCodeUpdateapplicableCategoryIdsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type PromoCodeUpdateexcludedProductIdsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type PromoCodeUpdaterestrictToCustomerIdsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type PromotionCampaignUpdateOneWithoutPromoCodesNestedInput = {
    create?: XOR<PromotionCampaignCreateWithoutPromoCodesInput, PromotionCampaignUncheckedCreateWithoutPromoCodesInput>
    connectOrCreate?: PromotionCampaignCreateOrConnectWithoutPromoCodesInput
    upsert?: PromotionCampaignUpsertWithoutPromoCodesInput
    disconnect?: PromotionCampaignWhereInput | boolean
    delete?: PromotionCampaignWhereInput | boolean
    connect?: PromotionCampaignWhereUniqueInput
    update?: XOR<XOR<PromotionCampaignUpdateToOneWithWhereWithoutPromoCodesInput, PromotionCampaignUpdateWithoutPromoCodesInput>, PromotionCampaignUncheckedUpdateWithoutPromoCodesInput>
  }

  export type PromoUsageUpdateManyWithoutPromoCodeNestedInput = {
    create?: XOR<PromoUsageCreateWithoutPromoCodeInput, PromoUsageUncheckedCreateWithoutPromoCodeInput> | PromoUsageCreateWithoutPromoCodeInput[] | PromoUsageUncheckedCreateWithoutPromoCodeInput[]
    connectOrCreate?: PromoUsageCreateOrConnectWithoutPromoCodeInput | PromoUsageCreateOrConnectWithoutPromoCodeInput[]
    upsert?: PromoUsageUpsertWithWhereUniqueWithoutPromoCodeInput | PromoUsageUpsertWithWhereUniqueWithoutPromoCodeInput[]
    createMany?: PromoUsageCreateManyPromoCodeInputEnvelope
    set?: PromoUsageWhereUniqueInput | PromoUsageWhereUniqueInput[]
    disconnect?: PromoUsageWhereUniqueInput | PromoUsageWhereUniqueInput[]
    delete?: PromoUsageWhereUniqueInput | PromoUsageWhereUniqueInput[]
    connect?: PromoUsageWhereUniqueInput | PromoUsageWhereUniqueInput[]
    update?: PromoUsageUpdateWithWhereUniqueWithoutPromoCodeInput | PromoUsageUpdateWithWhereUniqueWithoutPromoCodeInput[]
    updateMany?: PromoUsageUpdateManyWithWhereWithoutPromoCodeInput | PromoUsageUpdateManyWithWhereWithoutPromoCodeInput[]
    deleteMany?: PromoUsageScalarWhereInput | PromoUsageScalarWhereInput[]
  }

  export type PromoUsageUncheckedUpdateManyWithoutPromoCodeNestedInput = {
    create?: XOR<PromoUsageCreateWithoutPromoCodeInput, PromoUsageUncheckedCreateWithoutPromoCodeInput> | PromoUsageCreateWithoutPromoCodeInput[] | PromoUsageUncheckedCreateWithoutPromoCodeInput[]
    connectOrCreate?: PromoUsageCreateOrConnectWithoutPromoCodeInput | PromoUsageCreateOrConnectWithoutPromoCodeInput[]
    upsert?: PromoUsageUpsertWithWhereUniqueWithoutPromoCodeInput | PromoUsageUpsertWithWhereUniqueWithoutPromoCodeInput[]
    createMany?: PromoUsageCreateManyPromoCodeInputEnvelope
    set?: PromoUsageWhereUniqueInput | PromoUsageWhereUniqueInput[]
    disconnect?: PromoUsageWhereUniqueInput | PromoUsageWhereUniqueInput[]
    delete?: PromoUsageWhereUniqueInput | PromoUsageWhereUniqueInput[]
    connect?: PromoUsageWhereUniqueInput | PromoUsageWhereUniqueInput[]
    update?: PromoUsageUpdateWithWhereUniqueWithoutPromoCodeInput | PromoUsageUpdateWithWhereUniqueWithoutPromoCodeInput[]
    updateMany?: PromoUsageUpdateManyWithWhereWithoutPromoCodeInput | PromoUsageUpdateManyWithWhereWithoutPromoCodeInput[]
    deleteMany?: PromoUsageScalarWhereInput | PromoUsageScalarWhereInput[]
  }

  export type PromoCodeCreateNestedOneWithoutUsagesInput = {
    create?: XOR<PromoCodeCreateWithoutUsagesInput, PromoCodeUncheckedCreateWithoutUsagesInput>
    connectOrCreate?: PromoCodeCreateOrConnectWithoutUsagesInput
    connect?: PromoCodeWhereUniqueInput
  }

  export type PromoCodeUpdateOneRequiredWithoutUsagesNestedInput = {
    create?: XOR<PromoCodeCreateWithoutUsagesInput, PromoCodeUncheckedCreateWithoutUsagesInput>
    connectOrCreate?: PromoCodeCreateOrConnectWithoutUsagesInput
    upsert?: PromoCodeUpsertWithoutUsagesInput
    connect?: PromoCodeWhereUniqueInput
    update?: XOR<XOR<PromoCodeUpdateToOneWithWhereWithoutUsagesInput, PromoCodeUpdateWithoutUsagesInput>, PromoCodeUncheckedUpdateWithoutUsagesInput>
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

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type PromoCodeCreateWithoutCampaignInput = {
    id: string
    code: string
    discountType: string
    discountValue: bigint | number
    currency?: string
    maxDiscountAmount?: bigint | number | null
    minOrderValue?: bigint | number | null
    maxUsesTotal?: number | null
    maxUsesPerCustomer?: number
    currentUsageCount?: number
    validFrom: Date | string
    validUntil: Date | string
    isActive?: boolean
    applicableProductIds?: PromoCodeCreateapplicableProductIdsInput | string[]
    applicableCategoryIds?: PromoCodeCreateapplicableCategoryIdsInput | string[]
    excludedProductIds?: PromoCodeCreateexcludedProductIdsInput | string[]
    restrictToCustomerIds?: PromoCodeCreaterestrictToCustomerIdsInput | string[]
    restrictToFirstOrder?: boolean
    createdBy: JsonNullValueInput | InputJsonValue
    updatedBy?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    version?: number
    usages?: PromoUsageCreateNestedManyWithoutPromoCodeInput
  }

  export type PromoCodeUncheckedCreateWithoutCampaignInput = {
    id: string
    code: string
    discountType: string
    discountValue: bigint | number
    currency?: string
    maxDiscountAmount?: bigint | number | null
    minOrderValue?: bigint | number | null
    maxUsesTotal?: number | null
    maxUsesPerCustomer?: number
    currentUsageCount?: number
    validFrom: Date | string
    validUntil: Date | string
    isActive?: boolean
    applicableProductIds?: PromoCodeCreateapplicableProductIdsInput | string[]
    applicableCategoryIds?: PromoCodeCreateapplicableCategoryIdsInput | string[]
    excludedProductIds?: PromoCodeCreateexcludedProductIdsInput | string[]
    restrictToCustomerIds?: PromoCodeCreaterestrictToCustomerIdsInput | string[]
    restrictToFirstOrder?: boolean
    createdBy: JsonNullValueInput | InputJsonValue
    updatedBy?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    version?: number
    usages?: PromoUsageUncheckedCreateNestedManyWithoutPromoCodeInput
  }

  export type PromoCodeCreateOrConnectWithoutCampaignInput = {
    where: PromoCodeWhereUniqueInput
    create: XOR<PromoCodeCreateWithoutCampaignInput, PromoCodeUncheckedCreateWithoutCampaignInput>
  }

  export type PromoCodeCreateManyCampaignInputEnvelope = {
    data: PromoCodeCreateManyCampaignInput | PromoCodeCreateManyCampaignInput[]
    skipDuplicates?: boolean
  }

  export type PromoCodeUpsertWithWhereUniqueWithoutCampaignInput = {
    where: PromoCodeWhereUniqueInput
    update: XOR<PromoCodeUpdateWithoutCampaignInput, PromoCodeUncheckedUpdateWithoutCampaignInput>
    create: XOR<PromoCodeCreateWithoutCampaignInput, PromoCodeUncheckedCreateWithoutCampaignInput>
  }

  export type PromoCodeUpdateWithWhereUniqueWithoutCampaignInput = {
    where: PromoCodeWhereUniqueInput
    data: XOR<PromoCodeUpdateWithoutCampaignInput, PromoCodeUncheckedUpdateWithoutCampaignInput>
  }

  export type PromoCodeUpdateManyWithWhereWithoutCampaignInput = {
    where: PromoCodeScalarWhereInput
    data: XOR<PromoCodeUpdateManyMutationInput, PromoCodeUncheckedUpdateManyWithoutCampaignInput>
  }

  export type PromoCodeScalarWhereInput = {
    AND?: PromoCodeScalarWhereInput | PromoCodeScalarWhereInput[]
    OR?: PromoCodeScalarWhereInput[]
    NOT?: PromoCodeScalarWhereInput | PromoCodeScalarWhereInput[]
    id?: StringFilter<"PromoCode"> | string
    campaignId?: StringNullableFilter<"PromoCode"> | string | null
    code?: StringFilter<"PromoCode"> | string
    discountType?: StringFilter<"PromoCode"> | string
    discountValue?: BigIntFilter<"PromoCode"> | bigint | number
    currency?: StringFilter<"PromoCode"> | string
    maxDiscountAmount?: BigIntNullableFilter<"PromoCode"> | bigint | number | null
    minOrderValue?: BigIntNullableFilter<"PromoCode"> | bigint | number | null
    maxUsesTotal?: IntNullableFilter<"PromoCode"> | number | null
    maxUsesPerCustomer?: IntFilter<"PromoCode"> | number
    currentUsageCount?: IntFilter<"PromoCode"> | number
    validFrom?: DateTimeFilter<"PromoCode"> | Date | string
    validUntil?: DateTimeFilter<"PromoCode"> | Date | string
    isActive?: BoolFilter<"PromoCode"> | boolean
    applicableProductIds?: StringNullableListFilter<"PromoCode">
    applicableCategoryIds?: StringNullableListFilter<"PromoCode">
    excludedProductIds?: StringNullableListFilter<"PromoCode">
    restrictToCustomerIds?: StringNullableListFilter<"PromoCode">
    restrictToFirstOrder?: BoolFilter<"PromoCode"> | boolean
    createdBy?: JsonFilter<"PromoCode">
    updatedBy?: JsonNullableFilter<"PromoCode">
    createdAt?: DateTimeFilter<"PromoCode"> | Date | string
    updatedAt?: DateTimeFilter<"PromoCode"> | Date | string
    version?: IntFilter<"PromoCode"> | number
  }

  export type PromotionCampaignCreateWithoutPromoCodesInput = {
    id: string
    name: string
    description?: string | null
    targetSegment?: PromotionCampaignCreatetargetSegmentInput | string[]
    targetCountries?: PromotionCampaignCreatetargetCountriesInput | string[]
    targetCustomerTypes?: PromotionCampaignCreatetargetCustomerTypesInput | string[]
    totalBudget?: bigint | number | null
    spentBudget?: bigint | number
    maxRedemptions?: number | null
    totalRedemptions?: number
    startsAt: Date | string
    endsAt: Date | string
    status?: string
    createdBy: JsonNullValueInput | InputJsonValue
    updatedBy?: NullableJsonNullValueInput | InputJsonValue
    publishedBy?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    publishedAt?: Date | string | null
    version?: number
  }

  export type PromotionCampaignUncheckedCreateWithoutPromoCodesInput = {
    id: string
    name: string
    description?: string | null
    targetSegment?: PromotionCampaignCreatetargetSegmentInput | string[]
    targetCountries?: PromotionCampaignCreatetargetCountriesInput | string[]
    targetCustomerTypes?: PromotionCampaignCreatetargetCustomerTypesInput | string[]
    totalBudget?: bigint | number | null
    spentBudget?: bigint | number
    maxRedemptions?: number | null
    totalRedemptions?: number
    startsAt: Date | string
    endsAt: Date | string
    status?: string
    createdBy: JsonNullValueInput | InputJsonValue
    updatedBy?: NullableJsonNullValueInput | InputJsonValue
    publishedBy?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    publishedAt?: Date | string | null
    version?: number
  }

  export type PromotionCampaignCreateOrConnectWithoutPromoCodesInput = {
    where: PromotionCampaignWhereUniqueInput
    create: XOR<PromotionCampaignCreateWithoutPromoCodesInput, PromotionCampaignUncheckedCreateWithoutPromoCodesInput>
  }

  export type PromoUsageCreateWithoutPromoCodeInput = {
    id: string
    orderId: string
    customerId: string
    discountType: string
    discountValue: bigint | number
    discountApplied: bigint | number
    currency: string
    orderTotalBefore: bigint | number
    orderTotalAfter: bigint | number
    usedAt?: Date | string
  }

  export type PromoUsageUncheckedCreateWithoutPromoCodeInput = {
    id: string
    orderId: string
    customerId: string
    discountType: string
    discountValue: bigint | number
    discountApplied: bigint | number
    currency: string
    orderTotalBefore: bigint | number
    orderTotalAfter: bigint | number
    usedAt?: Date | string
  }

  export type PromoUsageCreateOrConnectWithoutPromoCodeInput = {
    where: PromoUsageWhereUniqueInput
    create: XOR<PromoUsageCreateWithoutPromoCodeInput, PromoUsageUncheckedCreateWithoutPromoCodeInput>
  }

  export type PromoUsageCreateManyPromoCodeInputEnvelope = {
    data: PromoUsageCreateManyPromoCodeInput | PromoUsageCreateManyPromoCodeInput[]
    skipDuplicates?: boolean
  }

  export type PromotionCampaignUpsertWithoutPromoCodesInput = {
    update: XOR<PromotionCampaignUpdateWithoutPromoCodesInput, PromotionCampaignUncheckedUpdateWithoutPromoCodesInput>
    create: XOR<PromotionCampaignCreateWithoutPromoCodesInput, PromotionCampaignUncheckedCreateWithoutPromoCodesInput>
    where?: PromotionCampaignWhereInput
  }

  export type PromotionCampaignUpdateToOneWithWhereWithoutPromoCodesInput = {
    where?: PromotionCampaignWhereInput
    data: XOR<PromotionCampaignUpdateWithoutPromoCodesInput, PromotionCampaignUncheckedUpdateWithoutPromoCodesInput>
  }

  export type PromotionCampaignUpdateWithoutPromoCodesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    targetSegment?: PromotionCampaignUpdatetargetSegmentInput | string[]
    targetCountries?: PromotionCampaignUpdatetargetCountriesInput | string[]
    targetCustomerTypes?: PromotionCampaignUpdatetargetCustomerTypesInput | string[]
    totalBudget?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    spentBudget?: BigIntFieldUpdateOperationsInput | bigint | number
    maxRedemptions?: NullableIntFieldUpdateOperationsInput | number | null
    totalRedemptions?: IntFieldUpdateOperationsInput | number
    startsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    createdBy?: JsonNullValueInput | InputJsonValue
    updatedBy?: NullableJsonNullValueInput | InputJsonValue
    publishedBy?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
  }

  export type PromotionCampaignUncheckedUpdateWithoutPromoCodesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    targetSegment?: PromotionCampaignUpdatetargetSegmentInput | string[]
    targetCountries?: PromotionCampaignUpdatetargetCountriesInput | string[]
    targetCustomerTypes?: PromotionCampaignUpdatetargetCustomerTypesInput | string[]
    totalBudget?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    spentBudget?: BigIntFieldUpdateOperationsInput | bigint | number
    maxRedemptions?: NullableIntFieldUpdateOperationsInput | number | null
    totalRedemptions?: IntFieldUpdateOperationsInput | number
    startsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    createdBy?: JsonNullValueInput | InputJsonValue
    updatedBy?: NullableJsonNullValueInput | InputJsonValue
    publishedBy?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
  }

  export type PromoUsageUpsertWithWhereUniqueWithoutPromoCodeInput = {
    where: PromoUsageWhereUniqueInput
    update: XOR<PromoUsageUpdateWithoutPromoCodeInput, PromoUsageUncheckedUpdateWithoutPromoCodeInput>
    create: XOR<PromoUsageCreateWithoutPromoCodeInput, PromoUsageUncheckedCreateWithoutPromoCodeInput>
  }

  export type PromoUsageUpdateWithWhereUniqueWithoutPromoCodeInput = {
    where: PromoUsageWhereUniqueInput
    data: XOR<PromoUsageUpdateWithoutPromoCodeInput, PromoUsageUncheckedUpdateWithoutPromoCodeInput>
  }

  export type PromoUsageUpdateManyWithWhereWithoutPromoCodeInput = {
    where: PromoUsageScalarWhereInput
    data: XOR<PromoUsageUpdateManyMutationInput, PromoUsageUncheckedUpdateManyWithoutPromoCodeInput>
  }

  export type PromoUsageScalarWhereInput = {
    AND?: PromoUsageScalarWhereInput | PromoUsageScalarWhereInput[]
    OR?: PromoUsageScalarWhereInput[]
    NOT?: PromoUsageScalarWhereInput | PromoUsageScalarWhereInput[]
    id?: StringFilter<"PromoUsage"> | string
    promoCodeId?: StringFilter<"PromoUsage"> | string
    orderId?: StringFilter<"PromoUsage"> | string
    customerId?: StringFilter<"PromoUsage"> | string
    discountType?: StringFilter<"PromoUsage"> | string
    discountValue?: BigIntFilter<"PromoUsage"> | bigint | number
    discountApplied?: BigIntFilter<"PromoUsage"> | bigint | number
    currency?: StringFilter<"PromoUsage"> | string
    orderTotalBefore?: BigIntFilter<"PromoUsage"> | bigint | number
    orderTotalAfter?: BigIntFilter<"PromoUsage"> | bigint | number
    usedAt?: DateTimeFilter<"PromoUsage"> | Date | string
  }

  export type PromoCodeCreateWithoutUsagesInput = {
    id: string
    code: string
    discountType: string
    discountValue: bigint | number
    currency?: string
    maxDiscountAmount?: bigint | number | null
    minOrderValue?: bigint | number | null
    maxUsesTotal?: number | null
    maxUsesPerCustomer?: number
    currentUsageCount?: number
    validFrom: Date | string
    validUntil: Date | string
    isActive?: boolean
    applicableProductIds?: PromoCodeCreateapplicableProductIdsInput | string[]
    applicableCategoryIds?: PromoCodeCreateapplicableCategoryIdsInput | string[]
    excludedProductIds?: PromoCodeCreateexcludedProductIdsInput | string[]
    restrictToCustomerIds?: PromoCodeCreaterestrictToCustomerIdsInput | string[]
    restrictToFirstOrder?: boolean
    createdBy: JsonNullValueInput | InputJsonValue
    updatedBy?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    version?: number
    campaign?: PromotionCampaignCreateNestedOneWithoutPromoCodesInput
  }

  export type PromoCodeUncheckedCreateWithoutUsagesInput = {
    id: string
    campaignId?: string | null
    code: string
    discountType: string
    discountValue: bigint | number
    currency?: string
    maxDiscountAmount?: bigint | number | null
    minOrderValue?: bigint | number | null
    maxUsesTotal?: number | null
    maxUsesPerCustomer?: number
    currentUsageCount?: number
    validFrom: Date | string
    validUntil: Date | string
    isActive?: boolean
    applicableProductIds?: PromoCodeCreateapplicableProductIdsInput | string[]
    applicableCategoryIds?: PromoCodeCreateapplicableCategoryIdsInput | string[]
    excludedProductIds?: PromoCodeCreateexcludedProductIdsInput | string[]
    restrictToCustomerIds?: PromoCodeCreaterestrictToCustomerIdsInput | string[]
    restrictToFirstOrder?: boolean
    createdBy: JsonNullValueInput | InputJsonValue
    updatedBy?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    version?: number
  }

  export type PromoCodeCreateOrConnectWithoutUsagesInput = {
    where: PromoCodeWhereUniqueInput
    create: XOR<PromoCodeCreateWithoutUsagesInput, PromoCodeUncheckedCreateWithoutUsagesInput>
  }

  export type PromoCodeUpsertWithoutUsagesInput = {
    update: XOR<PromoCodeUpdateWithoutUsagesInput, PromoCodeUncheckedUpdateWithoutUsagesInput>
    create: XOR<PromoCodeCreateWithoutUsagesInput, PromoCodeUncheckedCreateWithoutUsagesInput>
    where?: PromoCodeWhereInput
  }

  export type PromoCodeUpdateToOneWithWhereWithoutUsagesInput = {
    where?: PromoCodeWhereInput
    data: XOR<PromoCodeUpdateWithoutUsagesInput, PromoCodeUncheckedUpdateWithoutUsagesInput>
  }

  export type PromoCodeUpdateWithoutUsagesInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    discountType?: StringFieldUpdateOperationsInput | string
    discountValue?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    maxDiscountAmount?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    minOrderValue?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    maxUsesTotal?: NullableIntFieldUpdateOperationsInput | number | null
    maxUsesPerCustomer?: IntFieldUpdateOperationsInput | number
    currentUsageCount?: IntFieldUpdateOperationsInput | number
    validFrom?: DateTimeFieldUpdateOperationsInput | Date | string
    validUntil?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    applicableProductIds?: PromoCodeUpdateapplicableProductIdsInput | string[]
    applicableCategoryIds?: PromoCodeUpdateapplicableCategoryIdsInput | string[]
    excludedProductIds?: PromoCodeUpdateexcludedProductIdsInput | string[]
    restrictToCustomerIds?: PromoCodeUpdaterestrictToCustomerIdsInput | string[]
    restrictToFirstOrder?: BoolFieldUpdateOperationsInput | boolean
    createdBy?: JsonNullValueInput | InputJsonValue
    updatedBy?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    version?: IntFieldUpdateOperationsInput | number
    campaign?: PromotionCampaignUpdateOneWithoutPromoCodesNestedInput
  }

  export type PromoCodeUncheckedUpdateWithoutUsagesInput = {
    id?: StringFieldUpdateOperationsInput | string
    campaignId?: NullableStringFieldUpdateOperationsInput | string | null
    code?: StringFieldUpdateOperationsInput | string
    discountType?: StringFieldUpdateOperationsInput | string
    discountValue?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    maxDiscountAmount?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    minOrderValue?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    maxUsesTotal?: NullableIntFieldUpdateOperationsInput | number | null
    maxUsesPerCustomer?: IntFieldUpdateOperationsInput | number
    currentUsageCount?: IntFieldUpdateOperationsInput | number
    validFrom?: DateTimeFieldUpdateOperationsInput | Date | string
    validUntil?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    applicableProductIds?: PromoCodeUpdateapplicableProductIdsInput | string[]
    applicableCategoryIds?: PromoCodeUpdateapplicableCategoryIdsInput | string[]
    excludedProductIds?: PromoCodeUpdateexcludedProductIdsInput | string[]
    restrictToCustomerIds?: PromoCodeUpdaterestrictToCustomerIdsInput | string[]
    restrictToFirstOrder?: BoolFieldUpdateOperationsInput | boolean
    createdBy?: JsonNullValueInput | InputJsonValue
    updatedBy?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    version?: IntFieldUpdateOperationsInput | number
  }

  export type PromoCodeCreateManyCampaignInput = {
    id: string
    code: string
    discountType: string
    discountValue: bigint | number
    currency?: string
    maxDiscountAmount?: bigint | number | null
    minOrderValue?: bigint | number | null
    maxUsesTotal?: number | null
    maxUsesPerCustomer?: number
    currentUsageCount?: number
    validFrom: Date | string
    validUntil: Date | string
    isActive?: boolean
    applicableProductIds?: PromoCodeCreateapplicableProductIdsInput | string[]
    applicableCategoryIds?: PromoCodeCreateapplicableCategoryIdsInput | string[]
    excludedProductIds?: PromoCodeCreateexcludedProductIdsInput | string[]
    restrictToCustomerIds?: PromoCodeCreaterestrictToCustomerIdsInput | string[]
    restrictToFirstOrder?: boolean
    createdBy: JsonNullValueInput | InputJsonValue
    updatedBy?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    version?: number
  }

  export type PromoCodeUpdateWithoutCampaignInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    discountType?: StringFieldUpdateOperationsInput | string
    discountValue?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    maxDiscountAmount?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    minOrderValue?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    maxUsesTotal?: NullableIntFieldUpdateOperationsInput | number | null
    maxUsesPerCustomer?: IntFieldUpdateOperationsInput | number
    currentUsageCount?: IntFieldUpdateOperationsInput | number
    validFrom?: DateTimeFieldUpdateOperationsInput | Date | string
    validUntil?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    applicableProductIds?: PromoCodeUpdateapplicableProductIdsInput | string[]
    applicableCategoryIds?: PromoCodeUpdateapplicableCategoryIdsInput | string[]
    excludedProductIds?: PromoCodeUpdateexcludedProductIdsInput | string[]
    restrictToCustomerIds?: PromoCodeUpdaterestrictToCustomerIdsInput | string[]
    restrictToFirstOrder?: BoolFieldUpdateOperationsInput | boolean
    createdBy?: JsonNullValueInput | InputJsonValue
    updatedBy?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    version?: IntFieldUpdateOperationsInput | number
    usages?: PromoUsageUpdateManyWithoutPromoCodeNestedInput
  }

  export type PromoCodeUncheckedUpdateWithoutCampaignInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    discountType?: StringFieldUpdateOperationsInput | string
    discountValue?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    maxDiscountAmount?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    minOrderValue?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    maxUsesTotal?: NullableIntFieldUpdateOperationsInput | number | null
    maxUsesPerCustomer?: IntFieldUpdateOperationsInput | number
    currentUsageCount?: IntFieldUpdateOperationsInput | number
    validFrom?: DateTimeFieldUpdateOperationsInput | Date | string
    validUntil?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    applicableProductIds?: PromoCodeUpdateapplicableProductIdsInput | string[]
    applicableCategoryIds?: PromoCodeUpdateapplicableCategoryIdsInput | string[]
    excludedProductIds?: PromoCodeUpdateexcludedProductIdsInput | string[]
    restrictToCustomerIds?: PromoCodeUpdaterestrictToCustomerIdsInput | string[]
    restrictToFirstOrder?: BoolFieldUpdateOperationsInput | boolean
    createdBy?: JsonNullValueInput | InputJsonValue
    updatedBy?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    version?: IntFieldUpdateOperationsInput | number
    usages?: PromoUsageUncheckedUpdateManyWithoutPromoCodeNestedInput
  }

  export type PromoCodeUncheckedUpdateManyWithoutCampaignInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    discountType?: StringFieldUpdateOperationsInput | string
    discountValue?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    maxDiscountAmount?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    minOrderValue?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    maxUsesTotal?: NullableIntFieldUpdateOperationsInput | number | null
    maxUsesPerCustomer?: IntFieldUpdateOperationsInput | number
    currentUsageCount?: IntFieldUpdateOperationsInput | number
    validFrom?: DateTimeFieldUpdateOperationsInput | Date | string
    validUntil?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    applicableProductIds?: PromoCodeUpdateapplicableProductIdsInput | string[]
    applicableCategoryIds?: PromoCodeUpdateapplicableCategoryIdsInput | string[]
    excludedProductIds?: PromoCodeUpdateexcludedProductIdsInput | string[]
    restrictToCustomerIds?: PromoCodeUpdaterestrictToCustomerIdsInput | string[]
    restrictToFirstOrder?: BoolFieldUpdateOperationsInput | boolean
    createdBy?: JsonNullValueInput | InputJsonValue
    updatedBy?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    version?: IntFieldUpdateOperationsInput | number
  }

  export type PromoUsageCreateManyPromoCodeInput = {
    id: string
    orderId: string
    customerId: string
    discountType: string
    discountValue: bigint | number
    discountApplied: bigint | number
    currency: string
    orderTotalBefore: bigint | number
    orderTotalAfter: bigint | number
    usedAt?: Date | string
  }

  export type PromoUsageUpdateWithoutPromoCodeInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    customerId?: StringFieldUpdateOperationsInput | string
    discountType?: StringFieldUpdateOperationsInput | string
    discountValue?: BigIntFieldUpdateOperationsInput | bigint | number
    discountApplied?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    orderTotalBefore?: BigIntFieldUpdateOperationsInput | bigint | number
    orderTotalAfter?: BigIntFieldUpdateOperationsInput | bigint | number
    usedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PromoUsageUncheckedUpdateWithoutPromoCodeInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    customerId?: StringFieldUpdateOperationsInput | string
    discountType?: StringFieldUpdateOperationsInput | string
    discountValue?: BigIntFieldUpdateOperationsInput | bigint | number
    discountApplied?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    orderTotalBefore?: BigIntFieldUpdateOperationsInput | bigint | number
    orderTotalAfter?: BigIntFieldUpdateOperationsInput | bigint | number
    usedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PromoUsageUncheckedUpdateManyWithoutPromoCodeInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    customerId?: StringFieldUpdateOperationsInput | string
    discountType?: StringFieldUpdateOperationsInput | string
    discountValue?: BigIntFieldUpdateOperationsInput | bigint | number
    discountApplied?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    orderTotalBefore?: BigIntFieldUpdateOperationsInput | bigint | number
    orderTotalAfter?: BigIntFieldUpdateOperationsInput | bigint | number
    usedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Aliases for legacy arg types
   */
    /**
     * @deprecated Use PromotionCampaignCountOutputTypeDefaultArgs instead
     */
    export type PromotionCampaignCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = PromotionCampaignCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use PromoCodeCountOutputTypeDefaultArgs instead
     */
    export type PromoCodeCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = PromoCodeCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use PromotionCampaignDefaultArgs instead
     */
    export type PromotionCampaignArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = PromotionCampaignDefaultArgs<ExtArgs>
    /**
     * @deprecated Use PromoCodeDefaultArgs instead
     */
    export type PromoCodeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = PromoCodeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use PromoUsageDefaultArgs instead
     */
    export type PromoUsageArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = PromoUsageDefaultArgs<ExtArgs>
    /**
     * @deprecated Use AdCarouselDefaultArgs instead
     */
    export type AdCarouselArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = AdCarouselDefaultArgs<ExtArgs>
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