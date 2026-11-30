import { readFile } from "node:fs/promises";
import { join } from "node:path";

// ImageResponse needs TTF/OTF/WOFF, not WOFF2. These are TTF copies of the
// app's own fonts in src/app/fonts.
const fontDir = join(process.cwd(), "src/shared/og/fonts");

export async function loadPreviewFonts() {
  const [bitter700, atkinson400, atkinson700] = await Promise.all([
    readFile(join(fontDir, "bitter-latin-700-normal.ttf")),
    readFile(join(fontDir, "atkinson-hyperlegible-latin-400-normal.ttf")),
    readFile(join(fontDir, "atkinson-hyperlegible-latin-700-normal.ttf")),
  ]);
  return [
    { name: "Bitter", data: bitter700, weight: 700 as const, style: "normal" as const },
    { name: "Atkinson", data: atkinson400, weight: 400 as const, style: "normal" as const },
    { name: "Atkinson", data: atkinson700, weight: 700 as const, style: "normal" as const },
  ];
}
