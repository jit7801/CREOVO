/** Normalize URL parameters before using them for preview filtering. */
export type SearchValues = Record<string, string | string[] | undefined>;

export function readParam(params: SearchValues, key: string, maxLength = 120): string {
  const value = params[key];
  return (Array.isArray(value) ? value[0] : value ?? "").trim().slice(0, maxLength);
}
