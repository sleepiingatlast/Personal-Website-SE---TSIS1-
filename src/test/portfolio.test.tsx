import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Portfolio } from "@/components/portfolio";
import { socialLinks } from "@/lib/portfolio-content";

beforeEach(() => {
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe() {}
      disconnect() {}
    },
  );
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("Portfolio language and navigation rules", () => {
  it.each([
    ["KK", "kk"],
    ["RU", "ru"],
    ["EN", "en"],
  ])("sets the HTML language to %s", (button, lang) => {
    render(<Portfolio />);
    fireEvent.click(screen.getByRole("button", { name: button }));
    expect(document.documentElement.lang).toBe(lang);
    expect(screen.getByRole("button", { name: button }).getAttribute("aria-pressed")).toBe("true");
  });
  it("keeps the contact navigation context when switching languages", () => {
    render(<Portfolio />);
    const contact = document.querySelector<HTMLAnchorElement>('nav a[href="#contact"]');
    if (!contact) throw new Error("Contact navigation is missing");
    fireEvent.click(contact);
    fireEvent.click(screen.getByRole("button", { name: "KK" }));
    expect(contact.getAttribute("aria-current")).toBe("location");
    expect(contact.getAttribute("href")).toBe("#contact");
  });
  it("uses the supplied public GitHub address", () => {
    expect(socialLinks.github).toBe("https://github.com/sleepiingatlast");
  });
  it("uses the supplied Outlook email address", () => {
    expect(socialLinks.email).toBe("mailto:s_kelgenbayeva@kbtu.kz");
  });
});
