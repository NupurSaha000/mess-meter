import express from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app=express();
const PORT=process.env.PORT||3000;
const ROOT=path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR=process.env.DATA_DIR||path.join(ROOT,'data');
const DB_FILE=path.join(DATA_DIR,'mess-meter.json');
const SECRET=process.env.SESSION_SECRET;
if(process.env.NODE_ENV==='production'&&!SECRET) throw new Error('SESSION_SECRET is required in production.');
const signingSecret=SECRET||crypto.randomBytes(32).toString('hex');
app.use(express.json({limit:'1mb'}));
app.use((req,res,next)=>{res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','same-origin');res.setHeader('X-Frame-Options','DENY');next()});

const seedUsers=[
 ['STU001','Ananya Verma','STUDENT'],['MGR001','Rajesh Iyer','MANAGER'],['CRT001','Alex Morgan','CREATOR'],
 ['STU002','Aarav Sharma','STUDENT'],['STU003','Meera Nair','STUDENT'],['STU004','Rohan Kulkarni','STUDENT'],['MGR002','Priya Menon','MANAGER']
].map(([id,name,role])=>({id,name,role,status:'ACTIVE',passwordHash:hash('demo1234')}));
const seedMenus=[
 ['Breakfast','2026-11-25','07:30 AM - 09:30 AM','Poha, Bread, Milk, Tea'],
 ['Lunch','2026-11-25','12:30 PM - 02:30 PM','Dal, Rice, Roti, Seasonal vegetables, Salad'],
 ['Dinner','2026-11-25','07:30 PM - 09:30 PM','Paneer curry, Roti, Rice, Dal'],
 ['Breakfast','2026-11-26','07:30 AM - 09:30 AM','Idli & Sambar, Coconut Chutney, Milk, Coffee'],
 ['Lunch','2026-11-26','12:30 PM - 02:30 PM','Rajma, Jeera Rice, Phulka Roti, Cabbage Sabzi, Curd'],
 ['Dinner','2026-11-26','07:30 PM - 09:30 PM','Mix Veg Curry, Dal Fry, Roti, Steamed Rice'],
 ['Breakfast','2026-11-27','07:30 AM - 09:30 AM','Sandwich, Milk, Tea']
].map((m,i)=>({id:i+1,meal:m[0],date:m[1],time:m[2],items:m[3],active:true}));
const seedReviews=[
 ['MM7686','Breakfast','2026-11-25',2,'Star rating submitted without written comment.',['Undercooked','Poor Hygiene','Needs improvement']],
 ['MM1024','Lunch','2026-11-25',4,'The food quality was good today, but the vegetables could have been fresher.',['Good Quality']],
 ['MM1048','Breakfast','2026-11-25',4.7,'Poha with peanuts and lemon tasted light and fresh. Tea was hot and balanced.',['Delicious','Excellent']],
 ['MM1009','Dinner','2026-11-24',4.3,'Paneer curry was rich without being overly oily, and rotis stayed soft.',['Delicious','Good Quality']],
 ['MM1112','Lunch','2026-11-24',2.7,'Dal felt slightly salty and paneer portions ran low toward the end of the slot.',['Too Salty','Portion Too Small']],
 ['MM1156','Breakfast','2026-11-23',3.8,'Bread and milk counter was clean and well stocked during the rush hour.',['Good Quality']],
 ['MM1288','Breakfast','2026-11-19',4.8,'Everything was served piping hot and the dining hall tables were spotless.',['Excellent','Delicious']],
 ['MM1194','Dinner','2026-11-18',2.2,'Rice was slightly undercooked and serving trays near the corner needed wiping.',['Undercooked','Poor Hygiene']],
 ['MM1301','Lunch','2026-11-18',3.6,'A satisfying meal with good portions and a decent variety of vegetables.',['Good Quality']],
 ['MM1318','Dinner','2026-11-17',3.4,'The meal was fine overall, though it could have been served warmer.',['Temperature']],
 ['MM1402','Lunch','2026-11-16',4.1,'Fresh rotis and well-seasoned dal made lunch enjoyable.',['Delicious']]
].map(([id,meal,date,rating,text,tags])=>({id,meal,date,rating,text,tags}));
function hash(password,salt=crypto.randomBytes(16).toString('hex')){return salt+':'+crypto.scryptSync(password,salt,64).toString('hex')}
function verify(password,stored){if(!stored)return false;const [salt,key]=stored.split(':');const actual=crypto.scryptSync(password,salt,64);const expected=Buffer.from(key,'hex');return actual.length===expected.length&&crypto.timingSafeEqual(actual,expected)}
function initial(){return {users:seedUsers,menus:seedMenus,reviews:seedReviews,complaints:[],settings:{hall:'Mess Meter Hostel Dining',hourlyLimit:12,comments:true,categories:['Food Taste','Food Quality','Hygiene','Food Temperature','Portion Size','Overall Experience']}}}
fs.mkdirSync(DATA_DIR,{recursive:true});
if(!fs.existsSync(DB_FILE))fs.writeFileSync(DB_FILE,JSON.stringify(initial(),null,2));
function read(){try{return JSON.parse(fs.readFileSync(DB_FILE,'utf8'))}catch{const d=initial();write(d);return d}}
function write(d){const tmp=DB_FILE+'.tmp';fs.writeFileSync(tmp,JSON.stringify(d,null,2),{mode:0o600});fs.renameSync(tmp,DB_FILE)}
// Migrate the seeded creator display name in existing demo data without changing credentials.
const startupData=read();const creatorAccount=startupData.users.find(u=>u.id==='CRT001');if(creatorAccount&&creatorAccount.name==='Nupur Saha'){creatorAccount.name='Alex Morgan';write(startupData)}
function tokenFor(user){const payload=Buffer.from(JSON.stringify({sub:user.id,role:user.role,exp:Date.now()+8*60*60*1000})).toString('base64url');const sig=crypto.createHmac('sha256',signingSecret).update(payload).digest('base64url');return payload+'.'+sig}
function auth(req,res,next){const raw=req.headers.authorization||'';const [kind,token]=raw.split(' ');if(kind!=='Bearer'||!token)return res.status(401).json({error:'Sign in required'});const [payload,sig]=token.split('.');const expected=crypto.createHmac('sha256',signingSecret).update(payload||'').digest();let got;try{got=Buffer.from(sig||'','base64url')}catch{return res.status(401).json({error:'Invalid session'})}if(got.length!==expected.length||!crypto.timingSafeEqual(got,expected))return res.status(401).json({error:'Invalid session'});let data;try{data=JSON.parse(Buffer.from(payload,'base64url').toString())}catch{return res.status(401).json({error:'Invalid session'})}if(data.exp<Date.now())return res.status(401).json({error:'Session expired'});const user=read().users.find(u=>u.id===data.sub&&u.status==='ACTIVE');if(!user)return res.status(401).json({error:'Account unavailable'});req.user={id:user.id,role:user.role,name:user.name};next()}
function creator(req,res,next){if(req.user.role!=='CREATOR')return res.status(403).json({error:'Creator role required'});next()}
const safeUser=u=>({id:u.id,name:u.name,role:u.role,status:u.status});
app.get('/api/health',(req,res)=>res.json({ok:true,service:'Mess Meter API'}));
app.post('/api/auth/login',(req,res)=>{const {id,name,password}=req.body||{};if(!id||!name||!password)return res.status(400).json({error:'ID, name and password are required'});const user=read().users.find(u=>u.id.toUpperCase()===String(id).trim().toUpperCase());if(!user||user.name.toLowerCase()!==String(name).trim().toLowerCase()||user.status!=='ACTIVE'||!verify(String(password),user.passwordHash))return res.status(401).json({error:'The supplied credentials are not valid'});res.json({token:tokenFor(user),user:safeUser(user)})});
app.get('/api/auth/me',auth,(req,res)=>res.json({user:req.user}));
app.post('/api/auth/password',auth,(req,res)=>{const {currentPassword,newPassword}=req.body||{};if(!newPassword||String(newPassword).length<8)return res.status(400).json({error:'New password must contain at least 8 characters'});const d=read(),u=d.users.find(x=>x.id===req.user.id);if(!verify(String(currentPassword||''),u.passwordHash))return res.status(400).json({error:'Current password is incorrect'});u.passwordHash=hash(String(newPassword));write(d);res.json({ok:true})});

const submissions=new Map();
app.get('/api/portal/menus',auth,(req,res)=>res.json({menus:read().menus.filter(m=>m.active!==false)}));
app.get('/api/portal/rating-trend',auth,(req,res)=>{const grouped=read().reviews.reduce((a,r)=>{const date=r.date;if(!date)return a;if(!a[date])a[date]={date,total:0,count:0};a[date].total+=Number(r.rating||0);a[date].count++;return a},{});const trend=Object.values(grouped).sort((a,b)=>a.date.localeCompare(b.date)).slice(-7).map(x=>({date:x.date,average:Number((x.total/x.count).toFixed(2)),count:x.count}));res.json({trend})});
app.get('/api/portal/reviews',auth,(req,res)=>{if(!['MANAGER','CREATOR'].includes(req.user.role))return res.status(403).json({error:'Manager role required'});res.json({reviews:read().reviews})});
app.post('/api/portal/reviews',auth,(req,res)=>{if(req.user.role!=='STUDENT')return res.status(403).json({error:'Student role required'});const {meal,date,rating,text='',tags=[]}=req.body||{};if(!['Breakfast','Lunch','Dinner'].includes(meal)||!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(date||'')||!Number.isFinite(Number(rating))||Number(rating)<1||Number(rating)>5)return res.status(400).json({error:'Choose a meal, date and rating from 1 to 5'});const d=read(),key=req.user.id+':'+date+':'+meal;if(submissions.has(key))return res.status(409).json({error:'You have already submitted feedback for this meal'});const cutoff=Date.now()-3600000,count=[...submissions.values()].filter(x=>x.user===req.user.id&&x.time>cutoff).length;if(count>=d.settings.hourlyLimit)return res.status(429).json({error:'Hourly submission limit reached'});const review={id:'MM'+crypto.randomInt(100000,999999),meal,date,rating:Number(rating),text:d.settings.comments?String(text).slice(0,1000):'',tags:Array.isArray(tags)?tags.slice(0,8).map(x=>String(x).slice(0,40)):[]};d.reviews.unshift(review);write(d);submissions.set(key,{user:req.user.id,time:Date.now()});res.status(201).json({review:{...review}})});
app.get('/api/portal/complaints',auth,(req,res)=>{if(!['MANAGER','CREATOR'].includes(req.user.role))return res.status(403).json({error:'Manager role required'});res.json({complaints:read().complaints||[]})});
app.post('/api/portal/complaints',auth,(req,res)=>{if(req.user.role!=='STUDENT')return res.status(403).json({error:'Student role required'});const {category,title,description}=req.body||{};if(!['Food Quality','Hygiene','Cleanliness','Staff Behaviour','Other'].includes(category)||!String(title||'').trim()||!String(description||'').trim())return res.status(400).json({error:'Complete the complaint category, title and description'});const d=read();d.complaints=d.complaints||[];const complaint={id:'CMP'+crypto.randomInt(100000,999999),category,title:String(title).trim().slice(0,100),description:String(description).trim().slice(0,1500),date:new Date().toISOString().slice(0,10),status:'OPEN'};d.complaints.unshift(complaint);write(d);res.status(201).json({complaint})});
app.patch('/api/portal/complaints/:id/resolve',auth,(req,res)=>{if(req.user.role!=='MANAGER')return res.status(403).json({error:'Manager role required'});const d=read(),c=(d.complaints||[]).find(x=>x.id===req.params.id);if(!c)return res.status(404).json({error:'Complaint not found'});if(c.status==='RESOLVED')return res.status(409).json({error:'Complaint is already resolved'});c.status='RESOLVED';c.resolvedDate=new Date().toISOString().slice(0,10);write(d);res.json({complaint:c})});
app.get('/api/users',auth,creator,(req,res)=>res.json({users:read().users.map(safeUser)}));
app.post('/api/users',auth,creator,(req,res)=>{const {id,name,role,password}=req.body||{};const d=read(),uid=String(id||'').trim().toUpperCase();if(!/^(STU|MGR)\d{3,}$/i.test(uid)||!name||!['STUDENT','MANAGER'].includes(role)||String(password||'').length<8)return res.status(400).json({error:'Provide a valid STU/MGR ID, name, role and password of at least 8 characters'});if(d.users.some(u=>u.id===uid))return res.status(409).json({error:'Account ID already exists'});d.users.push({id:uid,name:String(name).trim(),role,status:'ACTIVE',passwordHash:hash(String(password))});write(d);res.status(201).json({user:safeUser(d.users.at(-1))})});
app.patch('/api/users/:id',auth,creator,(req,res)=>{const d=read(),u=d.users.find(x=>x.id===req.params.id);if(!u)return res.status(404).json({error:'Account not found'});if(u.role==='CREATOR')return res.status(403).json({error:'Creator account role/status is protected'});const {role,status}=req.body||{};if(role!==undefined){if(!['STUDENT','MANAGER'].includes(role))return res.status(400).json({error:'Invalid role'});u.role=role}if(status!==undefined){if(!['ACTIVE','SUSPENDED'].includes(status))return res.status(400).json({error:'Invalid status'});u.status=status}write(d);res.json({user:safeUser(u)})});
app.post('/api/users/:id/reset-password',auth,creator,(req,res)=>{const {password}=req.body||{};if(String(password||'').length<8)return res.status(400).json({error:'New password must contain at least 8 characters'});const d=read(),u=d.users.find(x=>x.id===req.params.id);if(!u)return res.status(404).json({error:'Account not found'});u.passwordHash=hash(String(password));write(d);res.json({ok:true})});
app.get('/api/menus',auth,(req,res)=>res.json({menus:read().menus}));
app.post('/api/menus',auth,creator,(req,res)=>{const {meal,date,time,items}=req.body||{};if(!['Breakfast','Lunch','Dinner'].includes(meal)||!/^\d{4}-\d{2}-\d{2}$/.test(date||'')||!time||!items)return res.status(400).json({error:'Complete all menu fields'});const d=read(),existing=d.menus.find(x=>x.meal===meal&&x.date===date);if(existing)Object.assign(existing,{time,items,active:true});else d.menus.push({id:Date.now(),meal,date,time,items,active:true});write(d);res.json({menus:d.menus})});
app.get('/api/reviews',auth,creator,(req,res)=>res.json({reviews:read().reviews}));
app.get('/api/settings',auth,creator,(req,res)=>res.json({settings:read().settings}));
app.put('/api/settings',auth,creator,(req,res)=>{const s=req.body||{};if(!s.hall||!Number.isInteger(Number(s.hourlyLimit))||Number(s.hourlyLimit)<1||Number(s.hourlyLimit)>100)return res.status(400).json({error:'Enter a hall name and hourly limit from 1 to 100'});const d=read();d.settings={hall:String(s.hall),hourlyLimit:Number(s.hourlyLimit),comments:!!s.comments,categories:Array.isArray(s.categories)?s.categories.filter(x=>initial().settings.categories.includes(x)):[]};write(d);res.json({settings:d.settings})});
app.post('/api/demo/reset',auth,creator,(req,res)=>{const d=initial();write(d);res.json({ok:true})});
if(process.env.NODE_ENV==='production'){const dist=path.join(ROOT,'dist');app.use((req,res,next)=>{if(req.path==='/'||req.path==='/index.html'){res.setHeader('Cache-Control','no-store, no-cache, must-revalidate, proxy-revalidate');res.setHeader('Pragma','no-cache');res.setHeader('Expires','0')}next()});app.use(express.static(dist,{etag:false,lastModified:false,maxAge:0,setHeaders:(res,filePath)=>{if(filePath.endsWith('.html')){res.setHeader('Cache-Control','no-store, no-cache, must-revalidate, proxy-revalidate');res.setHeader('Pragma','no-cache');res.setHeader('Expires','0')}}}));app.get('*',(req,res)=>{res.setHeader('Cache-Control','no-store, no-cache, must-revalidate, proxy-revalidate');res.setHeader('Pragma','no-cache');res.setHeader('Expires','0');res.sendFile(path.join(dist,'index.html'))})}
app.listen(PORT,()=>console.log('Mess Meter API listening on '+PORT));
