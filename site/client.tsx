import createCache from "@emotion/cache";
import { hydrateRoot } from "react-dom/client";
import Site from "./Site";
import { loadPage, type PageData } from "./pages";
import "@/styles/globals.css";

async function hydratePage() {
  const root = document.getElementById("root");
  const state = document.getElementById("page-data")?.textContent;
  if (!root || !state) throw new Error("Missing static page data");

  const data: PageData = JSON.parse(state);
  const page = await loadPage(data);
  const cache = createCache({ key: "mui" });
  hydrateRoot(root, <Site cache={cache}>{page}</Site>);
}

void hydratePage();
