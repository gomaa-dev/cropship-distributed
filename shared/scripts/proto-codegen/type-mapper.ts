export interface ProtoFieldDef {
  name: string;
  protoType: string;
  fieldNumber: number;
  isOptional: boolean;
  isRepeated: boolean;
}

export function toSnakeCase(str: string): string {
  return str
    .replace(/([a-z\d])([A-Z])/g, '$1_$2')
    .replace(/[-\s]+/g, '_')
    .toLowerCase();
}

export function toPascalCase(str: string): string {
  return str
    .replace(/(?:^\w|[A-Z]|\b\w)/g, (letter) => letter.toUpperCase())
    .replace(/[\s-_]+/g, '');
}

export function mapTsTypeToProto(
  tsType: string,
  decorators: string[] = []
): { protoType: string; isRepeated: boolean } {
  let cleanType = tsType.trim();
  let isRepeated = false;

  // Check array types
  if (cleanType.endsWith('[]') || cleanType.startsWith('Array<') || decorators.includes('IsArray')) {
    isRepeated = true;
    cleanType = cleanType.replace(/\[\]$/, '').replace(/^Array<([^>]+)>$/, '$1').trim();
  }

  // Remove undefined / null unions
  cleanType = cleanType
    .replace(/\|\s*undefined/g, '')
    .replace(/\|\s*null/g, '')
    .replace(/undefined\s*\|/g, '')
    .replace(/null\s*\|/g, '')
    .trim();

  // Basic primitive mappings
  if (cleanType === 'string' || cleanType === 'String') {
    return { protoType: 'string', isRepeated };
  }

  if (cleanType === 'number' || cleanType === 'Number') {
    if (decorators.includes('IsInt') || decorators.includes('IsInteger')) {
      return { protoType: 'int32', isRepeated };
    }
    return { protoType: 'double', isRepeated };
  }

  if (cleanType === 'boolean' || cleanType === 'Boolean') {
    return { protoType: 'bool', isRepeated };
  }

  if (cleanType === 'Date' || cleanType === 'date') {
    return { protoType: 'string', isRepeated };
  }

  if (cleanType.startsWith('Record<') || cleanType.startsWith('Map<') || cleanType === 'object') {
    return { protoType: 'map<string, string>', isRepeated: false };
  }

  // Literal string unions like 'CARD' | 'WALLET'
  if (cleanType.includes('|') && cleanType.includes("'")) {
    return { protoType: 'string', isRepeated };
  }

  // Default to mapped message name
  const messageName = toPascalCase(cleanType.replace(/Dto$/, ''));
  return { protoType: messageName || 'string', isRepeated };
}
