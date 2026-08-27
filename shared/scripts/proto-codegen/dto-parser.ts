import * as fs from 'fs';
import * as path from 'path';
import * as ts from 'typescript';
import { mapTsTypeToProto, toSnakeCase, toPascalCase, ProtoFieldDef } from './type-mapper';

export interface ParsedDtoProperty {
  name: string;
  tsType: string;
  isOptional: boolean;
  decorators: string[];
}

export interface ParsedDtoClass {
  className: string;
  properties: ParsedDtoProperty[];
}

export interface ParsedRpcMethod {
  serviceName: string;
  rpcName: string;
  requestType: string;
  responseType: string;
}

export class DtoParser {
  /**
   * Parses all DTO files in a directory recursively
   */
  public parseDtoDirectory(dirPath: string): ParsedDtoClass[] {
    const classes: ParsedDtoClass[] = [];
    if (!fs.existsSync(dirPath)) return classes;

    const files = this.getTsFiles(dirPath);
    for (const file of files) {
      const fileClasses = this.parseDtoFile(file);
      classes.push(...fileClasses);
    }
    return classes;
  }

  /**
   * Parses a single TypeScript DTO file
   */
  public parseDtoFile(filePath: string): ParsedDtoClass[] {
    const code = fs.readFileSync(filePath, 'utf8');
    const sourceFile = ts.createSourceFile(
      filePath,
      code,
      ts.ScriptTarget.Latest,
      true
    );

    const classes: ParsedDtoClass[] = [];

    const visit = (node: ts.Node) => {
      if (ts.isClassDeclaration(node) && node.name) {
        const className = node.name.text;
        const properties: ParsedDtoProperty[] = [];

        node.members.forEach((member) => {
          if (ts.isPropertyDeclaration(member) && member.name && ts.isIdentifier(member.name)) {
            const propName = member.name.text;
            const isOptional = !!member.questionToken;
            const tsType = member.type ? member.type.getText(sourceFile) : 'string';
            
            // Extract decorator names
            const decorators: string[] = [];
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
    return classes;
  }

  /**
   * Parses controller files to extract @GrpcMethod annotations
   */
  public parseControllers(controllerPaths: string[]): ParsedRpcMethod[] {
    const rpcs: ParsedRpcMethod[] = [];

    for (const controllerPath of controllerPaths) {
      if (!fs.existsSync(controllerPath)) continue;

      const code = fs.readFileSync(controllerPath, 'utf8');
      const sourceFile = ts.createSourceFile(
        controllerPath,
        code,
        ts.ScriptTarget.Latest,
        true
      );

      const visit = (node: ts.Node) => {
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

            // Extract request parameter type
            if (node.parameters.length > 0) {
              const firstParam = node.parameters[0];
              if (firstParam.type) {
                requestType = firstParam.type.getText(sourceFile).trim();
              }
            }

            // Extract return type from Promise<T>
            if (node.type) {
              const returnTypeText = node.type.getText(sourceFile).trim();
              const promiseMatch = returnTypeText.match(/Promise<([^>]+)>/);
              if (promiseMatch) {
                responseType = promiseMatch[1].trim();
              } else {
                responseType = returnTypeText;
              }
            }

            // Clean request/response names for proto messages
            if (requestType === 'void' || requestType === 'any' || requestType === '{}') {
              requestType = 'Empty';
            }
            if (responseType === 'void' || responseType === 'any' || responseType === '{}') {
              responseType = 'Empty';
            }

            rpcs.push({
              serviceName,
              rpcName,
              requestType,
              responseType,
            });
          }
        }
        ts.forEachChild(node, visit);
      };

      visit(sourceFile);
    }

    return rpcs;
  }

  private getTsFiles(dir: string): string[] {
    let results: string[] = [];
    const list = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of list) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        results = results.concat(this.getTsFiles(fullPath));
      } else if (entry.isFile() && entry.name.endsWith('.ts') && entry.name !== 'index.ts') {
        results.push(fullPath);
      }
    }
    return results;
  }
}
