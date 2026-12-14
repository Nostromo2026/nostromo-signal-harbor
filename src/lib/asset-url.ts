// Asset paths are served by Lovable, not by an external deployment's origin.
const assetOrigin = "https://nostromo-signal-harbor.lovable.app";

export function assetUrl(path: string): string {
  return path.startsWith("/__l5e/assets-v1/") ? new URL(path, assetOrigin).href : path;
}