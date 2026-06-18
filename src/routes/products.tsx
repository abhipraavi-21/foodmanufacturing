import { createFileRoute } from "@tanstack/react-router";
import ProductsPage from "../components/pages/ProductsPage";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products – Food Boxes, Containers, Trays & Custom Packaging" },
      { name: "description", content: "Browse our food packaging range — boxes, plastic containers, meal trays, bakery boxes, takeaway tubs, disposable & custom packaging." },
      { property: "og:title", content: "Food Packaging Products" },
      { property: "og:description", content: "Full range of food-grade packaging manufactured in-house." },
    ],
  }),
  component: ProductsPage,
});
