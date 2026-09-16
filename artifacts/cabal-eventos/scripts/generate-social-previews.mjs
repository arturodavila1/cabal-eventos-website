// Genera un index.html estático por ruta con meta tags de Open Graph/Twitter
// ya "horneadas" en el HTML, para que crawlers que no ejecutan JS (WhatsApp,
// Facebook) obtengan el preview correcto. Vercel sirve estos archivos
// estáticos directamente para su ruta, con prioridad sobre las rewrites de
// vercel.json que hacen el fallback a index.html para el resto de la SPA.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, "../dist/public");
const baseHtmlPath = path.join(outDir, "index.html");

const siteUrl = "https://cabaleventos.mx";

const routes = {
  retroalimentacion: {
    title: "Retroalimentación | CABAL Eventos",
    description: "Cuéntanos cómo viviste tu evento.",
  },
  testimonio: {
    title: "Comparte tu experiencia | CABAL Eventos",
    description: "Nos encantaría conocer tu experiencia.",
  },
};

const baseHtml = readFileSync(baseHtmlPath, "utf8");

for (const [route, meta] of Object.entries(routes)) {
  const pageUrl = `${siteUrl}/${route}`;

  const html = baseHtml
    .replace(/<title>.*?<\/title>/, `<title>${meta.title}</title>`)
    .replace(
      /<meta name="description" content=".*?" \/>/,
      `<meta name="description" content="${meta.description}" />`,
    )
    .replace(
      /<meta name="robots" content=".*?" \/>/,
      `<meta name="robots" content="noindex, nofollow" />`,
    )
    .replace(
      /<meta property="og:title" content=".*?" \/>/,
      `<meta property="og:title" content="${meta.title}" />`,
    )
    .replace(
      /<meta property="og:description" content=".*?" \/>/,
      `<meta property="og:description" content="${meta.description}" />`,
    )
    .replace(
      /<meta property="og:url" content=".*?" \/>/,
      `<meta property="og:url" content="${pageUrl}" />`,
    )
    .replace(
      /<meta name="twitter:title" content=".*?" \/>/,
      `<meta name="twitter:title" content="${meta.title}" />`,
    )
    .replace(
      /<meta name="twitter:description" content=".*?" \/>/,
      `<meta name="twitter:description" content="${meta.description}" />`,
    )
    .replace(
      /<link rel="canonical" href=".*?" \/>/,
      `<link rel="canonical" href="${pageUrl}" />`,
    );

  const routeDir = path.join(outDir, route);
  mkdirSync(routeDir, { recursive: true });
  writeFileSync(path.join(routeDir, "index.html"), html, "utf8");
}

console.log(
  `[social-previews] generado index.html estático para: ${Object.keys(routes).join(", ")}`,
);
