// tsc-alias replacer: add file extensions to relative imports in the emitted
// declaration files, e.g. `from "./cli"` -> `from "./cli.js"`.
//
// This package is ESM ("type": "module"), so TypeScript consumers using
// moduleResolution NodeNext/Node16 require extensions on relative imports.
// The source keeps extensionless imports; this fixes up dist-types instead.
//
// tsc-alias's own `resolveFullPaths` can't do this for a declaration-only
// build: it only adds an extension when a matching runtime file (.js, .mjs,
// ...) exists, and dist-types contains only .d.ts files.
//
// Registered under "tsc-alias.replacers" in tsconfig.json. tsc-alias calls the
// default export once per import/export statement (`orig`) in each file.

const { existsSync } = require("fs");
const { dirname, resolve } = require("path");

/** Declaration file extension -> the runtime extension to import it by. */
const DECLARATION_TO_RUNTIME = [
  [".d.ts", ".js"],
  [".d.mts", ".mjs"],
  [".d.cts", ".cjs"],
];

const HAS_RUNTIME_EXTENSION = /\.(?:js|mjs|cjs|json)$/;

/** Quoted relative specifier inside an import/export statement. */
const RELATIVE_SPECIFIER = /(["'])(\.{1,2}(?:\/[^"']*)?)\1/;

function withExtension(specifier, fromFile) {
  if (HAS_RUNTIME_EXTENSION.test(specifier)) {
    return specifier;
  }
  const target = resolve(dirname(fromFile), specifier);
  for (const [declarationExt, runtimeExt] of DECLARATION_TO_RUNTIME) {
    if (existsSync(target + declarationExt)) {
      return specifier + runtimeExt;
    }
  }
  for (const [declarationExt, runtimeExt] of DECLARATION_TO_RUNTIME) {
    if (existsSync(resolve(target, "index" + declarationExt))) {
      return specifier.replace(/\/?$/, "/index" + runtimeExt);
    }
  }
  // Leave anything we can't resolve untouched rather than guess.
  return specifier;
}

exports.default = function addDeclarationImportExtensions({ orig, file }) {
  return orig.replace(
    RELATIVE_SPECIFIER,
    (match, quote, specifier) =>
      `${quote}${withExtension(specifier, file)}${quote}`,
  );
};
