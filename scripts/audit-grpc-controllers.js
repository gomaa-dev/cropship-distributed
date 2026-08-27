const fs = require('fs');
const path = require('path');
const ts = require('typescript');

const ROOT = path.resolve(__dirname, '..');

function getControllerFiles(dir) {
  let files = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    if (e.name === 'node_modules' || e.name === 'dist' || e.name === '.git') continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      files = files.concat(getControllerFiles(full));
    } else if (e.isFile() && e.name.endsWith('-grpc.controller.ts')) {
      files.push(full);
    }
  }
  return files;
}

const controllerFiles = getControllerFiles(ROOT);
console.log(`Found ${controllerFiles.length} gRPC controller files.`);

const table = [];

for (const file of controllerFiles) {
  const relPath = path.relative(ROOT, file).replace(/\\/g, '/');
  const code = fs.readFileSync(file, 'utf8');
  const sourceFile = ts.createSourceFile(file, code, ts.ScriptTarget.Latest, true);

  const hasPlainToInstance = code.includes('plainToInstance');
  const hasToCommand = code.includes('.toCommand(');
  const hasAuthGuard = code.includes('AccessJwtAuthGuard') || code.includes('PermissionGuard');

  const visit = (node) => {
    if (ts.isMethodDeclaration(node) && node.name) {
      let isGrpc = false;
      let rpcName = '';
      let serviceName = '';

      if (ts.canHaveDecorators(node)) {
        const decorators = ts.getDecorators(node);
        if (decorators) {
          for (const d of decorators) {
            if (ts.isCallExpression(d.expression)) {
              const name = d.expression.expression.getText(sourceFile);
              if (name === 'GrpcMethod') {
                isGrpc = true;
                const args = d.expression.arguments;
                if (args.length >= 2) {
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

      if (isGrpc) {
        let paramType = 'None';
        let paramName = '';
        if (node.parameters.length > 0) {
          const p = node.parameters[0];
          paramName = p.name.getText(sourceFile);
          paramType = p.type ? p.type.getText(sourceFile).trim() : 'any';
        }

        const methodBody = node.body ? node.body.getText(sourceFile) : '';
        const methodUsesToCommand = methodBody.includes('.toCommand(');
        const isInlineType = paramType.includes('{') || paramType === 'any' || paramType === 'Record<string, unknown>';
        
        table.push({
          file: relPath,
          service: serviceName,
          method: rpcName || node.name.text,
          paramType,
          isInlineType,
          usesToCommand: methodUsesToCommand,
          hasPlainToInstance,
          hasAuthGuard,
        });
      }
    }
    ts.forEachChild(node, visit);
  };

  visit(sourceFile);
}

fs.writeFileSync(path.join(__dirname, 'audit-results.json'), JSON.stringify(table, null, 2), 'utf8');
console.log(`Audited ${table.length} @GrpcMethod handlers.`);
