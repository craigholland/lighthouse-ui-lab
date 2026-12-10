// Reproduce the notices from the installed lockfile versions, including Grafloria's vendored code.
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const packages = [
  "@grafloria/react",
  "@grafloria/engine",
  "@grafloria/renderer",
  "@grafloria/element",
  "react",
  "react-dom",
  "scheduler",
  "lucide-react",
  "nanoid",
  "uuid",
  "tslib",
];
let output = "Lighthouse UI Lab — third-party runtime notices\n\n";
output += "Grafloria: https://github.com/grafloria/grafloria\n";
output +=
  "The four consumed Grafloria packages declare MIT. Its engine also vendors dependencies, including elkjs under EPL-2.0.\n";
output +=
  "Unmodified elkjs 0.11.0 source: https://github.com/kieler/elkjs/tree/v0.11.0\n";
output +=
  "ELK is bundled as a lazy chunk but is not invoked by this experiment.\n\n";
for (const name of packages) {
  const root = join("node_modules", name);
  const meta = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
  output += `\n===== ${name} ${meta.version} (${meta.license}) =====\n\n`;
  const license = readdirSync(root).find((f) =>
    /^licen[cs]e(\.md|\.txt)?$/i.test(f),
  );
  if (license) output += readFileSync(join(root, license), "utf8") + "\n";
  else if (name.startsWith("@grafloria/"))
    output += readFileSync("tools/grafloria-LICENSE.txt", "utf8") + "\n";
  else throw new Error(`Missing license for ${name}`);
}
for (const name of ["dagre", "eventemitter3", "lemonade", "elk"]) {
  const source = readFileSync(
    `node_modules/@grafloria/engine/vendor/${name}.js`,
    "utf8",
  );
  // The vendor file opens with a short identifier and a complete license block.
  const headers = source.match(/^(?:\/\*[\s\S]*?\*\/\s*)+/)?.[0];
  if (!headers) throw new Error(`Missing vendor notice: ${name}`);
  output += `\n===== Grafloria engine vendor: ${name} =====\n\n${headers}\n`;
}
writeFileSync("public/THIRD_PARTY_NOTICES.txt", output.trimEnd() + "\n", "utf8");
