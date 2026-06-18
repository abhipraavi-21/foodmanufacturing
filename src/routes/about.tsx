import { createFileRoute } from "@tanstack/react-router";
import AboutPage from "../components/pages/AboutPage";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us – FoodPack Industries" },
      { name: "description", content: "Manufacturer of food-grade packaging since 2009. Two production units, in-house moulding, printing and assembly." },
      { property: "og:title", content: "About FoodPack Industries" },
      { property: "og:description", content: "Trusted manufacturer of boxes, containers and trays for food businesses." },
    ],
  }),
  component: AboutPage,
});
