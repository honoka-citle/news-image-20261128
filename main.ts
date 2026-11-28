// Entry for make.fun "Sum up 28 November's world news in one image".
// Evening edition, built after the contest went live and the full day's
// reporting had landed: Asia/Oceania releases, the European day, and the
// US evening, all re-verified against the morning edition's claims.
//
// The picture itself is the whole entry: a one-page newspaper front
// sheet for Saturday 28 November 2026, drawn headline by headline so
// that a reader who sees nothing else can still tell what happened
// in the world that day.
//
//   - Lead: the US Navy disables the Palau-flagged M/V Pacific Archer
//     as it tries to run the naval blockade on Iranian ports; Tehran
//     vows to break the embargo and keep the Strait of Hormuz shut.
//   - Macy's 100th parade marches a day late: two days after the
//     nor'easter forced the first postponement in its 100-year history,
//     it steps off in sunshine with 100 balloons; the storm cut power
//     to 900,000 at its peak.
//   - Taiwan votes: the opposition KMT wins 11 of 22 mayoral races to
//     the ruling DPP's 10, but the DPP flips Taichung and gains ground;
//     voters back bringing back nuclear power, 62% to 38%.
//   - Zelenskyy calls Putin "an aggressor, and a killer" over Trump's
//     "my friend" remark; Moscow unveils its newest nuclear submarine;
//     New Zealand's final count leaves Luxon's coalition one seat
//     short, the Opportunity Party holding the balance of power.
//   - Also today: an Afghan school blast kills 7 and hurts 97; Spain
//     votes on Sunday; a Houthi missile aimed at Riyadh is shot down;
//     hackers breach the US Air Force's flagship Cloud One platform,
//     Reuters reports. In sport, India reach 116/6, trailing New
//     Zealand by 240 at stumps on Day 2 in Christchurch, and Rohit
//     Sharma returns as Mumbai Indians captain for IPL 2027.
//
// The image lives beside this file as entry.png (1024 x 1024, under
// 1 MiB). This program's only job is to deliver those exact bytes,
// unchanged, to the grader's output file, so the run is fully
// deterministic: no clock, no randomness, no network, nothing read
// except the bundled picture.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

// The picture bundled with this repository, resolved relative to this
// file so the program works no matter which directory it is launched
// from.
const sourceImage = new URL("./entry.png", import.meta.url);

// The grader writes to /output; a local run may point elsewhere instead.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputImage = join(outputDir, "entry.png");

// Make sure the destination exists, then copy the bytes across
// verbatim. copyFileSync preserves the file exactly, so two runs
// always produce byte-identical output, as the contest rules require.
mkdirSync(outputDir, { recursive: true });
copyFileSync(sourceImage, outputImage);

// Sanity check the copy that was just written: it must be a non-empty
// file no larger than the contest's 1 MiB cap, and its first bytes
// must be the PNG signature, since the gate tells PNG and JPEG apart
// by their first bytes. Failing loudly here is better than handing
// the grader a truncated or empty picture.
const written = statSync(outputImage);
if (written.size === 0 || written.size > 1_048_576) {
  throw new Error(`entry.png has an invalid size: ${written.size} bytes`);
}
const signature = readFileSync(outputImage).subarray(0, 8);
const pngSignature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!signature.equals(pngSignature)) {
  throw new Error("entry.png does not start with the PNG signature");
}

// Also confirm the dimensions from the PNG header: the contest caps
// the image at 1024 by 1024 pixels, and this entry is drawn at exactly
// that size. The width and height sit at bytes 16..24 of the file.
const header = readFileSync(outputImage).subarray(0, 24);
const width = header.readUInt32BE(16);
const height = header.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png is too large: ${width}x${height}`);
}

// The copy must also be exactly as long as the source: a short write
// would still pass the buffer comparison only if both were short, so
// check the sizes match as an independent guard against truncation.
if (written.size !== statSync(sourceImage).size) {
  throw new Error(
    `entry.png size mismatch: wrote ${written.size} bytes, source is ${statSync(sourceImage).size} bytes`,
  );
}

// Finally, prove the copy is byte-identical to the bundled picture:
// the grader runs the program twice and both runs must write the same
// bytes, so any difference here would be a defect, not a rounding
// error. Comparing the two buffers catches a partial or corrupted
// copy before the grader ever sees it.
const sourceBytes = readFileSync(sourceImage);
const writtenBytes = readFileSync(outputImage);
if (!sourceBytes.equals(writtenBytes)) {
  throw new Error("entry.png copy differs from the bundled image");
}

// One last wholeness check, matching the gate's own rule: a complete
// PNG ends with the empty IEND chunk, twelve bytes in all (length,
// type and CRC), and never trails off mid-stream. A bundled picture
// that was truncated when it was saved would pass every check above
// except this one, so it is worth the twelve bytes it costs to look.
const tail = writtenBytes.subarray(writtenBytes.length - 12);
const iendTail = Buffer.from([
  0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82,
]);
if (!tail.equals(iendTail)) {
  throw new Error("entry.png does not end with the PNG IEND chunk");
}
