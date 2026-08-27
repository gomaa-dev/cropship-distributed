const fs = require('fs');
const path = require('path');
const ts = require('typescript');

const ROOT = path.resolve(__dirname, '../../..');
const OUTPUT_DIR = path.join(ROOT, 'shared', 'proto', 'generated');

const SERVICE_CONFIGS = [
  {
    packageName: 'auth',
    serviceName: 'AuthService',
    dtoDir: path.join(ROOT, 'shared', 'dtos', 'auth'),
    controllerPaths: [
      path.join(ROOT, 'auth-service', 'src', 'api', 'controllers', 'auth-grpc.controller.ts'),
      path.join(ROOT, 'auth-service', 'src', 'api', 'controllers', 'deep-linking-grpc.controller.ts'),
    ],
  },
  {
    packageName: 'user',
    serviceName: 'UserService',
    dtoDir: path.join(ROOT, 'shared', 'dtos', 'user'),
    controllerPaths: [
      path.join(ROOT, 'user-service', 'src', 'api', 'controllers', 'user-grpc.controller.ts'),
      path.join(ROOT, 'user-service', 'src', 'api', 'controllers', 'user-device-grpc.controller.ts'),
      path.join(ROOT, 'user-service', 'src', 'api', 'controllers', 'me-grpc.controller.ts'),
      path.join(ROOT, 'user-service', 'src', 'api', 'controllers', 'admin-user-management-grpc.controller.ts'),
    ],
  },
  {
    packageName: 'order',
    serviceName: 'OrderService',
    dtoDir: path.join(ROOT, 'shared', 'dtos', 'order'),
    controllerPaths: [
      path.join(ROOT, 'order-service', 'src', 'api', 'controllers', 'order-grpc.controller.ts'),
      path.join(ROOT, 'order-service', 'src', 'api', 'controllers', 'cart-grpc.controller.ts'),
      path.join(ROOT, 'order-service', 'src', 'api', 'controllers', 'delivery-option-grpc.controller.ts'),
      path.join(ROOT, 'order-service', 'src', 'api', 'controllers', 'refund-request-grpc.controller.ts'),
    ],
  },
  {
    packageName: 'product',
    serviceName: 'ProductService',
    dtoDir: path.join(ROOT, 'shared', 'dtos', 'product'),
    controllerPaths: [
      path.join(ROOT, 'catalog-product-service', 'src', 'api', 'controllers', 'product-grpc.controller.ts'),
      path.join(ROOT, 'catalog-product-service', 'src', 'api', 'controllers', 'category-grpc.controller.ts'),
      path.join(ROOT, 'catalog-product-service', 'src', 'api', 'controllers', 'admin-product-grpc.controller.ts'),
    ],
  },
  {
    packageName: 'customer',
    serviceName: 'CustomerService',
    dtoDir: path.join(ROOT, 'shared', 'dtos', 'customer'),
    controllerPaths: [
      path.join(ROOT, 'customer-service', 'src', 'api', 'controllers', 'customer-grpc.controller.ts'),
      path.join(ROOT, 'customer-service', 'src', 'api', 'controllers', 'customer-address-grpc.controller.ts'),
    ],
  },
  {
    packageName: 'logistics',
    serviceName: 'LogisticsService',
    dtoDir: path.join(ROOT, 'shared', 'dtos', 'logistics'),
    controllerPaths: [
      path.join(ROOT, 'logistics-service', 'src', 'api', 'controllers', 'delivery-grpc.controller.ts'),
      path.join(ROOT, 'logistics-service', 'src', 'api', 'controllers', 'driver-grpc.controller.ts'),
      path.join(ROOT, 'logistics-service', 'src', 'api', 'controllers', 'location-grpc.controller.ts'),
      path.join(ROOT, 'logistics-service', 'src', 'api', 'controllers', 'logistics-grpc.controller.ts'),
    ],
  },
  {
    packageName: 'notification',
    serviceName: 'NotificationService',
    dtoDir: path.join(ROOT, 'shared', 'dtos', 'notification'),
    controllerPaths: [
      path.join(ROOT, 'notification-service', 'src', 'api', 'controllers', 'notification-grpc.controller.ts'),
      path.join(ROOT, 'notification-service', 'src', 'api', 'controllers', 'notification-dispatch-grpc.controller.ts'),
      path.join(ROOT, 'notification-service', 'src', 'api', 'controllers', 'notification-settings-grpc.controller.ts'),
      path.join(ROOT, 'notification-service', 'src', 'api', 'controllers', 'notification-template-grpc.controller.ts'),
      path.join(ROOT, 'notification-service', 'src', 'api', 'controllers', 'whatsapp-webhook-grpc.controller.ts'),
    ],
  },
  {
    packageName: 'payment',
    serviceName: 'PaymentService',
    dtoDir: path.join(ROOT, 'shared', 'dtos', 'payment'),
    controllerPaths: [
      path.join(ROOT, 'payment-service', 'src', 'api', 'controllers', 'payment-grpc.controller.ts'),
    ],
  },
  {
    packageName: 'promotion',
    serviceName: 'PromotionService',
    dtoDir: path.join(ROOT, 'shared', 'dtos', 'promotion'),
    controllerPaths: [
      path.join(ROOT, 'promotion-service', 'src', 'api', 'controllers', 'promotion-grpc.controller.ts'),
      path.join(ROOT, 'promotion-service', 'src', 'api', 'controllers', 'ad-carousel-grpc.controller.ts'),
      path.join(ROOT, 'promotion-service', 'src', 'api', 'controllers', 'campaign-grpc.controller.ts'),
      path.join(ROOT, 'promotion-service', 'src', 'api', 'controllers', 'checkout-promo-grpc.controller.ts'),
      path.join(ROOT, 'promotion-service', 'src', 'api', 'controllers', 'promo-code-grpc.controller.ts'),
    ],
  },
  {
    packageName: 'search',
    serviceName: 'SearchService',
    dtoDir: path.join(ROOT, 'shared', 'dtos', 'search'),
    controllerPaths: [
      path.join(ROOT, 'search-service', 'src', 'api', 'controllers', 'search-grpc.controller.ts'),
      path.join(ROOT, 'search-service', 'src', 'api', 'controllers', 'admin-search-grpc.controller.ts'),
      path.join(ROOT, 'search-service', 'src', 'api', 'controllers', 'search-history-grpc.controller.ts'),
      path.join(ROOT, 'search-service', 'src', 'api', 'controllers', 'stock-alert-grpc.controller.ts'),
    ],
  },
  {
    packageName: 'supplier',
    serviceName: 'SupplierService',
    dtoDir: path.join(ROOT, 'shared', 'dtos', 'supplier'),
    controllerPaths: [
      path.join(ROOT, 'supplier-service', 'src', 'api', 'controllers', 'supplier-grpc.controller.ts'),
    ],
  },
  {
    packageName: 'admin',
    serviceName: 'AdminService',
    dtoDir: path.join(ROOT, 'shared', 'dtos', 'admin'),
    controllerPaths: [
      path.join(ROOT, 'admin-service', 'src', 'api', 'controllers', 'admin-grpc.controller.ts'),
      path.join(ROOT, 'admin-service', 'src', 'api', 'controllers', 'action-management-grpc.controller.ts'),
      path.join(ROOT, 'admin-service', 'src', 'api', 'controllers', 'admin-admin-management-grpc.controller.ts'),
      path.join(ROOT, 'admin-service', 'src', 'api', 'controllers', 'admin-customer-grpc.controller.ts'),
      path.join(ROOT, 'admin-service', 'src', 'api', 'controllers', 'admin-delivery-grpc.controller.ts'),
      path.join(ROOT, 'admin-service', 'src', 'api', 'controllers', 'admin-order-grpc.controller.ts'),
      path.join(ROOT, 'admin-service', 'src', 'api', 'controllers', 'admin-promo-grpc.controller.ts'),
      path.join(ROOT, 'admin-service', 'src', 'api', 'controllers', 'admin-refund-grpc.controller.ts'),
      path.join(ROOT, 'admin-service', 'src', 'api', 'controllers', 'admin-supplier-grpc.controller.ts'),
      path.join(ROOT, 'admin-service', 'src', 'api', 'controllers', 'audit-management-grpc.controller.ts'),
      path.join(ROOT, 'admin-service', 'src', 'api', 'controllers', 'case-grpc.controller.ts'),
      path.join(ROOT, 'admin-service', 'src', 'api', 'controllers', 'department-grpc.controller.ts'),
    ],
  },
  {
    packageName: 'audit',
    serviceName: 'AuditService',
    dtoDir: path.join(ROOT, 'shared', 'dtos', 'audit'),
    controllerPaths: [],
  },
];

