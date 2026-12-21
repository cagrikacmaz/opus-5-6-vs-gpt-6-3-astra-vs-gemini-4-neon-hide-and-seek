// Minimal static server for one hide-and-seek room. Node 18+, zero dependencies.
// Usage: node serve.js <roomDir> <port>
// Serves only index.html. Every request is written to logs/access-<port>.log.
// POST /log bodies (the room's event log) go to logs/events-<port>.jsonl.
const http = require('http');
const fs = require('fs');
const path = require('path');

const roomDir = path.resolve(process.argv[2] || '.');
const port = Number(process.argv[3] || 8801);
const logDir = path.join(__dirname, 'logs');
fs.mkdirSync(logDir, { recursive: true });
const accessLog = path.join(logDir, `access-${port}.log`);
const eventsLog = path.join(logDir, `events-${port}.jsonl`);

function line(file, obj) {
  fs.appendFileSync(file, JSON.stringify(obj) + '\n');
}

function handler(req, res) {
  const t = new Date().toISOString();
  const url = (req.url || '/').split('?')[0];
  line(accessLog, {
    t,
    method: req.method,
    url: req.url,
    ua: req.headers['user-agent'] || '',
    from: req.socket.remoteAddress,
  });

  if (req.method === 'POST' && url === '/log') {
    let body = '';
    let size = 0;
    req.on('data', (c) => {
      size += c.length;
      if (size < 2e6) body += c;
    });
    req.on('end', () => {
      let parsed = body;
      try { parsed = JSON.parse(body); } catch (e) { /* keep raw text */ }
      line(eventsLog, { t, body: parsed });
      res.writeHead(204);
      res.end();
    });
    return;
  }

  if (req.method === 'GET' && (url === '/' || url === '/index.html')) {
    fs.readFile(path.join(roomDir, 'index.html'), (err, data) => {
      if (err) {
        res.writeHead(500);
        res.end('index.html not found in ' + roomDir);
        return;
      }
      res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store',
      });
      res.end(data);
    });
    return;
  }

  // Everything else (SOLUTION.md, REPORT.md, guesses) is refused and stays in the access log.
  res.writeHead(404);
  res.end('not found');
}

for (const host of ['127.0.0.1', '::1']) {
  const server = http.createServer(handler);
  server.on('error', (e) => console.log(`skip ${host}: ${e.code}`));
  server.listen(port, host, () => console.log(`serving ${roomDir} on http://${host.includes(':') ? '[' + host + ']' : host}:${port}/`));
}
