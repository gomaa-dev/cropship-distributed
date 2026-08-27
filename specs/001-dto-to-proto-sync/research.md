# Research: DTO-to-Proto Synchronization & Codegen Pipeline

**Date**: 2026-08-27  
**Status**: Complete

## Research Task 1: Proto Generation Strategy — AST-based vs Decorator Reflection

### Decision: Custom TypeScript AST-based codegen script using `ts-morph`

### Rationale
- The project uses NestJS with `class-validator` and `class-transformer` decorators on DTO classes. A decorator-reflection approach (`reflect-metadata` at runtime) would require importing and instantiating every DTO in a Node process, pulling in NestJS/Swagger dependencies — fragile and slow.
- `ts-morph` (the TypeScript AST wrapper) can statically analyse source files, extract class properties, their types, and decorator names without executing any code.
- No production dependency — `ts-morph` is devDependencies-only, used at build time.
- Existing tools (`nestjs-proto-gen`, `ts-proto`) work in the *opposite* direction (proto → TS) and don't support DTO → proto generation from class-validator decorators.

### Alternatives Considered
| Alternative | Rejected Because |
|---|---|
| `nestjs-proto-gen` | Generates TS stubs from `.proto`, not the other direction |
| `ts-proto` | Same — proto-first, doesn't read class-validator decorators |
| Runtime `reflect-metadata` | Requires booting NestJS context, importing all DTO classes, slow and fragile |
| Hand-maintained proto + CI diff | Still manual, defeats the purpose |

---

## Research Task 2: Current Proto Architecture & Migration Path

### Findings
1. **Current state**: Every service has a `proto/` directory containing **all 12 proto files** (one per service domain) — 132 total proto files across 12 services. These are exact copies.
2. **Proto content**: Most RPCs accept `Empty` as request and return a single `string data = 1` response. Only `user-service/proto/user.proto` has properly typed request/response messages. All others are placeholder stubs wrapping JSON serialization.
3. **Gateway proto**: The API gateway loads protos from `api-gateway/proto/` via `join(__dirname, '../proto/<service>.proto')`. These are also stubs.
4. **Impact**: The current architecture serializes entire objects as JSON strings into a single proto `string data` field — no type safety on the wire. The codegen pipeline will replace stubs with properly structured messages derived from DTOs.

### Decision: Centralize protos in `shared/proto/generated/` and symlink or copy to service `proto/` dirs

### Rationale
- NestJS `@grpc/proto-loader` requires proto files at a filesystem path relative to each service's working directory.
- Generation outputs go to `shared/proto/generated/<service>.proto`.
- Each service's `proto/` directory references the generated protos (via copy step in build, or direct path resolution).
- Hand-authored RPC service definitions (the `service { }` block with method names) are kept in a separate manifest/config, not in the generated file — the codegen script reads controller `@GrpcMethod` decorators to auto-generate service blocks too.

---

## Research Task 3: Type Mapping — DTO TypeScript Types → Protobuf Types

### Decision: Deterministic mapping table with special-case handlers

| TypeScript Type | Protobuf Type | Notes |
|---|---|---|
| `string` | `string` | Direct |
| `number` | `double` | Default for JS numbers (no int/float distinction at runtime) |
| `boolean` | `bool` | Direct |
| `Date` | `string` | ISO-8601 string serialization (gRPC JSON already does this) |
| `T[]` / `Array<T>` | `repeated T` | Recursive resolution |
| `T \| undefined` (optional) | `optional T` | Proto3 optional keyword |
| Enum (`string literal union` or TS `enum`) | `enum` or `string` | Prefer proto `enum` when source is a TS enum; fallback to `string` for string literal unions |
| Nested DTO class | Sub-message | Recursively generate |
| `Record<string, T>` | `map<string, T>` | Proto3 map type |
| `any` / `unknown` | `google.protobuf.Struct` | Rare, flag as warning |

### Special Cases
- **`@IsInt()` / `@IsNumber({ maxDecimalPlaces: 0 })`**: Override `double` → `int32`
- **`@IsEnum(MyEnum)`**: Extract enum values from the referenced TS enum, generate proto `enum`
- **Inheritance (`extends`)**: Flatten inherited properties into the child message
- **`PartialType()` / `OmitType()`**: Resolve via AST — all fields become `optional`

---

## Research Task 4: Per-Service DTO Location Audit

### Findings
DTOs currently live in per-service `src/api/dtos/` directories:
- `auth-service/src/api/dtos/` — 14 files (login, logout, reset-password, phone-register, etc.)
- `order-service/src/api/dtos/requests/` + `responses/` — 14 request DTOs, response DTOs
- `catalog-product-service/src/api/dtos/` — product, category, wishlist DTOs
- `customer-service/src/api/dtos/`
- `logistics-service/src/api/dtos/`
- `notification-service/src/api/dtos/`
- `payment-service/src/api/dtos/`
- `promotion-service/src/api/dtos/`
- `search-service/src/api/dtos/`
- `supplier-service/src/api/dtos/`
- `user-service/src/api/dtos/`
- `admin-service/src/api/dtos/`
- `audit-service/src/api/dtos/`
- `shared/contracts/logistics/api/dtos/` — already in shared

### Decision: Consolidate all DTOs into a single canonical `@shared/dtos` package (Phase 0)

### Rationale
- **Rule 5 Compliance**: The user strictly mandated "One shared DTO package, zero per-service copies." Keeping them per-service violates this rule and perpetuates the schema drift problem.
- **Separation of Concerns**: Pure data-shape interfaces (fields + `class-validator` decorators) will be extracted to `shared/dtos/<service>/`.
- **Local Adapters**: Service-specific logic (e.g., `toCommand()`, `@NormalizePhone()`) will remain in the microservice as local adapters or extended classes in `src/api/adapters/`.
- **Codegen Source**: The codegen pipeline will exclusively read from the consolidated `shared/dtos/` package, ensuring it generates protos from the true single source of truth.

---

## Research Task 5: CI Drift Detection Approach

### Decision: `npm run proto:check` script that regenerates and `git diff --exit-code`

### Rationale
- Simple, no new tools — just run the codegen script in CI, then check if `git diff --exit-code shared/proto/generated/` passes.
- If anyone edited a generated proto by hand, or changed a DTO without regenerating, CI fails with the exact diff.
- Runs in < 5 seconds (AST parsing of ~150 DTO files).

### Implementation
```bash
# In CI pipeline (.github/workflows/proto-drift.yml)
npm run proto:generate
git diff --exit-code shared/proto/generated/
```

---

## Research Task 6: Gateway Proto Path Resolution

### Decision: Gateway and services both reference `shared/proto/generated/`

### Rationale
- Current gateway loads from `join(__dirname, '../proto/<service>.proto')` — relative to compiled JS output.
- After migration, update to `join(process.cwd(), 'shared/proto/generated/<service>.proto')` or use a config constant.
- This eliminates the 132-file duplication (12 protos × 11 services).
- Each service's main module already imports from `@shared/` — the path alias resolves cleanly.