function toSnakeCase(str) {
  return str
    .replace(/([a-z\d])([A-Z])/g, '$1_$2')
    .replace(/[-\s]+/g, '_')
    .toLowerCase();
}

function toPascalCase(str) {
  return str
    .replace(/(?:^\w|[A-Z]|\b\w)/g, (letter) => letter.toUpperCase())
    .replace(/[\s-_]+/g, '');
}

function mapTsTypeToProto(tsType, decorators = []) {
  let cleanType = tsType.trim();
  let isRepeated = false;

  if (cleanType.endsWith('[]') || cleanType.startsWith('Array<') || decorators.includes('IsArray')) {
    isRepeated = true;
    cleanType = cleanType.replace(/\[\]$/, '').replace(/^Array<([^>]+)>$/, '$1').trim();
  }

  cleanType = cleanType
    .replace(/\|\s*undefined/g, '')
    .replace(/\|\s*null/g, '')
    .replace(/undefined\s*\|/g, '')
    .replace(/null\s*\|/g, '')
    .trim();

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

  if (cleanType.includes('|') && cleanType.includes("'")) {
    return { protoType: 'string', isRepeated };
  }

  const messageName = toPascalCase(cleanType.replace(/Dto$/, ''));
  return { protoType: messageName || 'string', isRepeated };
}

