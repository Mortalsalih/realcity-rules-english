import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  beforeLoad: () => {
    throw redirect({ to: "/rules/$module", params: { module: "general" } });
  },
  component: () => null,
});
