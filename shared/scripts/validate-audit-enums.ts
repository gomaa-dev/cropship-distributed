import * as fs from 'fs';
import * as path from 'path';

import { toAuditEventType } from '../config/audit-event-classification.config';
import { DOMAIN_EVENT_QUEUES, SYSTEM_QUEUES } from '../config/event-routing.config';

/**
 * Validation script to ensure all events routed to audit queues
 * have corresponding entries in the Prisma enums.
 *
 * This script checks DOMAIN_EVENT_QUEUES in event-routing.config.ts
 * and compares them against CriticalAuditEventType and SecurityAuditEventType
 * enums in prisma/schema.prisma.
 */

const PRISMA_SCHEMA_PATH = path.join(process.cwd(), 'prisma/schema.prisma');

function getEnumValues(schemaPath: string, enumName: string): Set<string> {
  if (!fs.existsSync(schemaPath)) {
    console.error(`Error: Prisma schema not found at ${schemaPath}`);
    process.exit(1);
  }

  const content = fs.readFileSync(schemaPath, 'utf-8');
  const enumRegex = new RegExp(`enum ${enumName} \\{([\\s\\S]*?)\\}`, 'm');
  const match = content.match(enumRegex);

  if (!match) {
    console.error(`Error: Could not find enum ${enumName} in ${schemaPath}`);
    process.exit(1);
  }

  return new Set(
    match[1]
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith('//')),
  );
}

const criticalEnums = getEnumValues(PRISMA_SCHEMA_PATH, 'CriticalAuditEventType');
const securityEnums = getEnumValues(PRISMA_SCHEMA_PATH, 'SecurityAuditEventType');

const errors: string[] = [];

for (const [eventName, queues] of Object.entries(DOMAIN_EVENT_QUEUES)) {
  const queueList = Array.isArray(queues) ? (queues as string[]) : [queues as string];
  const enumValue = toAuditEventType(eventName);

  if (queueList.includes(SYSTEM_QUEUES.AUDIT_CRITICAL)) {
    if (!criticalEnums.has(enumValue)) {
      errors.push(`Missing CriticalAuditEventType: ${enumValue} (from event: ${eventName})`);
    }
  }

  if (queueList.includes(SYSTEM_QUEUES.AUDIT_SECURITY)) {
    if (!securityEnums.has(enumValue)) {
      errors.push(`Missing SecurityAuditEventType: ${enumValue} (from event: ${eventName})`);
    }
  }
}

if (errors.length > 0) {
  console.error('\x1b[31m%s\x1b[0m', 'Validation Failed: Missing Audit Enums');
  errors.forEach((err) => console.error(`  - ${err}`));
  console.error('\nFix: Add these values to prisma/schema.prisma and run "npx prisma generate"');
  process.exit(1);
}

console.log('\x1b[32m%s\x1b[0m', 'Audit Enum Validation Passed');
