import { createFileRoute } from "@tanstack/react-router";
import HomePage from "../components/pages/HomePage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Food Manufacturing Units – Boxes, Containers & Packaging Solutions" },
      { name: "description", content: "Manufacturer & supplier of food-grade boxes, containers, meal trays, bakery boxes, takeaway and custom packaging. ISO compliant, bulk capacity." },
      { property: "og:title", content: "Food Manufacturing Units – Boxes, Containers & Packaging Solutions" },
      { property: "og:description", content: "Food-grade, durable & custom packaging manufactured in our own units. Bulk supply across India." },
    ],
  }),
  component: HomePage,
});
