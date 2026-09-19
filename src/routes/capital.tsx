import { createFileRoute } from "@tanstack/react-router";
import { CapitalPrograms } from "@/components/venture/workspace";

export const Route = createFileRoute("/capital")({ component: CapitalPrograms });
