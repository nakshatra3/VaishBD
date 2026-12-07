/** Turns a path from birthdayContent.ts into a URL that works locally and on Vercel. */
export function asset(path: string): string {
  if (/^(https?:|data:|blob:|\/)/.test(path)) return path
  return import.meta.env.BASE_URL + path
}