function parseDtoDirectory(dirPath) {
  const classes = [];
  if (!fs.existsSync(dirPath)) return classes;

  function getFiles(dir) {
    let files = [];
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const e of entries) {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) {
        files = files.concat(getFiles(full));
      } else if (e.isFile() && e.name.endsWith('.ts') && e.name !== 'index.ts') {
        files.push(full);
      }
    }
    return files;
  }

  for (const file of getFiles(dirPath)) {
    const code = fs.readFileSync(file, 'utf8');
    const sourceFile = ts.createSourceFile(file, code, ts.ScriptTarget.Latest, true);

    const visit = (node) => {
      if (ts.isClassDeclaration(node) && node.name) {
        const className = node.name.text;
        const properties = [];

        node.members.forEach((member) => {
          if (ts.isPropertyDeclaration(member) && member.name && ts.isIdentifier(member.name)) {
            const propName = member.name.text;
            const isOptional = !!member.questionToken;
            const tsType = member.type ? member.type.getText(sourceFile) : 'string';

            const decorators = [];
            if (ts.canHaveDecorators(member)) {
              const memberDecorators = ts.getDecorators(member);
              if (memberDecorators) {
                for (const d of memberDecorators) {
                  if (ts.isCallExpression(d.expression)) {
                    decorators.push(d.expression.expression.getText(sourceFile));
                  } else {
                    decorators.push(d.expression.getText(sourceFile));
                  }
                }
              }
            }

            const hasOptionalDecorator = decorators.includes('IsOptional');
            properties.push({
              name: propName,
              tsType,
              isOptional: isOptional || hasOptionalDecorator,
              decorators,
            });
          }
        });

        if (properties.length > 0) {
          classes.push({ className, properties });
        }
      }
      ts.forEachChild(node, visit);
    };

    visit(sourceFile);
  }

  return classes;
}

