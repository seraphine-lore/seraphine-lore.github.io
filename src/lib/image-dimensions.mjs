// Intrinsic dimensions are resolved at build time, not by browser JavaScript.
import { resolve, relative, isAbsolute, sep } from 'node:path';
import sharp from 'sharp';

const dimensionsCache = new Map();

export async function publicImageDimensions(publicPath, root = resolve(process.cwd(), 'public')) {
  if (typeof publicPath !== 'string' || !publicPath || /^[a-z][a-z\d+.-]*:/i.test(publicPath) || publicPath.startsWith('//')) return {};
  const path = resolve(root, publicPath.replace(/^\/+/, ''));
  const withinRoot = relative(root, path);
  if (!withinRoot || withinRoot === '..' || withinRoot.startsWith('..' + sep) || isAbsolute(withinRoot)) return {};
  if (!dimensionsCache.has(path)) {
    dimensionsCache.set(path, (async () => {
      try {
        const metadata = await sharp(path).metadata();
        const { width, height } = metadata.autoOrient ?? metadata;
        return Number.isInteger(width) && width > 0 && Number.isInteger(height) && height > 0 ? { width, height } : {};
      } catch {
        // Optional historical exhibits retain their existing missing-image behaviour.
        return {};
      }
    })());
  }
  return dimensionsCache.get(path);
}
