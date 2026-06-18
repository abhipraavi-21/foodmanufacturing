import { createFileRoute } from "@tanstack/react-router";
import ProcessPage from "../components/pages/ProcessPage";

export const Route = createFileRoute("/process")({
  head: () => ({
    meta: [
      { title: "Manufacturing Process – FoodPack Industries" },
      { name: "description", content: "Our 5-stage manufacturing process: raw material selection, design & moulding, production, quality checking, packing & dispatch." },
      { property: "og:title", content: "Our Manufacturing Process" },
      { property: "og:description", content: "How we turn raw material into dependable food packaging." },
    ],
  }),
  component: ProcessPage,
});
