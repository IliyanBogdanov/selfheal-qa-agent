import { expect, test } from "@playwright/test";

test("adds a task", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("New task").fill("write tests");
  await page.getByRole("button", { name: "Add" }).click();
  await expect(page.getByRole("list", { name: "Tasks" }).getByRole("listitem")).toHaveText("write tests");
  await expect(page.getByTestId("count")).toHaveText("1 open");
});
