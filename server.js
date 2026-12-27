const http=require('http'),fs=require('fs'),{WebSocketServer}=require('ws');
const srv=http.createServer((q,r)=>{r.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});fs.createReadStream(__dirname+'/index.html').pipe(r)});
const wss=new WebSocketServer({server:srv,maxPayload:2048});let n=0;
wss.on('connection',w=>{w.id=++n;w.on('error',()=>{});w.on('message',m=>{try{w.p=JSON.parse(m)}catch(e){}})});
setInterval(()=>{const all=[...wss.clients].filter(c=>c.p);for(const c of wss.clients)if(c.readyState==1)c.send(JSON.stringify(all.filter(o=>o!==c).map(o=>({peer:o.id,kind:'viewer',presence:o.p}))))},100);
srv.listen(process.env.PORT||3000,()=>console.log('Server açık'));
