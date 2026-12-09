import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { renderWithProviders } from "../../../test/test-utils";
import PortraitPreviewSection from "./PortraitPreviewSection";

describe("PortraitPreviewSection", () => {
  it("renders section title and CTA link to portrait page", () => {
    renderWithProviders(<PortraitPreviewSection />);

    expect(screen.getByRole("heading", { name: "Portrait Sessions" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Find more portraits" })).toHaveAttribute(
      "href",
      "/en/portrait",
    );
  });

  it("shows preview album titles from content", () => {
    renderWithProviders(<PortraitPreviewSection />);

    expect(screen.getAllByText("Chud Thai with Gown").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Riverside Graduation Photoshoot").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Couple graduation portraits").length).toBeGreaterThan(0);
  });
});
