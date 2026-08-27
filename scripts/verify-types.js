const ts = require('typescript');
const path = require('path');

const configPath = ts.findConfigFile('./', ts.sys.fileExists, 'tsconfig.json');
const configFile = ts.readConfigFile(configPath, ts.sys.readFile);
const parsedCommandLine = ts.parseJsonConfigFileContent(
  configFile.config,
  ts.sys,
  './'
);

const program = ts.createProgram(parsedCommandLine.fileNames, parsedCommandLine.options);
const allDiagnostics = ts.getPreEmitDiagnostics(program);

const relevantDiagnostics = allDiagnostics.filter(d => {
  if (!d.file) return false;
  return d.file.fileName.includes('shared/dtos') || d.file.fileName.includes('grpc.controller.ts');
});

console.log('DTO / gRPC Controller Diagnostics count:', relevantDiagnostics.length);
relevantDiagnostics.slice(0, 15).forEach(diagnostic => {
  if (diagnostic.file) {
    const { line, character } = ts.getLineAndCharacterOfPosition(diagnostic.file, diagnostic.start);
    const message = ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n');
    console.log(`${diagnostic.file.fileName} (${line + 1},${character + 1}): ${message}`);
  }
});
