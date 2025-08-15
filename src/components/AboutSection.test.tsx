import React from "react";
import { render, screen } from "@testing-library/react";
import AboutSection from "./AboutSection";
import { LanguageProvider } from "../lib/LanguageContext";

describe("AboutSection", () => {
  it("renders bilingual heading and body", () => {
    render(
      <LanguageProvider>
        <AboutSection lang="en" />
      </LanguageProvider>
    );
    expect(screen.getByText(/About Me/i)).toBeInTheDocument();
    render(
      <LanguageProvider>
        <AboutSection lang="th" />
      </LanguageProvider>
    );
    expect(screen.getByText(/เกี่ยวกับฉัน/i)).toBeInTheDocument();
  });
  it("is accessible with aria-labelledby and tabIndex", () => {
    render(
      <LanguageProvider>
        <AboutSection lang="en" />
      </LanguageProvider>
    );
    const section = screen.getByRole("region", { hidden: true });
    expect(section).toHaveAttribute("aria-labelledby");
    expect(section).toHaveAttribute("tabindex");
  });
});
