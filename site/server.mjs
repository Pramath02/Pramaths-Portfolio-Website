// Zero-dependency static server for the local animejs.com recreation.
// Usage: node server.mjs   (serves this folder's contents at http://localhost:8080)
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, sep, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 8080;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

// Map a request path to an existing file inside ROOT.
async function findFile(pathname) {
  let path;
  try {
    path = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  const noSlash = path.replace(/\/+$/, '') || '/';
  const candidates = [
    noSlash,               // exact file (e.g. /assets/css/styles.css, /sponsors/github-sponsors)
    noSlash + '.html',     // extensionless page -> /documentation -> documentation.html
    noSlash + '/index.html', // directory index
  ];
  for (const candidate of candidates) {
    const abs = normalize(join(ROOT, candidate));
    // Prevent path traversal outside ROOT.
    if (abs !== ROOT && !abs.startsWith(ROOT + sep)) {
      continue;
    }
    try {
      const info = await stat(abs);
      if (info.isFile()) {
        return abs;
      }
    } catch {
      // keep looking
    }
  }
  return null;
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const file = await findFile(url.pathname);
  if (!file) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('404 Not Found');
    return;
  }
  try {
    const data = await readFile(file);
    res.writeHead(200, {
      'Content-Type': MIME[extname(file).toLowerCase()] || 'application/octet-stream',
      'Content-Length': data.length,
      'Cache-Control': 'no-cache',
    });
    res.end(data);
  } catch {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('500 Internal Server Error');
  }
});

server.listen(PORT, () => {
  console.log(`Anime.js local site running at http://localhost:${PORT}`);
  console.log(`Serving: ${ROOT}`);
});
