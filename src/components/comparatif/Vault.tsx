import { useRef, useState } from "react";
import { Icon } from "./Icon";
import { VaultArt } from "./VaultArt";

const enc = new TextEncoder();
const dec = new TextDecoder();
const PLACEHOLDER = "— Le texte chiffré (base64 : sel ‖ IV ‖ ciphertext) apparaîtra ici —";
const WORDS = [
  "nebuleuse",
  "orbite",
  "coffre",
  "argon",
  "voltage",
  "shinrin",
  "braise",
  "aether",
  "meute",
  "sentinelle",
];
const TAG_BYTES = 16;

const b64enc = (bytes: Uint8Array): string => {
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s);
};
const b64dec = (str: string): Uint8Array<ArrayBuffer> => {
  const s = atob(str);
  const a = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i);
  return a;
};

async function deriveKey(pass: string, salt: Uint8Array<ArrayBuffer>) {
  const base = await crypto.subtle.importKey("raw", enc.encode(pass), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt, iterations: 120000, hash: "SHA-256" },
    base,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}

interface Status {
  msg: string;
  cls: "" | "ok" | "err";
}
const cryptoOK = typeof crypto !== "undefined" && !!crypto.subtle;
const READY: Status = {
  msg: "Prêt. Chiffrez, changez la passphrase, tentez de déchiffrer : l’échec est aussi une leçon.",
  cls: "",
};
const UNAVAILABLE: Status = {
  msg: "Démo indisponible hors contexte sécurisé (HTTPS) — le principe, lui, est bien réel dans l’app.",
  cls: "err",
};
const errMsg = (e: unknown) => (e instanceof Error ? e.message : String(e));

