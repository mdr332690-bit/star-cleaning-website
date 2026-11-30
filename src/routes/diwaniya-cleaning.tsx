import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "../components/ServicePage";
import { diwaniyaService } from "../data/diwaniyaCleaning";
import { createSeoHead } from "../data/seo";

export const Route = createFileRoute("/diwaniya-cleaning")({
  head: () => createSeoHead("en", diwaniyaService),
  component: () => <ServicePage lang="en" service={diwaniyaService} />,
});
