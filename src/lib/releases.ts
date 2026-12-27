import { ANDROID_REPO, REPO } from "../config";

export interface ReleaseAsset { name: string; url: string; size?: number; }
export interface LatestRelease { tag: string; html_url: string; assets: ReleaseAsset[]; }

async function fetchRepoLatest(repo: string): Promise<LatestRelease | null> {
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`);
    if (!res.ok) return null;
    const j = await res.json();
    return {
      tag: j.tag_name ?? "",
      html_url: j.html_url ?? "",
      assets: (j.assets ?? []).map((a: any) => ({
        name: a.name,
        url: a.browser_download_url,
        size: typeof a.size === "number" ? a.size : undefined,
      })),
    };
  } catch {
    return null;
  }
}

/** Dernière release GitHub Desktop — les boutons pointent toujours vers le bon installateur. */
export async function fetchLatestRelease(): Promise<LatestRelease | null> {
  return fetchRepoLatest(REPO);
}

/** Dernière release GitHub de l'application compagnon AetherVault Diffusion Android. */
export async function fetchLatestAndroidRelease(): Promise<LatestRelease | null> {
  return fetchRepoLatest(ANDROID_REPO);
}

export type OS = "win" | "linux" | "mac";

export function detectOS(): OS {
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes("mac")) return "mac";
  if (ua.includes("linux")) return "linux";
  return "win";
}

export function pickAsset(assets: ReleaseAsset[], os: OS): string | null {
  const re: Record<OS, RegExp> = {
    win: /\.(exe|msi)$/i,
    linux: /\.(appimage|deb)$/i,
    mac: /\.dmg$/i,
  };
  return assets.find((a) => re[os].test(a.name))?.url ?? null;
}

export function pickAndroidApk(assets: ReleaseAsset[]): ReleaseAsset | null {
  return assets.find((a) => /\.apk$/i.test(a.name)) ?? null;
}