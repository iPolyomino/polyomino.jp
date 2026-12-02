import { blogSummary, getBlog, getMarkdownFile, getPosts } from "@/lib/api";
import { markdownToHTML } from "@/lib/markdown";
import { getPageLanguage } from "@/lib/pageLanguage";
import {
  getTrpgDiceLanguage,
  trpgDiceLanguages,
} from "@/lib/trpgDiceLanguages";
import type { PageData } from "./pages";

const localizedPolicyRoute = "/support/trpg-dice/[language]";

const localizedPolicyPaths = trpgDiceLanguages
  .filter(({ code }) => code !== "en")
  .map(({ code }) => code);

async function loadPolicy(language?: unknown) {
  if (language === undefined) {
    return {
      html: await markdownToHTML(getMarkdownFile("trpg-dice-privacy-policy")),
    };
  }

  const code = getTrpgDiceLanguage(localizedPolicyRoute, language);
  if (!code || code === "en") return null;

  return {
    html: await markdownToHTML(
      getMarkdownFile(`trpg-dice-privacy-policy/${code}`),
    ),
  };
}

const fixedPages = [
  "/",
  "/404",
  "/dtnsim",
  "/hit-and-blow/asobi",
  "/hit-and-blow/solver",
  "/hobby",
  "/lsnl",
  "/morse",
  "/morse/quiz",
  "/support/chronica",
  "/support/chronica-usage",
  "/support/text2unicode",
] as const;

export async function getPagePaths() {
  return [
    ...fixedPages,
    "/aboutme",
    "/blog",
    "/support/rhythmorse",
    "/support/trpg-dice",
    ...(await getPosts()).map((id) => `/blog/${id}`),
    ...localizedPolicyPaths.map((code) => `/support/trpg-dice/${code}`),
  ];
}

export async function getPageData(pathname: string): Promise<{
  lang: string;
  data: PageData;
}> {
  switch (pathname) {
    case "/aboutme": {
      const [aboutmeHTML, historyHTML, lifeHTML] = await Promise.all(
        ["abstract", "history", "life"].map((name) =>
          markdownToHTML(getMarkdownFile(name)),
        ),
      );
      return {
        lang: getPageLanguage(pathname),
        data: { page: pathname, props: { aboutmeHTML, historyHTML, lifeHTML } },
      };
    }
    case "/blog":
      return {
        lang: getPageLanguage(pathname),
        data: { page: pathname, props: { summary: await blogSummary() } },
      };
    case "/support/rhythmorse":
      return {
        lang: getPageLanguage(pathname),
        data: {
          page: pathname,
          props: {
            html: await markdownToHTML(
              getMarkdownFile("rhythmorse-privacy-policy"),
            ),
          },
        },
      };
  }

  const policy = /^\/support\/trpg-dice(?:\/([^/]+))?$/.exec(pathname);
  if (policy) {
    const props = await loadPolicy(policy[1]);
    if (props) {
      return {
        lang: getPageLanguage(
          policy[1] ? localizedPolicyRoute : "/support/trpg-dice",
          policy[1],
        ),
        data: { page: "/support/trpg-dice", props },
      };
    }
  }

  const blog = /^\/blog\/([^/]+)$/.exec(pathname);
  if (blog && (await getPosts()).includes(blog[1])) {
    const { data, article } = getBlog(blog[1]);
    return {
      lang: getPageLanguage("/blog/[id]"),
      data: {
        page: "/blog/[id]",
        props: {
          data: {
            title: data.title,
            description: data.description,
            keywords: data.keywords,
            date: data.date,
          },
          html: await markdownToHTML(article),
        },
      },
    };
  }

  const page = fixedPages.find((path) => path === pathname) ?? "/404";
  return { lang: getPageLanguage(page), data: { page, props: {} } };
}
