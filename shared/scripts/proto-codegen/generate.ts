import * as fs from 'fs';
import * as path from 'path';
import { SERVICE_CONFIGS } from './config';
import { DtoParser } from './dto-parser';
import { ProtoEmitter } from './proto-emitter';

const ROOT = path.resolve(__dirname, '../../..');
const OUTPUT_DIR = path.join(ROOT, 'shared', 'proto', 'generated');

async function main() {
  console.log('--- Starting Protobuf Code Generation from DTOs ---');

  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  const parser = new DtoParser();
  const emitter = new ProtoEmitter();

  let totalServices = 0;
  let totalMessages = 0;

  for (const config of SERVICE_CONFIGS) {
    console.log(`Processing service [${config.serviceName}] (${config.packageName})...`);

    // Parse DTOs
    const classes = parser.parseDtoDirectory(config.dtoDir);

    // Parse RPCs from controllers
    const rpcs = parser.parseControllers(config.controllerPaths);

    // Emit Proto
    const protoContent = emitter.emitProto(
      config.packageName,
      config.serviceName,
      classes,
      rpcs
    );

    const outputPath = path.join(OUTPUT_DIR, `${config.packageName}.proto`);
    fs.writeFileSync(outputPath, protoContent, 'utf8');

    console.log(` -> Generated: ${outputPath} (${classes.length} DTOs, ${rpcs.length} RPCs)`);
    totalServices++;
    totalMessages += classes.length;
  }

  console.log(`\nSuccessfully generated ${totalServices} .proto files (${totalMessages} messages) into ${OUTPUT_DIR}`);
}

main().catch((err) => {
  console.error('Code generation failed:', err);
  process.exit(1);
});
