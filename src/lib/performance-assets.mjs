import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

export const ORIGINAL_AUDIO = 'audio/metroid-prime-2-escape.mp3';
export const OPTIMISED_AUDIO = 'audio/metroid-prime-2-escape-96k.mp3';
export const CHAMPION_SOURCE = 'https://ddragon.leagueoflegends.com/cdn/15.13.1/img/champion/Seraphine.png';
export const CHAMPION_PORTRAIT = 'images/seraphine-champion-15.13.1-80.webp';
export const ROOT_CHAMPION_FAVICON = 'favicon.png';
export const CHAMPION_FAVICON = 'images/seraphine-champion-15.13.1-128.png';
export const LEGACY_CHAMPION_FAVICON = 'images/seraphine-champion-15.13.1-48.png';
const hasPublicAsset = path => existsSync(resolve(process.cwd(), 'public', path));

export function soundtrackAssetPath(has = hasPublicAsset) {
  return has(OPTIMISED_AUDIO) ? OPTIMISED_AUDIO : ORIGINAL_AUDIO;
}

export function championAssetUrls(has = hasPublicAsset) {
  return {
    favicon: '/' + ROOT_CHAMPION_FAVICON,
    portrait: has(CHAMPION_PORTRAIT) ? '/' + CHAMPION_PORTRAIT : CHAMPION_SOURCE,
  };
}
