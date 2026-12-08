// @mobily/ts-belt 3.x's ESM build uses directory imports, which Node.js's ESM
// loader rejects (ERR_UNSUPPORTED_DIR_IMPORT). Load its CommonJS build instead.
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

const tsBelt = require("@mobily/ts-belt") as typeof import("@mobily/ts-belt");

export const { R } = tsBelt;
