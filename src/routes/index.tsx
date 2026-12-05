import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "@/components/portfolio";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kelgenbayeva Sandugash — Student & Aspiring Data Analyst" },
      {
        name: "description",
        content:
          "Explore the education, academic projects, and interests of Kelgenbayeva Sandugash, a third-year Information Systems student at KBTU in Almaty.",
      },
      { property: "og:title", content: "Kelgenbayeva Sandugash — Personal Portfolio" },
      {
        property: "og:description",
        content:
          "Information Systems at KBTU. Academic projects, creative interests, and a future in data analysis. Available in Kazakh, Russian, and English.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});
