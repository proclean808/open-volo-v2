import { createFileRoute } from "@tanstack/react-router";
import { AutopilotWorkspace } from "@/components/autopilot/workspace";

export const Route = createFileRoute("/autopilot")({
  component: AutopilotPage,
});

function AutopilotPage() {
  return <AutopilotWorkspace />;
}
