import { build } from "vite";
import { readFile, writeFile } from "node:fs/promises";

await build({
  configFile: false,
  esbuild: { jsx: "automatic" },
  ssr: { noExternal: ["gsap"] },
  build: {
    ssr: "src/prerender.jsx",
    outDir: "node_modules/.site-render",
    emptyOutDir: true,
    rollupOptions: { output: { entryFileNames: "render.mjs" } },
  },
});
const { render, pages, origin } =
  await import("./node_modules/.site-render/render.mjs");
const template = await readFile("dist/index.html", "utf8");
const paths = Object.keys(pages);
for (const path of [...paths, "/404"]) {
  const html = render(path);
  const head = html.match(/<head>(.*?)<\/head>/s)[1];
  const body = html.match(/<body>(.*?)<\/body>/s)[1];
  if (!head.includes("<title>") || !body.includes("<h1")) throw Error(path);
  await writeFile(
    "dist" + (path === "/" ? "/index" : path) + ".html",
    template
      .replace("</head>", () => head + "</head>")
      .replace(
        '<div id="root"></div>',
        () => '<div id="root">' + body + "</div>",
      ),
  );
}
await writeFile(
  "dist/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    paths
      .map((path) => "  <url><loc>" + origin + path + "</loc></url>")
      .join("\n") +
    "\n</urlset>\n",
);
await writeFile(
  "dist/robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + origin + "/sitemap.xml\n",
);
