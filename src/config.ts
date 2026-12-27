/** Dépôts GitHub officiels */
export const REPO = "spectglak-ui/aethervault-media";
export const ANDROID_REPO = "spectglak-ui/aethervault-diffusion-android";
export const APP_VERSION = "0.9.1";
export const ANDROID_VERSION = "1.1.1";
export const SITE_NAME = "AetherVault Media";
export const TAGLINE = "Votre médiathèque. Votre univers.";
/** Vidéo promotionnelle : "file" (auto-hébergée) ou "youtube" (id de la vidéo). */
export const PROMO_VIDEO:
  | { type: "youtube"; id: string; poster?: string }
  | { type: "file"; src: string; poster?: string } = {
  type: "file",
  src: `${import.meta.env.BASE_URL}video/promo-v1.mp4`,
  poster: `${import.meta.env.BASE_URL}video/poster.jpg`,
};