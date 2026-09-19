import { createFileRoute, Navigate } from "@tanstack/react-router";
import { GROK_PROVIDERS, authEnabled, signIn } from "@/lib/auth/client";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/login")({ component: Login });

function Login() {
  const { user, isPending } = useCurrentUserState();
  if (isPending) return <p className="text-sm text-muted-foreground">Resolving session…</p>;
  if (user) return <Navigate to="/" />;

  return (
    <div className="mx-auto grid min-h-[70dvh] max-w-md place-items-center">
      <Card className="w-full">
        <CardHeader>
          <p className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
            PlatFormula.ONE
          </p>
          <CardTitle>Founder sign in</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <p className="text-sm text-muted-foreground">
            Access the venture control plane and per-user operating context.
          </p>
          {authEnabled ? (
            GROK_PROVIDERS.map((provider) => (
              <Button
                key={provider.providerId}
                type="button"
                onClick={() => signIn(provider.providerId, { callbackURL: "/" })}
              >
                Continue with {provider.label}
              </Button>
            ))
          ) : (
            <p className="text-sm text-muted-foreground">
              Authentication is disabled for this environment; the existing dev-user fallback applies.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
