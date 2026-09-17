/**
 * Headers Playwright must send against Vercel Deployment Protection.
 * Secret lives in VERCEL_AUTOMATION_BYPASS_SECRET — never commit it.
 */
export function vercelAutomationHeaders(
  secret = process.env.VERCEL_AUTOMATION_BYPASS_SECRET,
  options?: { iframe?: boolean },
): Record<string, string> {
  const headers: Record<string, string> = {
    "x-vercel-skip-toolbar": "1",
  };

  if (secret) {
    headers["x-vercel-protection-bypass"] = secret;
    headers["x-vercel-set-bypass-cookie"] = options?.iframe
      ? "samesitenone"
      : "true";
  }

  return headers;
}

export function isVercelHost(url: string | undefined): boolean {
  if (!url) return false;
  try {
    return new URL(url).hostname.endsWith(".vercel.app");
  } catch {
    return url.includes("vercel.app");
  }
}
