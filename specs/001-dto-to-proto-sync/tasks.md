# Tasks: DTO-to-Proto Synchronization & Codegen Pipeline

**Input**: Design documents from `specs/001-dto-to-proto-sync/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/grpc-proto-contract.md, quickstart.md

**Tests**: Test validation steps are covered in `quickstart.md`. No separate test tasks are generated as this is a build-time infrastructure feature.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup & Foundational

**Purpose**: Core infrastructure and prerequisite structure that MUST be complete before codegen can be built.

**⚠️ CRITICAL**: No codegen work can begin until DTOs are consolidated.

- [x] T001 Initialize canonical `shared/dtos/` package with `index.ts` barrel exports
- [x] T002 Add `@shared/dtos/*` path alias mapping to `shared/dtos/*` in `tsconfig.json`
- [x] T003 Create `shared/scripts/proto-codegen/` directory structure for build tools

**Checkpoint**: Foundation ready - DTO consolidation (US1) can begin.

---

## Phase 2: User Story 1 - Centralized DTO Package (Priority: P1) 🎯 MVP

**Goal**: Consolidate all per-service DTO copies into a single canonical `shared/dtos/` package.

**Independent Test**: Can be tested by deleting all per-service `dtos/` folders, building the project, and verifying compile-time type resolution.

### Implementation for User Story 1

- [x] T004 [US1] Move pure data-shape DTOs from `auth-service/src/api/dtos/` to `shared/dtos/auth/`
- [x] T005 [US1] Move pure data-shape DTOs from `user-service/src/api/dtos/` to `shared/dtos/user/`
- [x] T006 [US1] Move pure data-shape DTOs from `order-service/src/api/dtos/` to `shared/dtos/order/`
- [x] T007 [US1] Move pure data-shape DTOs from `catalog-product-service/src/api/dtos/` to `shared/dtos/product/`
- [x] T008 [US1] Move pure data-shape DTOs from `customer-service/src/api/dtos/` to `shared/dtos/customer/`
- [x] T009 [US1] Move pure data-shape DTOs from `logistics-service/src/api/dtos/` to `shared/dtos/logistics/`
- [x] T010 [US1] Move pure data-shape DTOs from `notification-service/src/api/dtos/` to `shared/dtos/notification/`
- [x] T011 [US1] Move pure data-shape DTOs from `payment-service/src/api/dtos/` to `shared/dtos/payment/`
- [x] T012 [US1] Move pure data-shape DTOs from `promotion-service/src/api/dtos/` to `shared/dtos/promotion/`
- [x] T013 [US1] Move pure data-shape DTOs from `search-service/src/api/dtos/` to `shared/dtos/search/`
- [x] T014 [US1] Move pure data-shape DTOs from `supplier-service/src/api/dtos/` to `shared/dtos/supplier/`
- [x] T015 [US1] Move pure data-shape DTOs from `admin-service/src/api/dtos/` to `shared/dtos/admin/`
- [x] T016 [US1] Extract service-specific logic (e.g., `toCommand()`) from consolidated DTOs into local adapters in `<service>/src/api/adapters/`
- [x] T017 [US1] Delete all redundant per-service `src/api/dtos/` directories and update all import paths across 12 services and `api-gateway`

**Checkpoint**: At this point, the monolithic DTO package is the single source of truth, and the project compiles.

---

## Phase 3: User Story 2 - Automated DTO-to-Proto Codegen (Priority: P1)

**Goal**: Automated build-time codegen tool that inspects TypeScript DTO classes and emits protobuf service and message definitions.

**Independent Test**: Can be tested by running `npm run proto:generate` and verifying output in `shared/proto/generated/`.

### Implementation for User Story 2

- [x] T018 [US2] Implement `shared/scripts/proto-codegen/config.ts` defining `ServiceConfig` mappings
- [x] T019 [US2] Implement `shared/scripts/proto-codegen/type-mapper.ts` for TS to Protobuf type translation rules
- [x] T020 [US2] Implement `shared/scripts/proto-codegen/dto-parser.ts` using AST to extract DTO metadata
- [x] T021 [US2] Implement `shared/scripts/proto-codegen/proto-emitter.ts` to build and format `.proto` string definitions
- [x] T022 [US2] Implement `shared/scripts/proto-codegen/generate.ts` and `run.js` main entry point orchestrating parsing and emitting
- [x] T023 [US2] Add `proto:generate` script to `package.json` referencing codegen
- [x] T024 [US2] Create `shared/proto/generated/` output directory and run codegen script to emit 12 `.proto` files

**Checkpoint**: Codegen pipeline works end-to-end; generated `.proto` files are accurately mirroring DTOs.

---

## Phase 4: User Story 3 - Strongly-Typed gRPC Signatures & Proto Migration (Priority: P2)

**Goal**: gRPC controllers use native DTO types directly; services load generated protos instead of redundant copies.

**Independent Test**: Inspect gRPC controller methods for strict typing; boot gateway and services without proto load errors.

### Implementation for User Story 3

- [x] T025 [US3] Update all 12 `<service-name>.module.ts` files to load `protoPath` from `shared/proto/generated/`
- [x] T026 [US3] Update `api-gateway.module.ts` to load all 12 `protoPath` references from `shared/proto/generated/`
- [x] T027 [US3] Delete all 132 per-service stub `.proto` files (11 copies × 12 services)
- [x] T028 [US3] Ensure all 49 gRPC controller methods declare direct DTO class parameter types (e.g., `data: LoginDto`)
- [x] T029 [US3] Remove any `ValidationPipe` usage on gRPC controllers, relying on API gateway for validation

**Checkpoint**: All services running on generated protos, structurally trusted gRPC boundaries.

---

## Phase 5: User Story 4 - CI Guardrail for Drift Detection (Priority: P2)

**Goal**: CI pipeline automatically fails the build if generated protos diverge from DTOs.

**Independent Test**: Modifying a DTO field without regenerating causes `npm run proto:check` to fail.

### Implementation for User Story 4

- [x] T030 [US4] Add `proto:check` script to `package.json` (`npm run proto:generate && git diff --exit-code shared/proto/generated/`)
- [x] T031 [US4] Create `.github/workflows/proto-drift.yml` to run the check in CI
- [x] T032 [US4] Document regenerate workflow (Rule 7) in project `README.md`

**Checkpoint**: All user stories fully implemented; CI guardrails active.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [x] T033 Code cleanup and refactoring in shared DTO package
- [x] T034 Run quickstart.md validation (Scenarios 1-6)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies - can start immediately
- **Phase 2 (US1)**: Depends on Phase 1 - BLOCKS US2, US3, US4
- **Phase 3 (US2)**: Depends on Phase 2 - BLOCKS US3, US4
- **Phase 4 (US3)**: Depends on Phase 3
- **Phase 5 (US4)**: Depends on Phase 3

### User Story Dependencies

- **User Story 1 (P1)**: Prerequisite for all downstream codegen. Must be completed first.
- **User Story 2 (P1)**: Depends on US1. Core codegen implementation.
- **User Story 3 (P2)**: Depends on US2. Relies on generated output to switch proto paths.
- **User Story 4 (P2)**: Depends on US2. Needs functioning codegen script to run diffs.

### Parallel Opportunities

- DTO extraction (T004-T015) can be parallelized across different service domains.
- Codegen pipeline modules (T018, T019, T020, T021) can be developed independently before integrating in `generate.ts`.
- Proto path updates (T025, T026) can be done in parallel.

---

## Implementation Strategy

### MVP First (User Story 1 & 2)

1. Complete Phase 1: Setup
2. Complete Phase 2: Centralize DTOs (US1)
3. Complete Phase 3: Codegen Pipeline (US2)
4. **STOP and VALIDATE**: Test `npm run proto:generate` independently (Quickstart Scenarios 1 & 2).

### Incremental Delivery

1. Deploy US1 (DTO consolidation) as an independent PR to de-risk massive import path changes.
2. Deploy US2 (Codegen script + generated output) as a second PR.
3. Deploy US3 (Proto path migration) to finally cut over from stub protos to generated protos.
4. Deploy US4 (CI Guardrail) to enforce long-term maintainability.
