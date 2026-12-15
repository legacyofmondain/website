// One-off: convert the heavy town-restoration PNGs to JPG for the website,
// leaving the originals untouched.
import sharp from "sharp";

const dir = new URL("../src/assets/screenshots/", import.meta.url);
const towns = ["old-haven", "old-magincia", "old-luna"];

for (const name of towns) {
  const source = new URL(`${name}.png`, dir);
  const target = new URL(`${name}.jpg`, dir);
  const image = sharp(source.pathname)
    .flatten({ background: "#1b1409" })
    .resize({ width: 1200, kernel: "mitchell" });
  await image.jpeg({ quality: 82, mozjpeg: true }).toFile(target.pathname);
  const info = await image.metadata();
  console.log(`${name}.jpg ${info.width}x${info.height}`);
}
