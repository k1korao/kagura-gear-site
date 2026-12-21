import { randomInt } from "node:crypto";
import { writeFileSync } from "node:fs";

// Keep the unissued inventory outside the site. Never overwrite an existing batch.
const output = process.argv[2];
if (!output || !output.endsWith(".csv")) throw new Error("Pass a private CSV destination.");
const alphabet = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
const codes = new Set();
while (codes.size < 50) {
  const groups = Array.from({ length: 4 }, () =>
    Array.from({ length: 4 }, () => alphabet[randomInt(alphabet.length)]).join(""));
  if (groups[0] !== "DEMO") codes.add(groups.join("-"));
}

const rows = Array.from(codes, (code, index) =>
  ["KIKORA-PLAY-01", String(index + 1).padStart(3, "0"), code, "未启用", "未发放", "未核销"].join(","));
writeFileSync(output, "\uFEFF批次,编号,兑换码,Shopify 状态,发放状态,使用状态\r\n" + rows.join("\r\n") + "\r\n",
  { flag: "wx", mode: 0o600 });
console.log("Created " + codes.size + " inactive codes. No codes were published or activated.");
