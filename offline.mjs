import { build } from "vite";
import { readFileSync, writeFileSync } from "node:fs";
const result = await build({
  build: {
    write: false,
    cssCodeSplit: false,
    assetsInlineLimit: 200000,
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
});
const js = result.output.find((f) => f.type === "chunk").code;
let css = result.output.find((f) => f.fileName.endsWith(".css")).source;
for (const [file, type] of [
  ["terrain.png", "png"],
  ["elephant.jpg", "jpeg"],
]) {
  css = css.replaceAll(
    "/" + file,
    "data:image/" +
      type +
      ";base64," +
      readFileSync("public/" + file).toString("base64"),
  );
}
const html = readFileSync("index.html", "utf8")
  .replace("</head>", () => "<style>" + css + "</style></head>")
  .replace(
    /<script.*?<\/script>/,
    () =>
      '<script type="module">' +
      js.replace(/<\/script/gi, "<\\/script") +
      "</script>",
  );
writeFileSync("TerraSync.html", html);
