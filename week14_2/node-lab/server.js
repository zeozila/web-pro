// Week 14 Friday lab: a simple Node.js server with no frameworks
// Routes:  /  -> welcome text
//          /time -> current time as JSON
//          /data -> reads data/projects.json with fs and sends it
//          anything else -> 404
require('dotenv').config();              // reads PORT from .env
const http = require('http');
const fs = require('fs/promises');
const path = require('path');

const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data', 'projects.json');

function sendJSON(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(body, null, 2));
}

const server = http.createServer(async (req, res) => {
  console.log(`${req.method} ${req.url}`);

  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Welcome to Bilguun\'s Node.js server! Try /time or /data');
  } else if (req.url === '/time') {
    sendJSON(res, 200, { now: new Date().toISOString() });
  } else if (req.url === '/data') {
    try {
      // async read so the server can still answer other requests meanwhile
      const text = await fs.readFile(DATA_FILE, 'utf8');
      sendJSON(res, 200, JSON.parse(text));
    } catch (err) {
      // without this catch, a missing file would crash the whole server
      sendJSON(res, 500, { error: 'Could not read data file', code: err.code });
    }
  } else {
    sendJSON(res, 404, { error: `No route for ${req.url}` });
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
