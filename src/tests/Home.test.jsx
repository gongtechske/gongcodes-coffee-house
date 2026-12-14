import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Home from "../pages/Home";

describe("Home Page", () => {
  it("renders the GongCodes Coffee House heading", () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("heading", {
        name: "GongCodes Coffee House",
      })
    ).toBeInTheDocument();
  });

  it("renders a link to the Shop page", () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("link", {
        name: "Explore Our Coffee",
      })
    ).toHaveAttribute("href", "/shop");
  });
});