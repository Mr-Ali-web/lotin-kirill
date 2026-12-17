#!/usr/bin/env node
import { convert } from "./src/translit.js";

const [, , cmd, ...args] = process.argv;
const usage = `Foydalanish:
  node cli.js cyr "O'zbekiston"   # lotin -> kirill
  node cli.js lat "Ўзбекистон"    # kirill -> lotin
  echo "matn" | node cli.js cyr   # stdin orqali`;

if (cmd === "-h" || cmd === "--help" || !cmd) {
  console.log(usage);
  process.exit(cmd === "-h" || cmd === "--help" ? 0 : 1);
}

if (cmd !== "cyr" && cmd !== "lat") {
  console.error(`Noma'lum buyruq: ${cmd}\n${usage}`);
  process.exit(1);
}

const direction = cmd === "cyr" ? "cyrillic" : "latin";

if (args.length > 0) {
  console.log(convert(args.join(" "), direction));
} else {
  let input = "";
  process.stdin.setEncoding("utf8");
  process.stdin.on("data", (chunk) => (input += chunk));
  process.stdin.on("end", () => process.stdout.write(convert(input, direction)));
}
