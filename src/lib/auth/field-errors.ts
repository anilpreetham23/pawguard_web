/**
 * Map backend 422 validation errors (FastAPI/Pydantic v2) onto form fields.
 *
 * The backend returns `detail: [{ loc, msg, type, ... }]`. The last string
 * segment of `loc` names the offending field — e.g. `loc: ["body", "email"]`
 * maps to the `email` field. A mapping table can translate backend field
 * names (snake_case) to frontend form names.
 */

import type { FieldValidationError } from "@/lib/api";

/**
 * Apply validation errors to form fields via a callback.
 *
 * @returns `true` when at least one error was mapped to a field.
 */
export function applyServerErrors(
  fieldErrors: FieldValidationError[] | undefined | null,
  setFieldError: (formField: string, message: string) => void,
  fieldMap: Record<string, string> = {}
): boolean {
  if (!fieldErrors || fieldErrors.length === 0) return false;

  let applied = false;
  for (const fieldError of fieldErrors) {
    const segments = fieldError.loc?.filter(
      (segment): segment is string => typeof segment === "string"
    );
    const serverField = segments?.length
      ? segments[segments.length - 1]
      : undefined;
    if (!serverField) continue;

    const formField = fieldMap[serverField] ?? serverField;
    setFieldError(formField, fieldError.msg);
    applied = true;
  }
  return applied;
}
