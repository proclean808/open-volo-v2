import { createFileRoute } from "@tanstack/react-router";
import { VentureBlueprint } from "@/components/venture/workspace";

export const Route = createFileRoute("/blueprint")({ component: VentureBlueprint });