/** Démo pédagogique : PBKDF2-SHA-256 + AES-256-GCM via WebCrypto, 100 % dans le navigateur. */
function VaultDemo() {
  const [msg, setMsg] = useState("Mes fichiers ne regardent que moi.");
  const [pass, setPass] = useState("orbite-2026");
  const [out, setOut] = useState(PLACEHOLDER);
  const [flash, setFlash] = useState(false);
  const [status, setStatus] = useState<Status>(cryptoOK ? READY : UNAVAILABLE);
  const busy = useRef(false);
  const hasOutput = out !== PLACEHOLDER;

  const encrypt = async () => {
    if (busy.current || !cryptoOK) return;
    if (!msg || !pass) return setStatus({ msg: "Message et passphrase sont requis.", cls: "err" });
    busy.current = true;
    try {
      setStatus({ msg: "Dérivation de la clé (120 000 itérations)…", cls: "" });
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const key = await deriveKey(pass, salt);
      const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, enc.encode(msg)));
      const packed = new Uint8Array(salt.length + iv.length + ct.length);
      packed.set(salt, 0);
      packed.set(iv, 16);
      packed.set(ct, 28);
      setOut(b64enc(packed));
      setFlash(false);
      window.setTimeout(() => setFlash(true), 20);
      setStatus({
        msg: `Chiffré : AES-256-GCM · ${ct.length - TAG_BYTES} octets + tag d’authentification de ${TAG_BYTES} octets. Sans la passphrase, ce bloc ne veut rien dire.`,
        cls: "ok",
      });
    } catch (err) {
      setStatus({ msg: `Échec du chiffrement : ${errMsg(err)}`, cls: "err" });
    } finally {
      busy.current = false;
    }
  };

  const decrypt = async () => {
    if (busy.current || !cryptoOK) return;
    if (!hasOutput) return setStatus({ msg: "Rien à déchiffrer — chiffrez d’abord un message.", cls: "err" });
    busy.current = true;
    try {
      const packed = b64dec(out.trim());
      if (packed.length < 29) throw new Error("bloc trop court");
      const key = await deriveKey(pass, packed.slice(0, 16));
      const pt = await crypto.subtle.decrypt(
        { name: "AES-GCM", iv: packed.slice(16, 28) },
        key,
        packed.slice(28),
      );
      setMsg(dec.decode(pt));
      setStatus({ msg: "Déchiffrement authentifié et réussi — message restauré ci-dessus.", cls: "ok" });
    } catch {
      setStatus({
        msg: "Déchiffrement impossible : mauvaise passphrase ou bloc altéré. AES-GCM refuse tout octet modifié — c’est sa force.",
        cls: "err",
      });
    } finally {
      busy.current = false;
    }
  };

  const copy = async () => {
    if (!hasOutput) return setStatus({ msg: "Rien à copier pour l’instant.", cls: "err" });
    try {
      await navigator.clipboard.writeText(out);
      setStatus({ msg: "Bloc chiffré copié dans le presse-papiers.", cls: "ok" });
    } catch {
      const ta = document.createElement("textarea");
      ta.value = out;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        setStatus({ msg: "Bloc chiffré copié.", cls: "ok" });
      } catch {
        setStatus({ msg: "Copie impossible dans ce navigateur.", cls: "err" });
      }
      ta.remove();
    }
  };

  const dice = () => {
    const pick = () => WORDS[Math.floor(Math.random() * WORDS.length)];
    setPass(`${pick()}-${pick()}-${Math.floor(100 + Math.random() * 900)}`);
    setStatus({
      msg: "Nouvelle passphrase générée — retenez-la, sinon le message est perdu. Comme dans le vrai coffre.",
      cls: "",
    });
  };

  return (
    <div className="demo">
      <h4>
        <Icon n="lock" />
        Démo live — chiffrez un message
      </h4>
      <label htmlFor="cmp-demo-msg">Votre message secret</label>
      <textarea id="cmp-demo-msg" rows={2} value={msg} onChange={(e) => setMsg(e.target.value)} />
      <label htmlFor="cmp-demo-pass">Passphrase</label>
      <div className="passrow">
        <input
          type="text"
          id="cmp-demo-pass"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          autoComplete="off"
          spellCheck={false}
        />
        <button
          type="button"
          className="dice"
          onClick={dice}
          aria-label="Générer une passphrase aléatoire"
          title="Passphrase aléatoire"
        >
          <Icon n="dice" />
        </button>
      </div>
      <div className="demo-btns">
        <button type="button" className="cm-btn btn-amb btn-sm" onClick={encrypt} disabled={!cryptoOK}>
          <Icon n="lock" style={{ width: 14, height: 14 }} />
          Chiffrer
        </button>
        <button type="button" className="cm-btn btn-g btn-sm" onClick={decrypt} disabled={!cryptoOK}>
          <Icon n="eye" style={{ width: 14, height: 14 }} />
          Déchiffrer
        </button>
        <button type="button" className="cm-btn btn-g btn-sm" onClick={copy}>
          <Icon n="copy" style={{ width: 14, height: 14 }} />
          Copier
        </button>
      </div>
      <pre className={`demo-out${flash ? " flash" : ""}`} aria-live="polite">
        {out}
      </pre>
      <div className={`demo-status${status.cls ? ` ${status.cls}` : ""}`} role="status">
        <Icon
          n={status.cls === "ok" ? "check" : status.cls === "err" ? "warn" : "info"}
          style={{ width: 14, height: 14 }}
        />
        <span>{status.msg}</span>
      </div>
      <p className="demo-tech">
        DÉMO PÉDAGOGIQUE : PBKDF2-SHA-256 (120 000 ITÉRATIONS) + AES-256-GCM VIA WEBCRYPTO.
        <br />
        L'APPLICATION UTILISE ARGON2ID — PLUS RÉSISTANT AUX GPU. RIEN N'EST ENVOYÉ NULLE PART.
      </p>
    </div>
  );
}

export function Vault() {
  return (
    <section className="sec" id="coffre">
      <div className="container">
        <div className="vault-grid">
          <VaultArt />
          <div className="reveal d1">
            <div className="knum">04 — L'avantage exclusif</div>
            <h2 style={{ fontSize: "clamp(1.7rem,3vw,2.4rem)", marginBottom: 14 }}>
              Un coffre que <span style={{ color: "var(--amb)" }}>personne d'autre</span> ne propose.
            </h2>
            <p className="vault-p">
              Plex, Jellyfin, Emby et Kodi stockent vos fichiers <b>en clair</b>. AetherVault chiffre vidéos,
              galeries photo et bibliothèques de lecture en <b>AES-256-GCM</b>, dérive vos clés avec{" "}
              <b>Argon2id</b> et retire même le GPS de vos EXIF. Touchez la différence ci-dessous — le
              chiffrement s'exécute réellement dans votre navigateur.
            </p>
            <VaultDemo />
          </div>
        </div>
      </div>
    </section>
  );
}
