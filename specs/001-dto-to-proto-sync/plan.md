# Implementation Plan: DTO-to-Proto Synchronization & Codegen Pipeline

**Branch**: N/A (main) | **Date**: 2026-08-27 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/001-dto-to-proto-sync/spec.md`

## Summary

Consolidate all per-service DTO copies into a single canonical `shared/dtos/` package, then build a TypeScript AST-based codegen pipeline that reads DTO classes from that consolidated package and gRPC controller `@GrpcMethod` decorators, emitting properly-typed `.proto` files into `shared/proto/generated/`. This replaces the current stub protos (132 duplicate files returning `string data = 1`) with structurally accurate messages derived from DTOs — the single source of truth. All services and gateway then reference the centralized generated protos, and a CI drift-check script enforces alignment.

## Technical Context

**Language/Version**: TypeScript 5.3 / Node.js 18+

**Primary Dependencies**: NestJS 10, `@grpc/grpc-js`, `@grpc/proto-loader`, `class-validator`, `class-transformer`, `ts-morph` (dev)

**Storage**: N/A (build-time tooling, no runtime storage)

**Testing**: Manual validation via quickstart scenarios; CI drift detection via `git diff --exit-code`

**Target Platform**: Linux (CI/CD) + Windows (local dev)

**Project Type**: NestJS monorepo with 12 microservices + API gateway

**Performance Goals**: Proto generation completes in < 10 seconds for all services

**Constraints**: Zero runtime impact — codegen is build-time only. No breaking changes to existing controller logic.

**Scale/Scope**: ~150 DTO files across 12 services, 49 gRPC controllers, 132 existing proto files to replace

## Architecture Rules (from spec)

> These rules are non-negotiable and must be enforced throughout implementation.

1. **DTOs are the single source of truth** — protos are generated artifacts, not hand-authored.
2. **A codegen step converts DTO classes → `.proto` message definitions** — runs as a build step, not manually.
3. **gRPC controller method params are the DTO class** — enforced by the generation pipeline, not by convention.
4. **Validation stays gateway-only; gRPC does a structural trust boundary, not a re-validation.** No `ValidationPipe` on gRPC controllers. The DTO on the gRPC side is a type contract, not a runtime validation gate. Do NOT add class-validator pipes to gRPC controllers just because the class has decorators.
5. **One shared DTO package, zero per-service copies.** All per-service `src/api/dtos/` directories are consolidated into `shared/dtos/<service>/`. Both API gateway and every microservice import from the single shared package via `@shared/dtos/<service>`. This is non-negotiable.
6. **CI guardrail: fail the build if proto and DTO drift.** CI regenerates proto from DTOs and diffs against committed generated output — if it produces a diff, fail the build.
7. **Regenerate, don't hand-patch, on every DTO change.** Any PR touching a shared DTO must include the regenerated `.proto` output in the same commit.

## Constitution Check

*GATE: Constitution is unpopulated (blank template). No gates to enforce. Proceeding.*

## Phased Execution Order

### Phase 0 — DTO Consolidation (prerequisite for codegen)

Move all per-service `src/api/dtos/` directories into `shared/dtos/<service>/`. Split DTO files that contain service-specific logic (`toCommand()` methods, service-specific decorators) into:
- **Pure data-shape DTO** (fields + `class-validator` decorators only) → lives in `shared/dtos/<service>/`
- **Service-local adapter** (imports the shared DTO, adds `toCommand()` or extends it) → stays in `<service>/src/api/`

Update all import paths across all services and gateway. Delete the per-service `src/api/dtos/` directories. Add `@shared/dtos/*` path alias to `tsconfig.json`.

### Phase 1 — Codegen Pipeline

Build the `ts-morph`-based codegen script in `shared/scripts/proto-codegen/` that reads from the consolidated `shared/dtos/` package. Output generated `.proto` files to `shared/proto/generated/`.

### Phase 2 — Proto Path Migration

Update every service module and gateway module to load protos from `shared/proto/generated/` instead of per-service `proto/` directories. Delete the 132 per-service stub proto files.

### Phase 3 — gRPC Controller Typing

Ensure all 49 gRPC controllers use the shared DTO class directly as method parameter type. Remove any remaining `data: any`, `Record<string, unknown>`, `Object.assign`, or double type assertions. Verify zero `ValidationPipe` usage on gRPC controllers.

### Phase 4 — CI Guardrail

Add `.github/workflows/proto-drift.yml` that runs `npm run proto:generate` then `git diff --exit-code shared/proto/generated/`.

## Project Structure

### Documentation (this feature)

```text
specs/001-dto-to-proto-sync/
├── spec.md              # Feature specification
├── plan.md              # This file
├── research.md          # Research & decisions
├── data-model.md        # Entity & type mapping model
├── quickstart.md        # Validation guide
├── contracts/
│   └── grpc-proto-contract.md  # Generated proto contract definition
└── tasks.md             # Task breakdown (/speckit-tasks)
```

### Source Code (repository root)

```text
shared/
├── dtos/                        # CANONICAL DTO PACKAGE (Phase 0 output)
│   ├── auth/                    # Auth DTOs (login, logout, reset-password, etc.)
│   ├── user/                    # User DTOs
│   ├── order/                   # Order DTOs (create-order, cart, refund, etc.)
│   ├── product/                 # Product/catalog DTOs
│   ├── customer/                # Customer DTOs
│   ├── logistics/               # Logistics/delivery DTOs
│   ├── notification/            # Notification DTOs
│   ├── payment/                 # Payment DTOs
│   ├── promotion/               # Promotion DTOs
│   ├── search/                  # Search DTOs
│   ├── supplier/                # Supplier DTOs
│   ├── admin/                   # Admin DTOs
│   └── index.ts                 # Barrel exports
├── scripts/
│   └── proto-codegen/
│       ├── generate.ts          # Main codegen entry point
│       ├── config.ts            # Service configs (DTO paths, controller paths)
│       ├── dto-parser.ts        # ts-morph AST parser for DTO classes
│       ├── proto-emitter.ts     # Proto file string builder / writer
│       └── type-mapper.ts       # TS type → Proto type mapping
├── proto/
│   └── generated/               # OUTPUT: all generated .proto files
│       ├── auth.proto
│       ├── user.proto
│       ├── order.proto
│       ├── product.proto
│       ├── customer.proto
│       ├── logistics.proto
│       ├── notification.proto
│       ├── payment.proto
│       ├── promotion.proto
│       ├── search.proto
│       ├── supplier.proto
│       └── admin.proto

# Per-service changes:
<service-name>/
├── src/
│   └── <service-name>.module.ts  # Update protoPath to shared/proto/generated/
│   └── api/
│       ├── adapters/              # Service-local DTO adapters (toCommand(), etc.)
│       └── controllers/
│           └── *-grpc.controller.ts  # Import DTOs from @shared/dtos/<service>

api-gateway/
├── src/
│   └── api-gateway.module.ts    # Update all 12 protoPath references

.github/
└── workflows/
    └── proto-drift.yml          # CI workflow for drift detection
```

**Structure Decision**: Canonical DTOs consolidated in `shared/dtos/<service>/`. Codegen tooling in `shared/scripts/proto-codegen/`. Generated protos in `shared/proto/generated/`. Service-specific DTO logic (e.g., `toCommand()` adapters) stays per-service in `src/api/adapters/`. Per-service `proto/` and `src/api/dtos/` directories become obsolete after migration.

## Complexity Tracking

No constitution violations to justify.
