// Regenerates each package's main.ts / mirror.ts from its Unit directories.
import fs from "node:fs";
import path from "node:path";

const packageRoot = path.resolve(import.meta.dirname, "../../core/unit/package");

const isDirectory = (p: string) => fs.statSync(p).isDirectory();

fs.readdirSync(packageRoot).forEach((packageDir) => {
  const packagePath = path.resolve(packageRoot, packageDir);
  if (packageDir === "000_template" || !isDirectory(packagePath)) {
    return;
  }

  const mainFileList: string[] = [];
  const mirrorFileList: string[] = [];
  fs.readdirSync(packagePath).forEach((unitDir) => {
    const unitPath = path.resolve(packagePath, unitDir);
    if (!isDirectory(unitPath)) {
      return;
    }
    const files = fs.readdirSync(unitPath);
    if (files.includes("main.tsx")) {
      mainFileList.push(unitDir);
    }
    if (files.includes("mirror.ts")) {
      mirrorFileList.push(unitDir);
    }
  });

  console.log(packageDir, mainFileList);
  if (mainFileList.length + mirrorFileList.length === 0) {
    return;
  }

  const mainCode =
    mainFileList
      .map((unitDir) => `export { O as ${unitDir} } from "./${unitDir}/main.js";`)
      .join("\n") + "\n";
  fs.writeFileSync(path.resolve(packagePath, "main.ts"), mainCode);

  const mirrorCode = `${mirrorFileList
    .map(
      (unitDir) => `import { mirror as ${unitDir} } from "./${unitDir}/mirror.js";`,
    )
    .join("\n")}

export const units = {
${mirrorFileList.map((unitDir) => `  ${unitDir},`).join("\n")}
};
`;
  fs.writeFileSync(path.resolve(packagePath, "mirror.ts"), mirrorCode);
});
