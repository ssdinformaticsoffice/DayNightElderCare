import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import App from "./App.jsx";
export { pages, origin } from "./Seo.jsx";

export function render(path) {
  return renderToString(
    <html>
      <head />
      <body>
        <StaticRouter location={path}>
          <App />
        </StaticRouter>
      </body>
    </html>,
  );
}
