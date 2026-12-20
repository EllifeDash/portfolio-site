import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import rehypeRaw from 'rehype-raw';
import { readFile } from 'node:fs/promises';

const SITE_DOMAIN = 'https://abdullahtayyab.dev';

// Read image dimensions from PNG / JPEG / WebP headers so content images
// get width/height attributes (prevents layout shift) without new deps.
function imageDimensions(buf) {
  // PNG: IHDR at offset 16
  if (buf.length > 24 && buf[0] === 0x89 && buf[1] === 0x50) {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }
  // JPEG: scan for SOF marker
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i < buf.length - 9) {
      if (buf[i] !== 0xff) { i++; continue; }
      const marker = buf[i + 1];
      if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
        return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
      }
      i += 2 + buf.readUInt16BE(i + 2);
    }
    return null;
  }
  // WebP: VP8X / VP8 / VP8L
  if (buf.length > 30 && buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') {
    const fourcc = buf.toString('ascii', 12, 16);
    if (fourcc === 'VP8X') {
      return {
        width: 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16)),
        height: 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16)),
      };
    }
    if (fourcc === 'VP8 ') {
      return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
    }
    if (fourcc === 'VP8L') {
      const b1 = buf[21], b2 = buf[22], b3 = buf[23], b4 = buf[24];
      return {
        width: 1 + (((b2 & 0x3f) << 8) | b1),
        height: 1 + (((b4 & 0x0f) << 10) | (b3 << 2) | ((b2 & 0xc0) >> 6)),
      };
    }
  }
  return null;
}

// Lazy-load, async-decode and dimension-tag content images below the fold.
function rehypeImageAttrs() {
  return async (tree) => {
    const walk = async (node) => {
      if (node.type === 'element' && node.tagName === 'img') {
        const props = node.properties || (node.properties = {});
        if (!props.loading) props.loading = 'lazy';
        if (!props.decoding) props.decoding = 'async';
        const src = typeof props.src === 'string' ? props.src.split(/[?#]/)[0] : '';
        if ((!props.width || !props.height) && src.startsWith('/') && !src.startsWith('//')) {
          try {
            const buf = await readFile(new URL(`./public${src}`, import.meta.url));
            const dim = imageDimensions(buf);
            if (dim) {
              props.width = dim.width;
              props.height = dim.height;
            }
          } catch {
            // image not found in public/ — leave attributes off
          }
        }
      }
      if (Array.isArray(node.children)) {
        await Promise.all(node.children.map(walk));
      }
    };
    await walk(tree);
  };
}

// Assign per-path sitemap priorities: home highest, main sections next,
// deep content (blog posts / project case studies) lowest.
function priorityFor(url) {
  const path = url.replace(SITE_DOMAIN, '');
  if (path === '' || path === '/') return 1.0;
  if (/^\/(about|experience|projects|blog|connect|now)\/?$/.test(path)) return 0.8;
  return 0.6;
}

// Deploy target: Netlify or Vercel (static). Decap CMS uses GitHub backend.
export default defineConfig({
  site: SITE_DOMAIN,
  integrations: [
    sitemap({
      changefreq: 'weekly',
      priority: 0.7,
      filter: (page) => !page.includes('/admin') && !page.includes('/one-view'),
      // (cms-extension is unpublished and redirected — not in the collection or sitemap)
      serialize: (item) => ({
        ...item,
        priority: priorityFor(item.url),
        changefreq: 'weekly',
      }),
    }),
    mdx(),
  ],
  redirects: {
    // CMS extension is not published (no permission): keep the old URL alive
    // without serving the case study. Excluded from the sitemap by not being a page.
    '/projects/cms-extension': '/projects/',
  },
  markdown: {
    rehypePlugins: [rehypeRaw, rehypeImageAttrs],
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      wrap: true,
    },
  },
});
