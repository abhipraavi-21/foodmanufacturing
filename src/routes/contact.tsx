import { createFileRoute } from "@tanstack/react-router";
import ContactPage from "../components/pages/ContactPage";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us – Get a Packaging Quote" },
      { name: "description", content: "Request samples, pricing and lead times. Our team responds within 24 hours. WhatsApp, phone and email enquiries welcome." },
      { property: "og:title", content: "Contact FoodPack Industries" },
      { property: "og:description", content: "Send your packaging enquiry — we'll respond within 24 hours." },
    ],
  }),
  component: ContactPage,
});
