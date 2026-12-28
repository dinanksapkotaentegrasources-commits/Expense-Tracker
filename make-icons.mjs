import sharp from "sharp";
import fs from "fs";

// Logo ko SVG yehi file bhitra cha, aru file ma depend gardaina
const makeSvg = (rx) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#115e59"/><stop offset="1" stop-color="#0a0f0f"/></linearGradient></defs><rect width="512" height="512" rx="${rx}" fill="url(#bg)"/><g transform="rotate(-80 256 256)" fill="none" stroke-width="36" stroke-linecap="round"><circle cx="256" cy="256" r="110" stroke="#fb923c" stroke-dasharray="110 581.15" stroke-dashoffset="0"/><circle cx="256" cy="256" r="110" stroke="#38bdf8" stroke-dasharray="110 581.15" stroke-dashoffset="-172.8"/><circle cx="256" cy="256" r="110" stroke="#facc15" stroke-dasharray="110 581.15" stroke-dashoffset="-345.6"/><circle cx="256" cy="256" r="110" stroke="#2dd4bf" stroke-dasharray="110 581.15" stroke-dashoffset="-518.4"/></g><g fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"><polyline points="208,292 240,260 262,282 300,240"/><polyline points="276,238 300,238 300,262"/></g></svg>`;

const rounded = makeSvg(112); // kinara gol: sidebar, login, favicon
const square = makeSvg(0); // kinara chaukor: phone icon

fs.writeFileSync("public/logo.svg", rounded);
fs.writeFileSync("public/favicon.svg", rounded);

await sharp(Buffer.from(rounded)).resize(512, 512).png().toFile("public/logo.png");
await sharp(Buffer.from(square)).resize(512, 512).png().toFile("public/pwa-512x512.png");
await sharp(Buffer.from(square)).resize(192, 192).png().toFile("public/pwa-192x192.png");

console.log("Done! logo.svg, favicon.svg ra 3 PNG files banyo.");