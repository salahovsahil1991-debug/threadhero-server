const http=require('http'),{WebSocketServer}=require('ws'),rooms={};
const h=http.createServer((q,r)=>r.end('OK'));
new WebSocketServer({server:h}).on('connection',(s,q)=>{
const id=new URL(q.url,'http://a').searchParams.get('r')||'1',r=rooms[id]=rooms[id]||[null,null],i=r.indexOf(null);
if(i<0)return s.close();r[i]=s;s.send(JSON.stringify({me:i}));
const send=m=>{const o=r[1-i];if(o&&o.readyState==1)o.send(m)};
s.on('message',m=>send(String(m)));s.on('close',()=>{r[i]=null;send('{"bye":1}')});s.on('error',()=>{})});
h.listen(process.env.PORT||8080);
