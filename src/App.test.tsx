import "@testing-library/jest-dom/vitest";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import App from "./App";

describe("Crane Safaris app", () => {
  it("renders the public navigation", () => {
    vi.stubGlobal("scrollTo", vi.fn());
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => undefined)));
    render(<App />);
    const navigation = screen.getByRole("navigation", { name: "Main navigation" });
    expect(within(navigation).getByRole("link", { name: "Accommodation" })).toBeInTheDocument();
    expect(within(navigation).getByRole("link", { name: "Gallery" })).toBeInTheDocument();
    expect(within(navigation).getByRole("link", { name: "Reviews" })).toBeInTheDocument();
    expect(within(navigation).getByRole("link", { name: "Contact" })).toBeInTheDocument();
  });
});
