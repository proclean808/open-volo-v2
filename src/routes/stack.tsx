import { createFileRoute } from "@tanstack/react-router";
import { StackCompiler } from "@/components/venture/workspace";

export const Route = createFileRoute("/stack")({ component: StackCompiler });
