# Data Model: DTO-to-Proto Synchronization & Codegen Pipeline

**Date**: 2026-08-27  
**Status**: Complete

## Entities

### 1. DTO Source File

A TypeScript class file decorated with `class-validator` and optionally `class-transformer` / `@nestjs/swagger` decorators, serving as the canonical definition for an API or gRPC data contract.

| Attribute | Type | Description |
|---|---|---|
| `filePath` | `string` | Absolute path to the DTO `.ts` file |
| `className` | `string` | DTO class name (e.g., `LoginDto`, `CreateOrderRequestDto`) |
| `serviceName` | `string` | Owning service domain (e.g., `auth`, `order`, `user`) |
| `properties` | `DtoProperty[]` | Extracted class properties with type metadata |
| `parentClass` | `string \| null` | If extends another DTO (for inheritance flattening) |

### 2. DtoProperty

A single property extracted from a DTO class via AST analysis.

| Attribute | Type | Description |
|---|---|---|
| `name` | `string` | Property name (e.g., `phoneNumber`, `cartId`) |
| `tsType` | `string` | TypeScript type (`string`, `number`, `boolean`, `Date`, nested class, enum) |
| `isOptional` | `boolean` | `true` if `@IsOptional()` or `?` modifier |
| `isArray` | `boolean` | `true` if `T[]` or `Array<T>` or `@IsArray()` |
| `isEnum` | `boolean` | `true` if `@IsEnum()` decorator present |
| `enumRef` | `string \| null` | Referenced enum name for proto enum generation |
| `nestedType` | `string \| null` | Referenced DTO class name for sub-message generation |
| `isInt` | `boolean` | `true` if `@IsInt()` — overrides `double` → `int32` |

### 3. ProtoServiceDefinition

Generated protobuf service block derived from gRPC controller `@GrpcMethod` decorators.

| Attribute | Type | Description |
|---|---|---|
| `packageName` | `string` | Proto package name (e.g., `auth`, `order`) |
| `serviceName` | `string` | Proto service name (e.g., `AuthService`, `OrderService`) |
| `rpcs` | `RpcDefinition[]` | List of RPC method definitions |

### 4. RpcDefinition

A single RPC method mapping controller method → proto rpc.

| Attribute | Type | Description |
|---|---|---|
| `methodName` | `string` | Proto RPC name (e.g., `AuthLogin`, `OrderCreate`) |
| `requestMessage` | `string` | Proto message name for request (e.g., `LoginDto` → `LoginRequest`) |
| `responseMessage` | `string` | Proto message name for response |

### 5. ProtoMessage

A generated protobuf message definition.

| Attribute | Type | Description |
|---|---|---|
| `name` | `string` | Message name (e.g., `LoginRequest`, `CreateOrderRequest`) |
| `fields` | `ProtoField[]` | Ordered list of message fields |

### 6. ProtoField

A single field in a protobuf message.

| Attribute | Type | Description |
|---|---|---|
| `name` | `string` | Field name in snake_case (e.g., `phone_number`) |
| `protoType` | `string` | Protobuf type (`string`, `int32`, `double`, `bool`, message name, enum name) |
| `fieldNumber` | `number` | Auto-assigned sequential field number |
| `isOptional` | `boolean` | Whether to use `optional` keyword (proto3) |
| `isRepeated` | `boolean` | Whether to use `repeated` keyword |
| `isMap` | `boolean` | Whether to use `map<K, V>` |

## Relationships

```
DtoSourceFile 1──* DtoProperty        (a DTO has many properties)
DtoSourceFile *──1 ProtoMessage       (each DTO maps to one proto message)
DtoProperty   1──1 ProtoField         (each DTO property maps to one proto field)
ProtoServiceDefinition 1──* RpcDefinition  (a service has many RPCs)
RpcDefinition *──1 ProtoMessage       (each RPC references request/response messages)
```

## Type Mapping Rules

| DTO Decorator / TS Type | Proto Output |
|---|---|
| `@IsString()` / `string` | `string` |
| `@IsNumber()` / `number` | `double` |
| `@IsInt()` / `number` with int decorator | `int32` |
| `@IsBoolean()` / `boolean` | `bool` |
| `Date` | `string` (ISO-8601) |
| `@IsEnum(E)` with TS enum `E` | `enum E { ... }` |
| `@IsArray()` + `@Type(() => T)` | `repeated T` |
| `@ValidateNested()` + `@Type(() => T)` | sub-message `T` |
| `@IsOptional()` or `prop?: T` | `optional T` |
| `Record<string, T>` | `map<string, T>` |

## Naming Conventions

| DTO Class Name | Proto Message Name | Conversion Rule |
|---|---|---|
| `LoginDto` | `LoginRequest` | Strip `Dto` suffix, append `Request` |
| `CreateOrderRequestDto` | `CreateOrderRequest` | Strip `RequestDto` / `Dto` suffix, ensure `Request` |
| `UserResponse` (response type) | `UserResponse` | Keep as-is if already ends in `Response` |

## Field Naming Convention

TypeScript `camelCase` → Proto `snake_case`:
- `phoneNumber` → `phone_number`
- `cartId` → `cart_id`
- `isActive` → `is_active`
