/** Public file URL. Respects Vite `base` so GitHub Pages (`/adorno/`) and the preview (`/`) both work. */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL || "/";
  return `${base}${path.replace(/^\//, "")}`;
}
