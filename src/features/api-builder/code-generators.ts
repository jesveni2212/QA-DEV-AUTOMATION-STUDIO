import type { ApiBuilderState, CodeTarget } from "./types";
import { normalizeRoute } from "./validation";

type GenerateCodeInput = ApiBuilderState & {
  formattedJson: string;
};

export function generateApiCode(input: GenerateCodeInput) {
  const route = normalizeRoute(input.route);

  const generators: Record<CodeTarget, () => string> = {
    fetch: () => generateFetchSnippet(input, route),
    curl: () => generateCurlSnippet(input, route),
    next: () => generateNextRouteHandler(input),
  };

  return generators[input.codeTarget]();
}

function generateFetchSnippet(input: GenerateCodeInput, route: string) {
  const options =
    input.method === "POST"
      ? `, {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify(${input.formattedJson.replace(/\n/g, "\n  ")})
}`
      : "";

  return `const response = await fetch("${route}"${options});
const data = await response.json();

console.log(data);`;
}

function generateCurlSnippet(input: GenerateCodeInput, route: string) {
  if (input.method === "GET") {
    return `curl -X GET "https://example.com${route}" \\
  -H "Accept: application/json"`;
  }

  return `curl -X POST "https://example.com${route}" \\
  -H "Content-Type: application/json" \\
  -d '${compactJson(input.formattedJson)}'`;
}

function generateNextRouteHandler(input: GenerateCodeInput) {
  const method = input.method;

  return `import { NextResponse } from "next/server";

export async function ${method}() {
  return NextResponse.json(${input.formattedJson});
}`;
}

function compactJson(value: string) {
  return JSON.stringify(JSON.parse(value));
}
