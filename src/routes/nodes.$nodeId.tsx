import { useEffect } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { useLab } from "@/lib/store";
import { NodeInspector } from "@/components/lab/node-inspector";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/nodes/$nodeId")({
  component: NodePage,
});

function NodePage() {
  const { nodeId } = Route.useParams();
  const node = useLab((s) => s.nodes.find((n) => n.id === nodeId));
  const selectNode = useLab((s) => s.selectNode);

  useEffect(() => {
    selectNode(nodeId);
  }, [nodeId, selectNode]);

  if (!node) {
    return (
      <div className="flex flex-col items-start gap-3 py-16">
        <h1 className="text-xl font-medium">Node not found</h1>
        <p className="text-sm text-muted-foreground">No agent is enrolled under {nodeId}.</p>
        <Button asChild variant="outline">
          <Link to="/">Back to command</Link>
        </Button>
      </div>
    );
  }

  return <NodeInspector node={node} />;
}
