import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "../components/ServicePage";
import { diwaniyaService } from "../data/diwaniyaCleaning";
import { createSeoHead } from "../data/seo";

export const Route = createFileRoute("/ar_/diwaniya-cleaning")({
  head: () => createSeoHead("ar", diwaniyaService),
  component: () => <ServicePage lang="ar" service={diwaniyaService} />,
});
