import { createFileRoute } from "@tanstack/react-router";
import { PhoneclawLab } from "@/components/lab/phoneclaw-lab";

export const Route = createFileRoute("/phoneclaw")({
  component: PhoneclawPage,
});

function PhoneclawPage() {
  return <PhoneclawLab />;
}
