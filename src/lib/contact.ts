export const CONTACT_REFERENCE_PATTERN = /^CTK-\d{6}$/;

export function isValidContactReference(value: string): boolean {
  return CONTACT_REFERENCE_PATTERN.test(value);
}

export function formatViews(views: number): string {
  if (views >= 1000) {
    return `${(views / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  }
  return String(views);
}
