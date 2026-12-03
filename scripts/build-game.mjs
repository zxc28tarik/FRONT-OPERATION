import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { readManifest, readPart } from './source-linker.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const manifest = readManifest(root);
const args = process.argv.slice(2);
if (args.length !== 1 || !['--check', '--write'].includes(args[0])) {
  console.error('Usage: node scripts/build-game.mjs --check|--write');
  process.exit(2);
}
const output = path.join(root, manifest.output);
const assembled = Buffer.concat(manifest.parts.map(part => readPart(root, manifest, part)));
const digest = createHash('sha256').update(assembled).digest('hex');
if (args[0] === '--check') {
  if (!fs.existsSync(output) || !fs.readFileSync(output).equals(assembled)) {
    console.error('FAIL: index.html differs from source. Run node scripts/build-game.mjs --write');
    process.exit(1);
  }
  console.log('PASS: generated HTML matches checked-in index.html; SHA256 ' + digest);
} else {
  // Publish only the complete output; a stopped build must not truncate the game.
  const temporaryDir=fs.mkdtempSync(path.join(path.dirname(output),'.fo-build-'));
  try {
    const temporaryFile=path.join(temporaryDir,path.basename(output));
    fs.writeFileSync(temporaryFile,assembled);
    fs.renameSync(temporaryFile,output);
  } finally {
    fs.rmSync(temporaryDir,{recursive:true,force:true});
  }
  console.log('Built index.html: ' + assembled.length + ' bytes; SHA256 ' + digest);
}
