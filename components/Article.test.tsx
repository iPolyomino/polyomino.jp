import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Article from "../components/Article";
import { ArticleData } from "../types/ArticleData";

describe("Article component", () => {
  const mockData: ArticleData = {
    title: "テストタイトル",
    media: {
      jpg: "test.jpg",
      alt: "テスト画像",
    },
    sentence: {
      text: "これはテスト用の本文です。",
      links: [
        { name: "リンク1", url: "https://example.com" },
        { name: "リンク2", url: "https://example.org", rel: "noopener" },
      ],
    },
  };

  it("タイトル、本文、画像、リンクが正しく表示される", () => {
    render(<Article data={mockData} />);
    expect(screen.getByText("テストタイトル")).toBeInTheDocument();
    expect(screen.getByText("これはテスト用の本文です。")).toBeInTheDocument();
    const image = screen.getByAltText("テスト画像");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("loading", "lazy");
    expect(image.parentElement?.tagName).toBe("PICTURE");
    expect(image.parentElement).toHaveStyle({ position: "relative" });
    expect(screen.getByText("リンク1")).toBeInTheDocument();
    expect(screen.getByText("リンク2")).toBeInTheDocument();
  });

  it("指定された画像を優先して読み込む", () => {
    render(<Article data={mockData} eagerImage />);
    expect(screen.getByAltText("テスト画像")).toHaveAttribute(
      "loading",
      "eager",
    );
  });
});
