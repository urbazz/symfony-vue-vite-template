import fs from "fs";
import path from "path";

const fontsDir = new URL("../assets/fonts", import.meta.url).pathname;
const outputFilePath = new URL("../assets/scss/helpers/_fonts.scss", import.meta.url).pathname;

if (!fs.existsSync(fontsDir)) {
    console.warn("Directory 'assets/fonts' does not exist.");
    process.exit(0);
}

const files = fs.readdirSync(fontsDir);
let cssContent = "";

files.forEach(file => {
    const ext = path.extname(file).slice(1);
    const name = path.basename(file, "." + ext);

    if (["woff", "woff2", "ttf", "otf"].includes(ext)) {
        cssContent += `
@font-face {
  font-family: "${name}";
  src: url("../fonts/${file}") format("${ext}");
  font-display: swap;
}
`;
    }
});

fs.writeFileSync(outputFilePath, cssContent.trim());
console.log("Generated _fonts.scss");
