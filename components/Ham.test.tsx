import { render, screen } from "@testing-library/react";
import Ham from "./Ham";
describe("Ham", () => {
  it("無線機の画像を優先して読み込む", () => {
    render(<Ham />);
    expect(screen.getByAltText("FT1XD transceiver")).toHaveAttribute(
      "loading",
      "eager",
    );
  });
});
