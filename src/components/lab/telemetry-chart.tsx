import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { AgentNode } from "@/lib/domain";

export function TelemetryChart({ node }: { node: AgentNode }) {
  const data = node.telemetry.cpuHistory.map((cpu, i) => ({
    i,
    cpu,
    intents: node.telemetry.intentHistory[i] ?? 0,
  }));

  return (
    <div className="h-48 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <XAxis dataKey="i" hide />
          <YAxis hide domain={[0, 80]} />
          <Tooltip
            contentStyle={{
              background: "#161618",
              border: "1px solid #2a2a30",
              borderRadius: 8,
              fontSize: 12,
              color: "#ececef",
            }}
            labelFormatter={(v) => `sample ${v}`}
          />
          <Line
            type="monotone"
            dataKey="cpu"
            stroke="#c5cdd4"
            strokeWidth={1.5}
            dot={false}
            isAnimationActive={false}
          />
          <Line
            type="monotone"
            dataKey="intents"
            stroke="#8fad96"
            strokeWidth={1.5}
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
