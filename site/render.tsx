import createCache from "@emotion/cache";
import createEmotionServer from "@emotion/server/create-instance";
import { renderToString } from "react-dom/server";
import Site from "./Site";
import { getPageData } from "./pageData";
import { loadPage } from "./pages";

export { getPagePaths } from "./pageData";

export async function renderPage(
  pathname: string,
  script: string,
  stylesheets: string[],
) {
  const { lang, data } = await getPageData(pathname);
  const page = await loadPage(data);
  const cache = createCache({ key: "mui" });
  const { extractCriticalToChunks, constructStyleTagsFromChunks } =
    createEmotionServer(cache);
  const html = renderToString(
    <html lang={lang}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width" />
        <meta name="application-name" content="polyomino.jp" />
        <link rel="apple-touch-icon" href="/icons/256x256.png" />
        <meta name="theme-color" content="#FFFFFF" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="twitter:card" content="Hagi portfolio website" />
        <meta name="twitter:url" content="https://polyomino.jp" />
        <meta name="twitter:title" content="polyomino.jp" />
        <meta name="twitter:description" content="Hagi portfolio website" />
        <meta name="twitter:creator" content="@iPolyomino" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Hagi portfolio website" />
        <meta property="og:description" content="portfolio website" />
        <meta property="og:site_name" content="polyomino.jp" />
        <meta property="og:url" content="https://polyomino.jp" />
        {stylesheets.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
      </head>
      <body>
        <div id="root">
          <Site cache={cache}>{page}</Site>
        </div>
        <script
          id="page-data"
          type="application/json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(data).replace(/</g, "\\u003c"),
          }}
        />
        <script type="module" src={script} />
      </body>
    </html>,
  );

  const styles = constructStyleTagsFromChunks(extractCriticalToChunks(html));
  return {
    html: `<!doctype html>${html.replace("</head>", () => `${styles}</head>`)}`,
    status: data.page === "/404" ? 404 : 200,
  };
}
