import type { JsonValidationResult } from "./types";

export function validateJson(value: string): JsonValidationResult {
  try {
    const parsed = JSON.parse(value) as unknown;

    return {
      valid: true,
      parsed,
      formatted: JSON.stringify(parsed, null, 2),
    };
  } catch (error) {
    return {
      valid: false,
      message: error instanceof Error ? error.message : "Invalid JSON",
    };
  }
}

export function normalizeRoute(route: string) {
  const trimmed = route.trim();

  if (!trimmed) {
    return "/api/example";
  }

  return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}
