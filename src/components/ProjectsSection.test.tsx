import React from "react";
import { render, screen } from "@testing-library/react";

import ProjectsSection from "./ProjectsSection";
import { LanguageProvider } from "../lib/LanguageContext";

const mockProjects = [
  {
    title: "OSS",
    description: "Open Source Project",
    image: "/projects/oss.png",
    url: "https://github.com/oss",
    tags: ["Open Source"]
  }
];

describe("ProjectsSection", () => {
  beforeAll(() => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        status: 200,
        json: () => Promise.resolve(mockProjects),
      } as unknown as Response)
    );
  });
  afterAll(() => {
    // restore global fetch mocks
    if (typeof (globalThis.fetch as unknown) === 'function' && 'mockRestore' in (globalThis.fetch as unknown as object)) {
      // @ts-expect-error - jest attaches mockRestore to the function when mocked
      (globalThis.fetch as { mockRestore?: () => void }).mockRestore?.();
    } else {
      jest.restoreAllMocks();
    }
  });

  it("renders project cards from JSON", async () => {
    render(
      <LanguageProvider>
        <ProjectsSection />
      </LanguageProvider>
    );
    // Wait for projects to load
    const project = await screen.findByRole("link", { name: /oss/i });
    expect(project).toBeInTheDocument();
  });
  it("renders bilingual heading", () => {
    render(
      <LanguageProvider>
        <ProjectsSection />
      </LanguageProvider>
    );
    expect(
      screen.getByText((content: string) => /Projects|โครงการ|ผลงาน/i.test(content))
    ).toBeInTheDocument();
  });
});
