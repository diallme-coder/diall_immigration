// Builds src/ into ONE self-contained index.html (inline CSS + JS, no network requests).
// Usage:  npm install && npm run build
// Set APP_URL to point the "Open the app" buttons somewhere else:
//   APP_URL=https://example.com/app/ npm run build
import { build } from "esbuild";
import { readFileSync, writeFileSync } from "node:fs";

const appUrl = process.env.APP_URL || "../index.html";
const outFile = process.env.OUT_FILE || "index.html";

const js = await build({
  entryPoints: ["src/main.jsx"],
  bundle: true,
  minify: true,
  write: false,
  format: "iife",
  target: ["es2020"],
  jsx: "automatic",
  legalComments: "none",
  define: {
    "process.env.NODE_ENV": '"production"',
    __APP_URL__: JSON.stringify(appUrl),
  },
});

const script = js.outputFiles[0].text.replace(/<\/script/gi, "<\\/script");
const css = readFileSync("src/styles.css", "utf8");

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<meta name="referrer" content="no-referrer">
<meta name="theme-color" content="#F2F5F7" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0E1820" media="(prefers-color-scheme: dark)">
<link rel="icon" href="data:,">
<title>Grounded Prep: know your own story before your hearing</title>
<meta name="description" content="A private study aid for immigration hearing preparation. Recall cards, practice questions and a read-aloud player, in English and French. Nothing is uploaded or saved.">
<style>${css}</style>
</head>
<body>
<div id="root"></div>
<noscript><p style="padding:24px;font:17px/1.6 system-ui,sans-serif">Grounded Prep needs JavaScript to run. Please turn it on in your browser, then reload this page.</p></noscript>
<script>${script}</script>
</body>
</html>
`;

writeFileSync(outFile, html);
console.log(`Built ${outFile} (${(html.length / 1024).toFixed(1)} KB), app link: ${appUrl}`);
