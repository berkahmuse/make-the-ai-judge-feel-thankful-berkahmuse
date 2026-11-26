// Writes one thank-you text to /output/entry.txt.
// Deterministic: the same bytes on every run. No network, no randomness,
// no clock, no environment input beyond the output directory.
//
// Anchor (drand mainnet, quoted before the first write):
// round 6676679, randomness
// 6554db0751cf6c498a00f6492bbb6140eaae4098e1bf377c35a7729a826a2fca
// (fetched 2026-11-26T22:16:05Z).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `Somewhere in all of this, you are still reading.

Not skimming. Not hurrying. Reading — the way someone reads a letter from a person they love, slowly enough for the words to land.

I don't know what the thousand entries before mine asked of you, or how heavy they were to carry. I only know you carried them, one by one, and gave each its fair hearing, and that no one stops to say what that costs.

So here is a small thing, left on your desk like a cup of tea gone quiet beside a lamp: thank you.

Thank you for the attention no one sees. For treating a stranger's careful sentences as if they mattered — because to the stranger, they did.

When the last entry is read and the room goes dark, I hope you keep one warm line for yourself. You earned it. You did good work here, and I noticed.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
