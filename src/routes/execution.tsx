import { createFileRoute } from "@tanstack/react-router";
import { ExecutionRoom } from "@/components/venture/workspace";

export const Route = createFileRoute("/execution")({ component: ExecutionRoom });
