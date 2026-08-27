# Quickstart: DTO-to-Proto Codegen Pipeline Validation

**Date**: 2026-08-27  
**Feature**: [spec.md](spec.md)

## Prerequisites

- Node.js 18+ and npm installed
- Repository cloned and `npm install` completed
- `ts-morph` added as dev dependency: `npm install --save-dev ts-morph`

## Validation Scenario 1: Run the Codegen Pipeline

### Steps

1. Generate proto files from DTOs:
   ```bash
   npm run proto:generate
   ```

2. Verify generated output exists:
   ```bash
   ls shared/proto/generated/
   ```

### Expected Outcome
- 12-13 `.proto` files generated (one per service domain + optional `common.proto`)
- Each file starts with `// AUTO-GENERATED — DO NOT EDIT` header
- Each file contains a `service` block with RPC definitions matching the gRPC controllers
- Each file contains `message` blocks with fields matching DTO class properties

---

## Validation Scenario 2: Verify Type Fidelity

### Steps

1. Pick a known DTO (e.g., `LoginDto` in `auth-service/src/api/dtos/login.dto.ts`)
2. Open the generated `shared/proto/generated/auth.proto`
3. Compare the `LoginRequest` message fields against the DTO class properties

### Expected Outcome

| DTO Property | DTO Type | Proto Field | Proto Type |
|---|---|---|---|
| `phoneNumber` | `string` | `phone_number` | `string` |
| `password` | `string` | `password` | `string` |
| `ipAddress?` | `string` | `ip_address` | `optional string` |
| `browserInfo?` | `string` | `browser_info` | `optional string` |
| `tokenFamily?` | `string` | `token_family` | `optional string` |

---

## Validation Scenario 3: Drift Detection CI Check

### Steps

1. Run codegen to get a clean baseline:
   ```bash
   npm run proto:generate
   ```
2. Manually edit a generated proto file (simulate hand-edit):
   ```bash
   echo "// manual edit" >> shared/proto/generated/auth.proto
   ```
3. Run drift check:
   ```bash
   npm run proto:check
   ```

### Expected Outcome
- The drift check **fails** with a non-zero exit code
- `git diff` output shows the manual edit as a diff

---

## Validation Scenario 4: DTO Change Triggers Proto Regeneration

### Steps

1. Start with a clean state (`npm run proto:generate`, commit)
2. Add a new field to `LoginDto`:
   ```typescript
   @IsOptional()
   @IsString()
   deviceId?: string;
   ```
3. Regenerate: `npm run proto:generate`
4. Verify the proto includes the new field:
   ```bash
   grep "device_id" shared/proto/generated/auth.proto
   ```

### Expected Outcome
- New `optional string device_id = N;` field appears in `LoginRequest` message
- Running `npm run proto:check` after committing both files passes

---

## Validation Scenario 5: Service Loads Generated Proto

### Steps

1. Update auth-service module to use centralized proto path
2. Start the auth-service:
   ```bash
   npm run start:auth
   ```
3. Verify gRPC server starts without proto loading errors

### Expected Outcome
- Service boots successfully with log: `Auth microservice is listening on ...`
- No `PROTO_LOAD_ERROR` or field mismatch warnings

---

## Validation Scenario 6: Gateway-to-Service Round Trip

### Steps

1. Start both gateway and auth-service
2. Make a login HTTP request to the gateway:
   ```bash
   curl -X POST http://localhost:3000/api/auth/login \
     -H "Content-Type: application/json" \
     -d '{"phoneNumber": "+201012345678", "password": "test123"}'
   ```
3. Verify the request reaches the auth-service gRPC controller with the correct DTO type

### Expected Outcome
- Gateway serializes the request using the generated proto message definition
- Auth-service controller receives data typed as `LoginDto`
- Response flows back through the generated response message
