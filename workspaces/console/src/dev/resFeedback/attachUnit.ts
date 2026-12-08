import path from "node:path";

import { attachUnits } from "@mirage-x/mirror";

const matchPattern = process.argv[2];

if (typeof matchPattern !== "string") {
  throw new Error(
    'invalid args. set unit name pattern (e.g. "NexusUix/.+" or ".+")',
  );
}

attachUnits({
  feedbackDir: import.meta.dirname,
  unitsRoot: path.resolve(import.meta.dirname, "../../core/unit/package"),
  matchPattern,
});
