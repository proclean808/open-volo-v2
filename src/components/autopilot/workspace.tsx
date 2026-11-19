import { useMemo, useState } from "react";
import { useAutopilot, SAMPLES } from "@/lib/autopilot/store";
import { FACTORY_FILES, FACTORY_TREE } from "@/lib/autopilot/factory";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function AutopilotWorkspace() {
  const state = useAutopilot();
  const [factoryFile, setFactoryFile] = useState<string>(FACTORY_TREE[0]);
  const sourcePaths = useMemo(() => Object.keys(state.tree).sort(), [state.tree]);
  const adapterPaths = useMemo(() => Object.keys(state.plugins).sort(), [state.plugins]);
  const goldenPass = state.golden.length > 0 && state.golden.every((g) => g.pass);

  return (
    <main className="flex flex-col gap-6">
      <header>
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">PlatFormula.ONE</p>
        <h1 className="mt-2 text-3xl font-medium">Autopilot</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Read-only repository analysis, capability mapping, and adapter compilation.
          Target source files are never modified by the analyzer.
        </p>
      </header>

      <Card>
        <CardHeader><CardTitle>Source repository</CardTitle></CardHeader>
        <CardContent className="flex flex-col gap-3">
          <div className="flex flex-wrap gap-2">
            {SAMPLES.map((sample) => (
              <Button key={sample.id} type="button" variant="outline" disabled={state.running}
                onClick={() => void state.loadSample(sample.id)}>{sample.name}</Button>
            ))}
          </div>
          <label className="text-sm" htmlFor="autopilot-files">Import local source files</label>
          <input id="autopilot-files" type="file" multiple disabled={state.running}
            onChange={(event) => {
              const files = event.currentTarget.files;
              if (files?.length) void state.ingestList(files);
              event.currentTarget.value = "";
            }} />
          <div className="flex flex-wrap gap-2">
            <Button type="button" data-testid="analyze-readonly" disabled={state.running || sourcePaths.length === 0}
              onClick={() => void state.analyze()}>{state.running ? "Analyzing…" : "Analyze read-only"}</Button>
            <Button type="button" variant="outline" data-testid="run-goldens" disabled={state.running}
              onClick={() => void state.runGoldens()}>Run golden tests</Button>
            <Button type="button" variant="outline" disabled={state.running}
              onClick={state.clearTree}>Clear source</Button>
          </div>
          {state.error && <p role="alert" className="text-sm text-destructive">{state.error}</p>}
          <p className="text-xs text-muted-foreground">{sourcePaths.length} source files · {state.sourceName}</p>
          {sourcePaths.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {sourcePaths.map((path) => (
                <Button key={path} type="button" size="sm" variant={state.selectedSource === path ? "default" : "outline"}
                  onClick={() => state.setSelectedSource(path)}>{path}</Button>
              ))}
            </div>
          )}
          {state.selectedSource && state.tree[state.selectedSource] !== undefined && (
            <pre className="max-h-72 overflow-auto rounded-lg bg-secondary p-3 text-xs">{state.tree[state.selectedSource]}</pre>
          )}
        </CardContent>
      </Card>

      {state.map && (
        <Card>
          <CardHeader><CardTitle>Capability IR · {state.map.capabilities.length} capabilities</CardTitle></CardHeader>
          <CardContent className="flex flex-col gap-3">
            <p className="text-sm">Host mode: {state.map.host.mode} · Commands: {state.map.commands.length}</p>
            {state.map.capabilities.map((cap) => (
              <div key={cap.id} className="rounded-lg bg-secondary p-3 text-sm">
                <p className="font-medium">{cap.name}</p>
                <p className="text-xs text-muted-foreground">{cap.id} · {cap.approval} · {cap.source.file}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {state.receipt && (
        <pre id="autopilot-receipt" data-testid="autopilot-receipt"
          className="overflow-auto rounded-lg bg-secondary p-4 text-xs">
          {JSON.stringify(state.receipt, null, 2)}
        </pre>
      )}

      {state.golden.length > 0 && (
        <Card>
          <CardHeader><CardTitle>Golden tests · {goldenPass ? "PASS" : "FAIL"}</CardTitle></CardHeader>
          <CardContent className="flex flex-col gap-2">
            {state.golden.map((g) => (
              <p key={g.name} className="text-sm">{g.pass ? "PASS" : "FAIL"} · {g.name} · {g.detail}</p>
            ))}
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="adapters">
        <TabsList><TabsTrigger value="adapters">Generated adapters</TabsTrigger><TabsTrigger value="factory">Factory files</TabsTrigger></TabsList>
        <TabsContent value="adapters">
          <div className="flex flex-wrap gap-2">
            {adapterPaths.map((path) => (
              <Button key={path} type="button" size="sm" variant={state.selectedPlugin === path ? "default" : "outline"}
                onClick={() => state.setSelectedPlugin(path)}>{path}</Button>
            ))}
          </div>
          {state.selectedPlugin && state.plugins[state.selectedPlugin] !== undefined
            ? <pre className="mt-3 max-h-96 overflow-auto rounded-lg bg-secondary p-3 text-xs">{state.plugins[state.selectedPlugin]}</pre>
            : <p className="mt-3 text-sm text-muted-foreground">Analyze a source to generate adapters.</p>}
        </TabsContent>
        <TabsContent value="factory">
          <div className="flex flex-wrap gap-2">
            {FACTORY_TREE.map((path) => (
              <Button key={path} type="button" size="sm" variant={factoryFile === path ? "default" : "outline"}
                onClick={() => setFactoryFile(path)}>{path}</Button>
            ))}
          </div>
          <pre className="mt-3 max-h-96 overflow-auto rounded-lg bg-secondary p-3 text-xs">{FACTORY_FILES[factoryFile] ?? ""}</pre>
        </TabsContent>
      </Tabs>
    </main>
  );
}
