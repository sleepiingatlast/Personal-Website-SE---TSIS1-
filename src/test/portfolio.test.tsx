import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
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

  it("distinguishes current university education from completed school", () => {
    render(<Portfolio />);
    expect(screen.getByText("Current · 3rd-year undergraduate")).toBeVisible();
    expect(screen.getByText("Completed · High school")).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "KK" }));
    expect(screen.getByText("Қазіргі · 3-курс, бакалавриат")).toBeVisible();
    expect(screen.getByText("Аяқталған · Орта мектеп")).toBeVisible();
  });

  it("includes experience navigation and both supplied start dates", () => {
    render(<Portfolio />);
    expect(document.querySelector('nav a[href="#experience"]')).not.toBeNull();
    expect(screen.getByText("November 2024 — Present")).toBeVisible();
    expect(screen.getByText("November 2026 — Present")).toBeVisible();
  });

  it("opens the two supplied project links safely in a new tab", () => {
    render(<Portfolio />);
    const urls = [
      "https://github.com/sabinaibragimova23/mini-taxi-almaty/commits/main/",
      "https://bolt.new/p/71828991",
    ];
    for (const url of urls) {
      const matchingLink = document.querySelector<HTMLAnchorElement>(`a[href="${url}"]`);
      expect(matchingLink).not.toBeNull();
      expect(matchingLink?.target).toBe("_blank");
      expect(matchingLink?.rel).toBe("noopener noreferrer");
    }
  });

  it("filters projects by subject and preserves the active filter across languages", () => {
    render(<Portfolio />);
    const projects = document.getElementById("projects");
    if (!projects) throw new Error("Projects section is missing");
    expect(within(projects).getAllByRole("article")).toHaveLength(3);

    fireEvent.click(screen.getByRole("button", { name: "Software Engineering" }));
    expect(within(projects).getAllByRole("article")).toHaveLength(1);
    expect(screen.getByText("University Campus System")).toBeVisible();
    expect(screen.queryByText("Mini Taxi Almaty")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "KK" }));
    expect(
      screen.getByRole("button", { name: "Бағдарламалық инженерия" }),
    ).toHaveAttribute("aria-pressed", "true");
    expect(within(projects).getAllByRole("article")).toHaveLength(1);
  });

  it("expands the favorite books list", () => {
    render(<Portfolio />);
    const books = document.querySelector("details.favorite-books");
    if (!books) throw new Error("Favorite books are missing");
    expect(books).not.toHaveAttribute("open");
    fireEvent.click(screen.getByText("Favorite books"));
    expect(books).toHaveAttribute("open");
    expect(screen.getByText("The Day Lasts More Than a Hundred Years")).toBeVisible();
  });
});
