
import fs from "node:fs";
import path from "node:path";

const output = "dist";

const extensions = /\.(webp|jpg|jpeg|png|svg|pdf)$/i;

for (const file of fs.readdirSync(".")) {
  if (extensions.test(file) && fs.statSync(file).isFile()) {
    fs.copyFileSync(file, path.join(output, file));
    console.log(`Copied ${file}`);
  }
}
