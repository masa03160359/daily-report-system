import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@/lib/test-utils";
import Home from "@/app/page";

describe("Home Page", () => {
  it("should render the title", () => {
    render(<Home />);

    const title = screen.getByRole("heading", { level: 1 });
    expect(title).toBeInTheDocument();
    expect(title).toHaveTextContent("営業日報システム");
  });

  it("should render the description", () => {
    render(<Home />);

    const description = screen.getByText(
      "営業担当者が日々の営業活動を記録・報告するシステム"
    );
    expect(description).toBeInTheDocument();
  });

  it("should have correct CSS classes", () => {
    render(<Home />);

    const main = screen.getByRole("main");
    expect(main).toHaveClass("flex", "min-h-screen");
  });
});
