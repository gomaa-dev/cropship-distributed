# Feature Specification: DTO-to-Proto Synchronization & Codegen Pipeline

**Feature Directory**: `specs/001-dto-to-proto-sync`

**Created**: 2026-08-27

**Status**: Draft

**Input**: User description: "since the http dtos was already wired to my application layer i think we shall sync generate the the protos from the dtos to be working fine with the usecases/services without much refactor, gimme now the proper rules"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Centralized DTO Package as Canonical Source of Truth (Priority: P1)

As a backend engineer developing or modifying microservice endpoints, I want all data transfer objects (DTOs) defined in a single, centralized shared package so that there are zero duplicated DTO definitions across the 14 microservices and API gateway, avoiding schema drift and broken dependencies.

**Why this priority**: Centralizing DTOs eliminates cross-service redundancy, ensures consistent validation decorators, and serves as the single foundation for the automated proto generation pipeline.

**Independent Test**: Can be tested by deleting all per-service DTO folders, importing all DTOs from the centralized shared package across services, and verifying compile-time type resolution.

**Acceptance Scenarios**:
1. **Given** 14 separate microservices and API gateway, **When** per-service redundant `dtos/` directories are removed, **Then** all services and gateways import cleanly from the unified `@shared/dtos` package.
2. **Given** an existing DTO with class-validator decorators, **When** used across API gateway and microservice gRPC boundaries, **Then** all field types and metadata remain uniform across all consumers.

---

### User Story 2 - Automated DTO-to-Proto Codegen Build Step (Priority: P1)

As a microservice developer, I want an automated build-time codegen tool that inspects TypeScript DTO classes and emits protobuf (`.proto`) service and message definitions into a dedicated generated directory, so that nobody has to hand-author or manually maintain `.proto` files matching DTOs.

**Why this priority**: Eliminates manual synchronization errors between TypeScript types and Protobuf schemas, ensuring 100% wire contract fidelity with the existing application layer.

**Independent Test**: Can be tested by running `npm run codegen:proto` and verifying that generated `.proto` files in the dedicated `generated/proto/` path accurately mirror all DTO properties, field numbers, and types.

**Acceptance Scenarios**:
1. **Given** decorated DTO classes, **When** the proto generator runs, **Then** valid `.proto` definitions are emitted into the `generated/proto` output directory without overwriting hand-crafted custom service definitions.
2. **Given** non-primitive field types (such as `Date`, nested DTOs, optional values), **When** codegen executes, **Then** types map cleanly to standard proto equivalents (e.g., `google.protobuf.Timestamp` / `string`, sub-messages, `optional` fields).

---

### User Story 3 - Strongly-Typed gRPC Controller Method Signatures (Priority: P2)

As a microservice engineer, I want gRPC controller method parameters to directly accept the corresponding DTO class without manual `Object.assign` or `as any` type-casting, so that controller code is clean, type-safe, and directly interoperable with application use cases.

**Why this priority**: Since Protobuf messages are generated from DTOs, the wire representation and DTO shape are mathematically identical, making native DTO typing safe and idiomatic.

**Independent Test**: Can be tested by inspecting gRPC controller methods to verify signature `async login(data: LoginDto): Promise<AuthResponse>` without casting or manual property copying.

**Acceptance Scenarios**:
1. **Given** a gRPC controller handler, **When** receiving a gRPC call, **Then** the parameter is directly typed as `LoginDto` or the respective DTO class.
2. **Given** the internal microservice network boundary, **When** payload arrives, **Then** the service relies on structural trust from the API gateway without duplicate runtime `ValidationPipe` overhead.

---

### User Story 4 - CI Guardrail for Proto-DTO Drift Detection (Priority: P2)

As a maintainer, I want CI to automatically regenerate `.proto` files from DTOs and verify zero diff against committed generated artifacts, failing the build if a developer changed a DTO without committing the regenerated protos or if someone edited a generated `.proto` by hand.

**Why this priority**: Prevents silent divergence between runtime message definitions and TypeScript application models in production.

**Independent Test**: Can be tested by modifying a DTO field without running codegen, running the CI check script, and verifying that the build fails with an explicit drift error.

**Acceptance Scenarios**:
1. **Given** a Pull Request where a DTO was modified and codegen was executed, **When** CI runs drift detection, **Then** the check passes.
2. **Given** a Pull Request where a DTO was modified but protos were not regenerated, **When** CI runs drift detection, **Then** the build fails and lists the out-of-sync files.

---

### Edge Cases

- **Complex Type Mappings**: How does the generator handle `Date` fields, enum unions, and nested array types? (Mapped to ISO strings/timestamps, proto enums, and `repeated` fields respectively).
- **Optional vs Required Fields**: How are optional fields distinguished in proto3? (Handled via proto3 `optional` keyword for scalar primitives).
- **Inheritance & Partial Types**: How are extended DTOs (e.g., `UpdateDto extends PartialType(CreateDto)`) parsed? (Reflect metadata / AST parser resolves flattened property schemas).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST maintain a single, canonical shared DTO module under `@shared/dtos` or `shared/src/dtos`, deleting all 14 redundant per-service `dtos/` directories.
- **FR-002**: System MUST provide an automated TypeScript DTO-to-Proto code generation script (`scripts/codegen-dto-to-proto.ts` or CLI tool) runnable via `npm run proto:generate`.
- **FR-003**: Generated `.proto` files MUST be emitted into a designated `generated/proto/` directory, completely isolated from any non-generated infrastructure configs.
- **FR-004**: gRPC controllers in all microservices MUST use direct DTO class parameter types (e.g., `data: LoginDto`) without `any`, `Record<string, unknown>`, or `Object.assign`.
- **FR-005**: API Gateway MUST enforce HTTP input validation via `ValidationPipe`, while microservice gRPC endpoints MUST treat the wire payload as a structural trust boundary without duplicate runtime validation pipes.
- **FR-006**: CI pipeline MUST execute a proto-drift verification step (`npm run proto:verify-drift`) that fails the build if generated `.proto` files diverge from committed files.
- **FR-007**: Codegen pipeline MUST support mapping standard and custom DTO decorators (`@IsString()`, `@IsNumber()`, `@IsOptional()`, `@IsArray()`, `@Type()`) to Protobuf field definitions and types.

### Key Entities

- **Canonical DTO**: TypeScript class enriched with `class-validator` and `class-transformer` decorators representing API and inter-service data contracts.
- **Generated Proto Schema**: Generated `.proto` schema containing package, service RPC definitions, and message structs derived directly from canonical DTO classes.
- **gRPC Controller Interface**: Controller entrypoint binding gRPC method decorators (`@GrpcMethod`) directly to canonical DTO types.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of microservice DTO definitions consolidated into one central shared package with zero per-service duplicates.
- **SC-002**: 100% of `.proto` message definitions matching DTOs are generated automatically by codegen with 0 hand-authored duplicates.
- **SC-003**: 0 instances of `data: any`, `Object.assign`, or double type assertions in all gRPC controller handlers.
- **SC-004**: Automated drift detection script in CI validates 100% schema alignment in under 5 seconds.

## Assumptions

- API Gateway serves as the single external entrypoint that performs full runtime validation of incoming HTTP requests before dispatching gRPC calls.
- All microservices run in a secure, internal Kubernetes cluster network where inter-service gRPC calls are trusted structurally.
- TypeScript compiler and AST / decorator inspection can extract full field type information from DTO classes at build time.
