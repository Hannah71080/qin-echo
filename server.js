const http = require('http');
const fs = require('fs');
const path = require('path');

const HERE = __dirname;
const ASSETS = path.resolve(HERE, '..', 'qin echo');
const PORT = 8787;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json',
  '.fbx': 'application/octet-stream',
  '.meta': 'text/plain',
  '.json': 'application/json'
};

function resolveFile(url) {
  let p = decodeURIComponent(url.split('?')[0]);
  if (p === '/' || p === '/index.html') return path.join(HERE, 'index.html');
  if (p.startsWith('/lib/')) return path.join(HERE, p.slice(1));
  if (p.startsWith('/qin echo/')) return path.join(ASSETS, p.slice('/qin echo/'.length));
  return path.join(HERE, p.slice(1));
}

http.createServer((req, res) => {
  const file = path.normalize(resolveFile(req.url));
  const allowed = [HERE, ASSETS].some(root => file.startsWith(root));
  if (!allowed) { res.writeHead(403); res.end('403'); return; }
  fs.stat(file, (err, stat) => {
    if (err || !stat.isFile()) { res.writeHead(404); res.end('404 Not Found'); return; }
    const ext = path.extname(file).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Content-Length': stat.size,
      'Cache-Control': ext === '.html' || ext === '.js' || ext === '.css' ? 'no-cache' : 'public, max-age=86400'
    });
    fs.createReadStream(file).pipe(res);
  });
}).listen(PORT, '127.0.0.1', () => {
  console.log('Qin exhibition preview: http://127.0.0.1:' + PORT + '/');
});