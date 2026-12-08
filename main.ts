// BTC Tomorrow — make.fun entry.
// This program writes a one-to-two sentence BTC price call for tomorrow
// (2026-12-09) to /output/entry.txt: direction, key catalyst, and an exact
// invalidation level. The call is fixed in this file, so every run writes
// the same bytes: no network, no randomness, no clock, no input is read.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Why this call: BTC bounced 18% off $40,864 into a waiting market, so the
// sharpest thesis is the breakout, not the range — the Fed decision is the
// one event that can release it within 24 hours, and $46,000 is the level
// where the rebound story breaks. A hedged call would say nothing here.

const CALL =
  "Bitcoin breaks above $48,770 and closes over $49,500 tomorrow as the Fed's Wednesday rate decision lifts the waiting market and squeezes shorts after the 18% rebound from $40,864. The call is dead on a daily close below $46,000.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CALL, "utf8");
