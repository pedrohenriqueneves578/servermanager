const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data.json');
const ADMIN_PASS = process.env.ADMIN_PASSWORD || 'admin123';

// Init data file
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify({
    'server-mov': [], 'tuan': [], 'hostinger': [],
    warn_days: 3, last_updated: new Date().toISOString()
  }));
}

function readData() {
  try { return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')); }
  catch(e) { return { 'server-mov': [], 'tuan': [], 'hostinger': [], warn_days: 3 }; }
}
function writeData(d) {
  d.last_updated = new Date().toISOString();
  fs.writeFileSync(DATA_FILE, JSON.stringify(d, null, 2));
}

function parseBody(req) {
  return new Promise((res, rej) => {
    let body = '';
    req.on('data', c => body += c);
    req.on('end', () => { try { res(JSON.parse(body || '{}')); } catch(e) { res({}); } });
    req.on('error', rej);
  });
}

function cors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization');
}

function json(res, data, code=200) {
  cors(res);
  res.writeHead(code, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

function checkAuth(req) {
  const auth = req.headers['authorization'] || '';
  const token = auth.replace('Bearer ', '');
  return token === ADMIN_PASS;
}

const server = http.createServer(async (req, res) => {
  cors(res);
  if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return; }

  const url = req.url.split('?')[0];

  // Serve HTML
  if (req.method === 'GET' && (url === '/' || url === '/index.html')) {
    const html = fs.readFileSync(path.join(__dirname, 'index.html'));
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html); return;
  }

  // API: GET all data
  if (req.method === 'GET' && url === '/api/data') {
    return json(res, readData());
  }

  // API: Save all data (requires auth)
  if (req.method === 'POST' && url === '/api/data') {
    if (!checkAuth(req)) return json(res, { error: 'Unauthorized' }, 401);
    const body = await parseBody(req);
    writeData(body);
    return json(res, { ok: true, last_updated: body.last_updated });
  }

  // API: health
  if (url === '/api/health') return json(res, { ok: true, time: new Date().toISOString() });

  res.writeHead(404); res.end('Not found');
});

server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
