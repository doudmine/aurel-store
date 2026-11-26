import { readdirSync, readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { join } from "node:path";

const directory = "build/client/assets";
const budgetKb = 300;
const files = readdirSync(directory).filter((file) => file.endsWith(".js"));

const rows = files
  .map((file) => {
    const source = readFileSync(join(directory, file));
    return {
      file,
      raw: source.length,
      gzip: gzipSync(source, { level: 9 }).length,
    };
  })
  .sort((a, b) => b.gzip - a.gzip);

const totalGzip = rows.reduce((total, row) => total + row.gzip, 0);
const totalRaw = rows.reduce((total, row) => total + row.raw, 0);

console.log("Client JavaScript bundle audit\n");
for (const row of rows) {
  console.log(
    `${row.file.padEnd(48)} ${String(Math.round(row.raw / 1024)).padStart(5)} kB raw  ${String(Math.round(row.gzip / 1024)).padStart(4)} kB gzip`,
  );
}
console.log(
  `\nTotal: ${Math.round(totalRaw / 1024)} kB raw / ${Math.round(totalGzip / 1024)} kB gzip (budget ${budgetKb} kB gzip)`,
);

if (totalGzip / 1024 > budgetKb) {
  console.error("Bundle budget exceeded.");
  process.exit(1);
}
