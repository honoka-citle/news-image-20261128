// news-image-20261128 — the evening edition.
//
// A program that delivers one picture of Saturday 28 November 2026:
// a single-page newspaper front sheet. The lead is the US Navy
// disabling the Palau-flagged M/V Pacific Archer at the Iran
// blockade; below it sit Macy's 100th parade marching a day late,
// Taiwan's local elections, Zelenskyy on Putin, the new Russian
// submarine Perm, and New Zealand's hung parliament. The strip at
// the foot carries the day's later wires — the Afghan school blast,
// Spain's Sunday vote, the Houthi missile shot down over Riyadh,
// the Cloud One breach — and the cricket from Christchurch.
//
// The picture is drawn once, by hand, and shipped in this
// repository as entry.png. All this file does is hand those exact
// bytes to the grader, unchanged. Nothing here reads the clock,
// rolls dice, or touches the network, so every run writes the same
// file the last one did.
//
// Run it outside the grader like this:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The contest's own caps, written out so the checks below read
// plainly instead of hiding magic numbers in conditions.
const MAX_BYTES = 1_048_576;
const MAX_SIDE = 1024;

// The eight bytes every PNG starts with, and the twelve bytes every
// whole PNG ends with (an empty IEND chunk: length, type, CRC).
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const PNG_TAIL = Buffer.from([
  0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82,
]);

function fail(message: string): never {
  throw new Error(message);
}

// Read the bundled picture and prove it is the PNG the gate wants:
// right magic, right size on disk, right pixel dimensions from the
// IHDR chunk, and a clean IEND at the end. Anything short of that
// is a broken bundle, and the run should die here rather than hand
// the grader a file it would refuse.
function loadBundledPicture(): Buffer {
  const here = dirname(fileURLToPath(import.meta.url));
  const bytes = readFileSync(join(here, "entry.png"));

  if (bytes.length === 0 || bytes.length > MAX_BYTES) {
    fail(`bundled entry.png is ${bytes.length} bytes, outside the 1 MiB cap`);
  }
  if (!bytes.subarray(0, 8).equals(PNG_MAGIC)) {
    fail("bundled entry.png does not start with the PNG signature");
  }
  if (!bytes.subarray(bytes.length - 12).equals(PNG_TAIL)) {
    fail("bundled entry.png does not end with the PNG IEND chunk");
  }

  // The first chunk after the signature must be IHDR: four bytes of
  // length, then the letters I, H, D, R. A file with the right magic
  // but a different first chunk is not a picture the gate would
  // recognise, so check the letters as well as the numbers.
  const firstChunk = bytes.subarray(12, 16).toString("ascii");
  if (firstChunk !== "IHDR") {
    fail(`bundled entry.png starts with chunk ${firstChunk}, not IHDR`);
  }

  // Width and height live at bytes 16..24, big-endian, inside IHDR.
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width === 0 || height === 0 || width > MAX_SIDE || height > MAX_SIDE) {
    fail(`bundled entry.png is ${width}x${height}, over the 1024x1024 cap`);
  }
  return bytes;
}

function main(): void {
  const picture = loadBundledPicture();

  // The grader's output directory; a local run can point elsewhere.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const target = join(outDir, "entry.png");
  mkdirSync(outDir, { recursive: true });

  writeFileSync(target, picture);

  // Read back what was written and compare it, byte for byte, with
  // the bundle. A short or scrambled write must fail loudly here;
  // the grader runs this program twice and demands identical bytes.
  const written = readFileSync(target);
  if (written.length !== picture.length) {
    fail(`wrote ${written.length} bytes, bundled picture is ${picture.length}`);
  }
  if (!written.equals(picture)) {
    fail("written entry.png differs from the bundled picture");
  }
}

main();
