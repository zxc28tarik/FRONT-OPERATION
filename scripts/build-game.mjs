import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const root = fileURLToPath(new URL('../', import.meta.url));
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'src/manifest.json'), 'utf8'));
const args = process.argv.slice(2);
if (args.length !== 1 || !['--check', '--write'].includes(args[0])) {
  console.error('Usage: node scripts/build-game.mjs --check|--write');
  process.exit(2);
}
if (manifest.version !== 1 || manifest.output !== 'index.html' ||
    !Array.isArray(manifest.parts) || !manifest.parts.length ||
    new Set(manifest.parts).size !== manifest.parts.length) {
  throw new Error('Invalid source manifest');
}
const output = path.join(root, manifest.output);
const assembled = Buffer.concat(manifest.parts.map(part => {
  if (typeof part !== 'string' || !/^src\/[a-zA-Z0-9/_\-.]+$/.test(part) ||
      part.split('/').some(segment => segment === '.' || segment === '..' || !segment)) {
    throw new Error('Invalid source path: ' + part);
  }
  return fs.readFileSync(path.join(root, part));
}));
const digest = createHash('sha256').update(assembled).digest('hex');
if (args[0] === '--check') {
  if (!fs.existsSync(output) || !fs.readFileSync(output).equals(assembled)) {
    console.error('FAIL: index.html differs from source. Run node scripts/build-game.mjs --write');
    process.exit(1);
  }
  console.log('PASS: generated HTML matches checked-in index.html; SHA256 ' + digest);
} else {
  fs.writeFileSync(output, assembled);
  console.log('Built index.html: ' + assembled.length + ' bytes; SHA256 ' + digest);
}
