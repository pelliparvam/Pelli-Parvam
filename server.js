const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, 'public');
const port = Number(process.env.PORT || 3000);
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml'};
http.createServer((req,res)=>{
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname === '/api/enquiry' && req.method === 'POST') {
    let body = ''; req.on('data', chunk => { body += chunk; if(body.length > 10000) req.destroy(); });
    req.on('end', () => {
      try {
        const data = JSON.parse(body);
        if (!data.name || !data.message || !data.contact || [data.name,data.message,data.contact].some(x => typeof x !== 'string' || x.length > 2000)) throw Error();
        // Local demonstration only: no enquiry is retained or transmitted.
        res.writeHead(200, {'Content-Type':'application/json'}); res.end(JSON.stringify({ok:true, demo:true}));
      } catch { res.writeHead(400, {'Content-Type':'application/json'}); res.end(JSON.stringify({error:'Please complete the required fields.'})); }
    }); return;
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); return res.end(); }
  let pathname; try { pathname = decodeURIComponent(url.pathname); } catch { res.writeHead(400); return res.end(); }
  const file = path.resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
  if (!file.startsWith(root + path.sep)) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err,data)=>{ if(err){res.writeHead(404);return res.end('Not found');} res.writeHead(200, {'Content-Type':types[path.extname(file).toLowerCase()] || 'application/octet-stream','X-Content-Type-Options':'nosniff'}); res.end(req.method === 'HEAD' ? undefined : data); });
}).listen(port,()=>console.log(`Pelli Parvam preview: http://localhost:${port}`));
