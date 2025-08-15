import React from "react";
import { render } from "@testing-library/react";
import { ParticleBackground } from "./ParticleBackground";

describe("ParticleBackground", () => {
  it("renders canvas element", () => {
    const { container } = render(<ParticleBackground />);
    const canvas = container.querySelector("canvas");
    expect(canvas).toBeInTheDocument();
  });
});
