import { createFileRoute } from "@tanstack/react-router";
import { PrimitiveRegistry } from "@/components/venture/workspace";

export const Route = createFileRoute("/registry")({ component: PrimitiveRegistry });
