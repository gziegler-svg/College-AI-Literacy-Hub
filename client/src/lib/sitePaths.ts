export function siteAsset(path: string): string {
  if (/^(?:https?:|data:|blob:|mailto:|tel:)/i.test(path)) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
}
