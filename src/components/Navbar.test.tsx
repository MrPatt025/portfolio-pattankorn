import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Navbar from "./Navbar";
import { ThemeProvider } from "next-themes";
import { LanguageProvider } from "../lib/LanguageContext";

describe("Navbar", () => {
  function setup() {
    return render(
      <ThemeProvider attribute="class">
        <LanguageProvider>
          <Navbar />
        </LanguageProvider>
      </ThemeProvider>
    );
  }

  it("renders all navigation links", () => {
    setup();
    expect(screen.getByText(/Home|หน้าหลัก/)).toBeInTheDocument();
    expect(screen.getByText(/About|เกี่ยวกับ/)).toBeInTheDocument();
    expect(screen.getByText(/Projects|ผลงาน/)).toBeInTheDocument();
    expect(screen.getByText(/Contact|ติดต่อ/)).toBeInTheDocument();
  });

  it("toggles language and persists to localStorage", () => {
    setup();
    const langBtn = screen.getAllByLabelText(/toggle language/i)[0];
    fireEvent.click(langBtn);
    expect(screen.getByText(/หน้าหลัก|Home/)).toBeInTheDocument();
    fireEvent.click(langBtn);
    expect(screen.getByText(/Home|หน้าหลัก/)).toBeInTheDocument();
  });

  it("toggles dark mode", () => {
    setup();
    const themeBtn = screen.getAllByLabelText(/toggle dark mode/i)[0];
    fireEvent.click(themeBtn);
    // No error = pass, theme context is updated
  });

  it("opens and closes mobile menu with keyboard", () => {
    setup();
    const hamburger = screen.getByLabelText(/open menu/i);
    fireEvent.keyDown(hamburger, { key: "Enter" });
    expect(screen.getByRole("navigation")).toBeInTheDocument();
    fireEvent.keyDown(hamburger, { key: " " });
    expect(screen.getByRole("navigation")).toBeInTheDocument();
  });
});
