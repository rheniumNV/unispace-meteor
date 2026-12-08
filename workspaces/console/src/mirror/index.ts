import path from "node:path";

import { build, generateInstallFrame } from "@mirage-x/mirror";

import { units } from "../core/unit/mirror.js";

import { config } from "./config.js";

// The server reads output.brson and version.json from dist/mirror.
const outputPath = path.resolve(import.meta.dirname, "../../dist/mirror");

const result = await build(
  {
    appCode: "PlanetaryDefenseLab",
    outputPath,
    cv: config.cv,
    hostAccessReason: {
      ja: "PlanetaryDefenseLabを使うため",
      en: "To use PlanetaryDefenseLab",
      ko: "PlanetaryDefenseLab을 사용하기 위해",
    },
    resetOnSave: config.resetOnSave,
  },
  units,
  generateInstallFrame,
);

console.info(
  result.changed
    ? `generated version ${result.version}`
    : `no change in output (version ${result.version})`,
);
