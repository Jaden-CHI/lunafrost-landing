import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = new URL("../", import.meta.url);
const source = new URL("public/brand/lunafrost-symbol-color.png", root);
const png = (size) => sharp(fileURLToPath(source)).resize(size, size).png().toBuffer();

for (const [size, path] of [
  [32, "public/brand/lunafrost-favicon-32.png"],
  [48, "public/brand/lunafrost-favicon-48.png"],
  [180, "public/brand/lunafrost-apple-touch-icon.png"],
  [512, "public/favicon.png"],
]) {
  await writeFile(new URL(path, root), await png(size));
}

// ICO directories reference PNG frames for each browser-tab resolution.
const sizes = [16, 32, 48];
const frames = await Promise.all(sizes.map(png));
const directory = Buffer.alloc(6 + sizes.length * 16);
directory.writeUInt16LE(1, 2);
directory.writeUInt16LE(sizes.length, 4);
let offset = directory.length;
for (const [index, frame] of frames.entries()) {
  const entry = 6 + index * 16;
  directory[entry] = sizes[index];
  directory[entry + 1] = sizes[index];
  directory.writeUInt16LE(1, entry + 4);
  directory.writeUInt16LE(32, entry + 6);
  directory.writeUInt32LE(frame.length, entry + 8);
  directory.writeUInt32LE(offset, entry + 12);
  offset += frame.length;
}
await writeFile(new URL("app/favicon.ico", root), Buffer.concat([directory, ...frames]));
console.log("Generated PNG, Apple touch and 16/32/48px ICO favicons.");
