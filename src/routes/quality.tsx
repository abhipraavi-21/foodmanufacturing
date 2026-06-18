import { createFileRoute } from "@tanstack/react-router";
import QualityPage from "../components/pages/QualityPage";

export const Route = createFileRoute("/quality")({
  head: () => ({
    meta: [
      { title: "Quality & Safety – Food-Grade Packaging Standards" },
      { name: "description", content: "Food-grade materials, hygiene standards, batch testing, durability and eco-friendly options. Compliance you can verify." },
      { property: "og:title", content: "Quality & Safety" },
      { property: "og:description", content: "Food safety is a process, not a promise." },
    ],
  }),
  component: QualityPage,
});
