// main.ts — bounty deliverable writer
// Reads the output directory from the environment (with a fallback),
// makes sure it exists, then drops a single line of text into entry.txt.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Where should the deliverable land? Prefer the injected variable,
// otherwise use the standard mount point.
const targetDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The one and only line this program is responsible for producing.
// Kept verbatim: this is the deliverable content itself.
const entryContent =
  'I asked my Wi-Fi why it keeps dropping me. It said the feeling was mutual. I pay its rent and it still will not commit.';

// Ensures the destination folder exists, then writes the entry file.
function writeDeliverable(dirPath: string, content: string): void {
  mkdirSync(dirPath, { recursive: true });
  const destinationFile = join(dirPath, 'entry.txt');
  writeFileSync(destinationFile, content, 'utf8');
  console.log(`Wrote "${destinationFile}" (${Buffer.byteLength(content, 'utf8')} bytes)`);
}

writeDeliverable(targetDirectory, entryContent);
