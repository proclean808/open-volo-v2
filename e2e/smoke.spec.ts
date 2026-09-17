import { expect, test } from "@playwright/test";

test("preview is reachable and is not the Vercel login wall", async ({
  page,
}) => {
  const response = await page.goto("/", { waitUntil: "domcontentloaded" });
  expect(response, "navigation should return a response").toBeTruthy();
  expect(response!.status()).toBeLessThan(400);

  await expect(page.locator("body")).toBeVisible();
  await expect(page.getByRole("heading", { name: /log in to vercel/i })).toHaveCount(
    0,
  );
});
