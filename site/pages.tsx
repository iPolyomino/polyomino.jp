import type { ComponentType } from "react";

// Dynamic imports keep browser-only code scoped to the current page.
const pages = {
  "/": () => import("../pages"),
  "/404": () => import("../pages/404"),
  "/aboutme": () => import("../pages/aboutme"),
  "/blog": () => import("../pages/blog"),
  "/blog/[id]": () => import("../pages/blog/[id]"),
  "/dtnsim": () => import("../pages/dtnsim"),
  "/hit-and-blow/asobi": () => import("../pages/hit-and-blow/asobi"),
  "/hit-and-blow/solver": () => import("../pages/hit-and-blow/solver"),
  "/hobby": () => import("../pages/hobby"),
  "/lsnl": () => import("../pages/lsnl"),
  "/morse": () => import("../pages/morse"),
  "/morse/quiz": () => import("../pages/morse/quiz"),
  "/support/chronica": () => import("../pages/support/chronica"),
  "/support/chronica-usage": () => import("../pages/support/chronica-usage"),
  "/support/rhythmorse": () => import("../pages/support/rhythmorse"),
  "/support/text2unicode": () => import("../pages/support/text2unicode"),
  "/support/trpg-dice": () => import("../pages/support/trpg-dice"),
};

type PageName = keyof typeof pages;
type PropsOf<K extends PageName> =
  Parameters<Awaited<ReturnType<(typeof pages)[K]>>["default"]> extends [
    infer Props,
  ]
    ? Props
    : Record<string, never>;

export type PageData = {
  [K in PageName]: { page: K; props: PropsOf<K> };
}[PageName];

export async function loadPage({ page, props }: PageData) {
  // PageData pairs each page with the props accepted by that component.
  const { default: Page } = (await pages[page]()) as {
    default: ComponentType<typeof props>;
  };
  return <Page {...props} />;
}
