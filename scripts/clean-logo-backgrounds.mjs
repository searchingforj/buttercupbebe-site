import fs from "node:fs/promises";
import sharp from "sharp";

const logos = ["public/brand-logos/rumi-house.png", "public/brand-logos/toast-and-jams.png"];

for (const file of logos) {
  const source = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { data, info } = source;

  for (let index = 0; index < data.length; index += 4) {
    const red = data[index];
    const green = data[index + 1];
    const blue = data[index + 2];
    const isWarmNearWhite = red > 235 && green > 235 && blue > 235 && red - blue < 18;

    if (isWarmNearWhite) data[index + 3] = 0;
  }

  const cleaned = await sharp(data, { raw: info })
    .trim({ background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .extend({ top: 4, bottom: 4, left: 4, right: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();

  await fs.writeFile(file, cleaned);
}
