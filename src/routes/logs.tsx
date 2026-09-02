import { createFileRoute } from "@tanstack/react-router";
import { JournalView } from "@/components/lab/journal-view";

export const Route = createFileRoute("/logs")({
  component: LogsPage,
});

function LogsPage() {
  return <JournalView />;
}
