import type { AutomationScenario, AutomationStep } from "./types";

export function generatePlaywrightTest(scenario: AutomationScenario) {
  const steps = scenario.steps.map((step) => `  ${stepToPlaywright(step)}`).join("\n");

  return `import { test, expect } from "@playwright/test";

test("${scenario.name}", async ({ page }) => {
${steps}
});`;
}

function stepToPlaywright(step: AutomationStep) {
  switch (step.action) {
    case "goto":
      return `await page.goto("${step.target}");`;
    case "click":
      return `await page.getByRole("button", { name: "${escapeText(step.target)}" }).click();`;
    case "type":
      return `await page.getByLabel("${escapeText(step.target)}").fill("${escapeText(step.value ?? "")}");`;
    case "expect":
      return `await expect(page.getByText("${escapeText(step.target)}")).toBeVisible();`;
  }
}

function escapeText(value: string) {
  return value.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}