function parseControllers(controllerPaths) {
  const rpcs = [];
  for (const controllerPath of controllerPaths) {
    if (!fs.existsSync(controllerPath)) continue;

    const code = fs.readFileSync(controllerPath, 'utf8');
    const sourceFile = ts.createSourceFile(controllerPath, code, ts.ScriptTarget.Latest, true);

    const visit = (node) => {
      if (ts.isMethodDeclaration(node) && node.name) {
        let serviceName = '';
        let rpcName = '';

        if (ts.canHaveDecorators(node)) {
          const decorators = ts.getDecorators(node);
          if (decorators) {
            for (const d of decorators) {
              if (ts.isCallExpression(d.expression)) {
                const decName = d.expression.expression.getText(sourceFile);
                if (decName === 'GrpcMethod') {
                  const args = d.expression.arguments;
                  if (args.length === 2) {
                    serviceName = args[0].getText(sourceFile).replace(/['"]/g, '');
                    rpcName = args[1].getText(sourceFile).replace(/['"]/g, '');
                  } else if (args.length === 1) {
                    rpcName = args[0].getText(sourceFile).replace(/['"]/g, '');
                  }
                }
              }
            }
          }
        }

        if (rpcName) {
          let requestType = 'Empty';
          let responseType = 'Empty';

          if (node.parameters.length > 0) {
            const firstParam = node.parameters[0];
            if (firstParam.type) {
              requestType = firstParam.type.getText(sourceFile).trim();
            }
          }

          if (node.type) {
            const returnTypeText = node.type.getText(sourceFile).trim();
            const promiseMatch = returnTypeText.match(/Promise<([^>]+)>/);
            if (promiseMatch) {
              responseType = promiseMatch[1].trim();
            } else {
              responseType = returnTypeText;
            }
          }

          if (requestType === 'void' || requestType === 'any' || requestType === '{}') {
            requestType = 'Empty';
          }
          if (responseType === 'void' || responseType === 'any' || responseType === '{}') {
            responseType = 'Empty';
          }

          rpcs.push({ serviceName, rpcName, requestType, responseType });
        }
      }
      ts.forEachChild(node, visit);
    };

    visit(sourceFile);
  }
  return rpcs;
}

function formatMessageType(rawType) {
  if (!rawType || rawType === 'void' || rawType === 'any' || rawType === '{}' || rawType === 'Empty') {
    return 'Empty';
  }
  if (rawType.includes('{') || rawType.includes(';')) {
    return 'GenericResponse';
  }
  let clean = rawType.replace(/&(?:amp;)?/g, 'And');
  clean = clean.replace(/^(?:Observable|Promise)<(.*)>$/, '$1').trim();
  clean = clean.replace(/^(?:Record|Map)<.*>$/, 'GenericMap');
  clean = clean.replace(/\[\]$/, 'List');
  clean = clean.replace(/[^a-zA-Z0-9_]/g, '');
  return toPascalCase(clean);
}

function emitProto(packageName, serviceName, classes, rpcs) {
  const lines = [];
  lines.push('// AUTO-GENERATED — DO NOT EDIT');
  lines.push(`// Generated from shared/dtos/${packageName} and controller definitions`);
  lines.push('// Generated by: npm run proto:generate');
  lines.push('');
  lines.push('syntax = "proto3";');
  lines.push('');
  lines.push(`package ${packageName};`);
  lines.push('');
  lines.push('message Empty {}');
  lines.push('');

  if (rpcs.length > 0) {
    lines.push(`service ${serviceName} {`);
    for (const rpc of rpcs) {
      const req = formatMessageType(rpc.requestType);
      const res = formatMessageType(rpc.responseType);
      lines.push(`  rpc ${rpc.rpcName} (${req}) returns (${res});`);
    }
    lines.push('}');
    lines.push('');
  }

  const emittedMessages = new Set(['Empty']);

  for (const cls of classes) {
    const msgName = formatMessageType(cls.className);
    if (emittedMessages.has(msgName)) continue;
    emittedMessages.add(msgName);

    lines.push(`message ${msgName} {`);
    let fieldIndex = 1;

    for (const prop of cls.properties) {
      const { protoType, isRepeated } = mapTsTypeToProto(prop.tsType, prop.decorators);
      const fieldName = toSnakeCase(prop.name);

      let fieldLine = '  ';
      if (isRepeated) {
        fieldLine += `repeated ${protoType} ${fieldName} = ${fieldIndex};`;
      } else if (prop.isOptional && protoType !== 'map<string, string>') {
        fieldLine += `optional ${protoType} ${fieldName} = ${fieldIndex};`;
      } else {
        fieldLine += `${protoType} ${fieldName} = ${fieldIndex};`;
      }

      lines.push(fieldLine);
      fieldIndex++;
    }

    lines.push('}');
    lines.push('');
  }

  for (const rpc of rpcs) {
    for (const type of [rpc.requestType, rpc.responseType]) {
      const formatted = formatMessageType(type);
      if (!emittedMessages.has(formatted) && formatted !== 'Empty') {
        emittedMessages.add(formatted);
        lines.push(`message ${formatted} {`);
        lines.push('  string data = 1;');
        lines.push('}');
        lines.push('');
      }
    }
  }

  return lines.join('\n');
}

function main() {
  console.log('--- Starting Protobuf Code Generation from DTOs ---');
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  let totalServices = 0;
  let totalMessages = 0;

  for (const config of SERVICE_CONFIGS) {
    const classes = parseDtoDirectory(config.dtoDir);
    const rpcs = parseControllers(config.controllerPaths);

    const protoContent = emitProto(config.packageName, config.serviceName, classes, rpcs);
    const outputPath = path.join(OUTPUT_DIR, `${config.packageName}.proto`);
    fs.writeFileSync(outputPath, protoContent, 'utf8');

    console.log(` -> Generated: ${outputPath} (${classes.length} DTOs, ${rpcs.length} RPCs)`);
    totalServices++;
    totalMessages += classes.length;
  }

  console.log(`\nSuccessfully generated ${totalServices} .proto files (${totalMessages} messages) into ${OUTPUT_DIR}`);
}

main();
