import { createFileRoute } from "@tanstack/react-router";
import { EvidenceMemory } from "@/components/venture/workspace";

export const Route = createFileRoute("/evidence")({ component: EvidenceMemory });
