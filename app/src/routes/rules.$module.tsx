import { createFileRoute } from "@tanstack/react-router";
import { RulesPage } from "@/components/rules-page";

export const Route = createFileRoute("/rules/$module")({
  component: RulesModuleRoute,
});

function RulesModuleRoute() {
  const { module } = Route.useParams();
  return <RulesPage slug={module} />;
}
