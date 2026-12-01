const express=require('express');
const session=require('express-session');
const crypto=require('crypto');
const path=require('path');

const app=express();
const PORT=process.env.PORT||3000;
const SITE_PASSWORD=process.env.SITE_PASSWORD;
const SESSION_SECRET=process.env.SESSION_SECRET;
if(!SITE_PASSWORD||!SESSION_SECRET){console.error('Set SITE_PASSWORD and SESSION_SECRET environment variables.');process.exit(1);}

app.disable('x-powered-by');
app.set('trust proxy',1);
app.use(express.urlencoded({extended:false,limit:'2kb'}));
app.use(session({name:'bear-session',secret:SESSION_SECRET,resave:false,saveUninitialized:false,cookie:{httpOnly:true,sameSite:'strict',secure:process.env.NODE_ENV==='production',maxAge:2*60*60*1000}}));

const attempts=new Map();
function loginPage(error=''){return `<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>비공개 숲</title><body style="margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(#b9dba0,#24543b);font-family:system-ui;padding:16px"><main style="background:#fff9e8;border-radius:24px;padding:28px;width:min(360px,100%);text-align:center;box-shadow:0 15px 40px #0003"><div style="font-size:60px">🔒</div><h1>비공개 숲</h1><p>서버 인증 후 입장할 수 있어.</p><form method="post" action="/login"><input name="password" type="password" inputmode="numeric" autocomplete="current-password" placeholder="비밀번호" required style="width:100%;box-sizing:border-box;padding:14px;border-radius:12px;border:1px solid #aaa;margin:10px 0"><p style="color:#b33;min-height:20px">${error}</p><button style="padding:13px 24px;border:0;border-radius:12px;background:#3b7048;color:white;font-size:17px;font-weight:bold">입장하기</button></form></main></body></html>`}
app.get('/',(req,res)=>{if(req.session.authenticated)return res.sendFile(path.join(__dirname,'game.html'));res.type('html').send(loginPage());});
app.post('/login',(req,res)=>{const ip=req.ip;const record=attempts.get(ip)||{count:0,until:0};if(Date.now()<record.until)return res.status(429).send(loginPage('잠시 후 다시 시도해줘.'));const supplied=String(req.body.password||'');const a=Buffer.from(supplied),b=Buffer.from(SITE_PASSWORD);const ok=a.length===b.length&&crypto.timingSafeEqual(a,b);if(!ok){record.count++;if(record.count>=8){record.count=0;record.until=Date.now()+15*60*1000;}attempts.set(ip,record);return res.status(401).send(loginPage('비밀번호가 틀렸어.'));}attempts.delete(ip);req.session.regenerate(err=>{if(err)return res.status(500).send('인증 처리 오류');req.session.authenticated=true;res.redirect('/');});});
app.post('/logout',(req,res)=>req.session.destroy(()=>res.redirect('/')));
app.get('/game.html',(req,res)=>{if(!req.session.authenticated)return res.redirect('/');res.sendFile(path.join(__dirname,'game.html'));});
app.get('/health',(req,res)=>res.json({ok:true}));
app.listen(PORT,()=>console.log('Protected Bear Hunt listening on '+PORT));
