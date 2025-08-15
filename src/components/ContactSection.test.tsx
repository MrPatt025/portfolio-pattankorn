import React from "react";
import { render, screen } from "@testing-library/react";
import ContactSection from "./ContactSection";
import { LanguageProvider } from "../lib/LanguageContext";

describe("ContactSection", () => {
  it("renders bilingual heading and description", () => {
    render(
      <LanguageProvider>
        <ContactSection lang="en" />
      </LanguageProvider>
    );
    expect(screen.getByRole('heading', { name: /Contact/i })).toBeInTheDocument();
    expect(screen.getByText(/Feel free to reach out/i)).toBeInTheDocument();
    render(
      <LanguageProvider>
        <ContactSection lang="th" />
      </LanguageProvider>
    );
    expect(screen.getByRole('heading', { name: /ติดต่อ/i })).toBeInTheDocument();
  });
  it("renders email link with correct href", () => {
    render(
      <LanguageProvider>
        <ContactSection lang="en" />
      </LanguageProvider>
    );
    const link = screen.getByRole("link", { name: /pattanakorn@email.com/i });
    expect(link).toHaveAttribute("href", "mailto:pattanakorn@email.com");
  });
  it("is accessible with aria-labelledby and tabIndex", () => {
    render(
      <LanguageProvider>
        <ContactSection lang="en" />
      </LanguageProvider>
    );
    const section = screen.getByRole("region", { hidden: true });
    expect(section).toHaveAttribute("aria-labelledby");
    expect(section).toHaveAttribute("tabindex");
  });
});
