import { createFileRoute } from "@tanstack/react-router";
import { CommandCenter } from "@/components/venture/workspace";

export const Route = createFileRoute("/")({ component: CommandCenter });
