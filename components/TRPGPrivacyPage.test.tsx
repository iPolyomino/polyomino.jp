import { render, screen, within } from "@testing-library/react";
import TrpgDice from "../pages/support/trpg-dice";
import { getPageData, getPagePaths } from "../site/pageData";

// Keep the real Markdown file loading; rendering Markdown is covered by the build.
jest.mock("@/lib/markdown", () => ({
  markdownToHTML: async (markdown: string) => markdown,
}));
jest.mock("@/components/NavigationBar", () => () => null);
jest.mock("@/components/Footer", () => () => null);

const localizedHeadings = [
  ["ja", "プライバシーポリシー"],
  ["ko", "개인정보 처리방침"],
  ["zh-Hans", "隐私政策"],
  ["zh-Hant", "隱私權政策"],
  ["de", "Datenschutzerklärung"],
  ["fr", "Politique de confidentialité"],
  ["es", "Política de privacidad"],
  ["pt", "Política de Privacidade"],
  ["it", "Informativa sulla privacy"],
];

describe("TRPG DICE privacy pages", () => {
  it("serves only the English policy at the root URL", async () => {
    const { data } = await getPageData("/support/trpg-dice");
    if (data.page !== "/support/trpg-dice") throw new Error("Missing policy");
    const { props } = data;
    expect(props.html).toMatch(/^# Privacy Policy\n/);
    expect(props.html.match(/^# /gm)).toHaveLength(1);
    expect(props.html).not.toContain("プライバシーポリシー");
  });

  it("generates exactly the supported localized routes without /en", async () => {
    const routes = (await getPagePaths()).filter((path) =>
      path.startsWith("/support/trpg-dice/"),
    );
    expect(routes.sort()).toEqual(
      localizedHeadings.map(([code]) => `/support/trpg-dice/${code}`).sort(),
    );
  });

  it.each(localizedHeadings)(
    "loads the actual %s policy",
    async (code, heading) => {
      const { data, lang } = await getPageData(`/support/trpg-dice/${code}`);
      expect(lang).toBe(code);
      if (data.page !== "/support/trpg-dice") throw new Error("Missing policy");
      expect(data.props.html).toMatch(new RegExp(`^# ${heading}\\n`));
      expect(data.props.html).toContain("TRPG DICE");
    },
  );

  it.each(["en", "pt-BR", "zh-Hant-HK", "unknown", "../en", undefined])(
    "rejects an unsupported localized route: %s",
    async (language) => {
      await expect(
        getPageData(`/support/trpg-dice/${language}`),
      ).resolves.toHaveProperty("data.page", "/404");
    },
  );

  it("links to every policy with English at the root, inside the shared Card", () => {
    render(<TrpgDice html="<h1>Privacy Policy</h1>" />);
    const nav = screen.getByRole("navigation", {
      name: "Privacy policy languages",
    });
    const links = within(nav).getAllByRole("link");
    expect(links).toHaveLength(10);
    expect(within(nav).getByRole("link", { name: "English" })).toHaveAttribute(
      "href",
      "/support/trpg-dice",
    );
    for (const [code] of localizedHeadings) {
      const link = links.find(
        (element) => element.getAttribute("hreflang") === code,
      );
      expect(link).toHaveAttribute("href", `/support/trpg-dice/${code}`);
      expect(link).toHaveAttribute("lang", code);
    }
    expect(
      links.some(
        (link) => link.getAttribute("href") === "/support/trpg-dice/en",
      ),
    ).toBe(false);
    expect(nav.closest(".MuiCard-root")).toBeInTheDocument();
  });
});
