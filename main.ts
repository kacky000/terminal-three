import { mkdirSync, writeFileSync } from "node:fs";

// A sign for the door of a haunted server room.
const LIMIT = 120;
const text = "DO NOT CLOSE TERMINAL 3. Dave's SSH session is still open. Dave left us in 2016. Dave is still deploying.";

if ([...text].length > LIMIT) throw new Error(`entry is ${[...text].length} characters`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, text);
