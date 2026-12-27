import { useEffect, useState, type JSX } from "react";
import { ANDROID_REPO, ANDROID_VERSION, APP_VERSION, REPO } from "../config";
import {
  detectOS,
  fetchLatestAndroidRelease,
  fetchLatestRelease,
  pickAndroidApk,
  pickAsset,
  type LatestRelease,
  type OS,
} from "../lib/releases";
import { WindowsIcon, AppleIcon, LinuxIcon, AndroidIcon } from "./OsIcons";

const ITEMS: { key: OS; icon: (s: number) => JSX.Element; label: string; sub: string }[] = [
  { key: "win", icon: (s) => <WindowsIcon size={s} />, label: "Windows", sub: "10 / 11 — .exe" },
  { key: "linux", icon: (s: number) => <LinuxIcon size={s} />, label: "Linux", sub: ".AppImage / .deb" },
  { key: "mac", icon: (s: number) => <AppleIcon size={s} />, label: "macOS", sub: "Intel & Apple Silicon" },
];

export default function DownloadButtons() {
  const [release, setRelease] = useState<LatestRelease | null>(null);
  const [androidRelease, setAndroidRelease] = useState<LatestRelease | null>(null);
  const os = detectOS();

  useEffect(() => {
    fetchLatestRelease().then(setRelease);
    fetchLatestAndroidRelease().then(setAndroidRelease);
  }, []);

  const androidApk = androidRelease ? pickAndroidApk(androidRelease.assets) : null;
  const androidHref =
    androidApk?.url || `https://github.com/${ANDROID_REPO}/releases/latest`;
  const androidTag = androidRelease?.tag || `v${ANDROID_VERSION}`;

  return (
    <>
      <div className="hero__dl">
        {ITEMS.map((it) => {
          const href =
            (release && pickAsset(release.assets, it.key)) ||
            `https://github.com/${REPO}/releases/latest`;
          return (
            <a
              key={it.key}
              className={`btn btn--os ${it.key === os ? "btn--primary recommended" : ""}`}
              href={href}
              target="_blank"
              rel="noreferrer"
            >
              <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                {it.icon(16)} {it.label}
              </span>
              <small>{it.sub}</small>
              {it.key === os && <span className="rec">recommandé pour vous</span>}
            </a>
          );
        })}
        <a
          className="btn btn--os btn--android"
          href={androidHref}
          target="_blank"
          rel="noreferrer"
        >
          <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <AndroidIcon size={16} /> Android (Diffusion)
          </span>
          <small>Android 7.0+ — .apk ({androidTag})</small>
          <span className="rec" style={{ color: "#3ddc84" }}>compagnon TV &amp; mobile</span>
        </a>
      </div>
      <div className="hero__meta">
        Desktop : <b>{release?.tag || `v${APP_VERSION}`}</b> ·{" "}
        <a
          href={release?.html_url || `https://github.com/${REPO}/releases`}
          target="_blank"
          rel="noreferrer"
          style={{ color: "var(--accent-2)" }}
        >
          notes de version →
        </a>
        {" · "}
        Android Diffusion : <b>{androidTag}</b> ·{" "}
        <a
          href={androidRelease?.html_url || `https://github.com/${ANDROID_REPO}/releases`}
          target="_blank"
          rel="noreferrer"
          style={{ color: "#3ddc84" }}
        >
          voir l&apos;APK →
        </a>
      </div>
    </>
  );
}
