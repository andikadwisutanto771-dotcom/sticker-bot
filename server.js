require('dotenv').config();
const express=require('express');
const cors=require('cors');
const fs=require('fs');
const path=require('path');
const app=express();
const PORT=process.env.PORT||3000;
const UPLOADS=path.join(__dirname,'uploads');
const DATA=path.join(__dirname,'data.json');
fs.mkdirSync(UPLOADS,{recursive:true});
app.use(cors());
app.use(express.json({limit:'20mb'}));
function readData(){try{return JSON.parse(fs.readFileSync(DATA,'utf8'))}catch{return {}}}
function writeData(data){fs.writeFileSync(DATA,JSON.stringify(data,null,2))}
app.get('/',(_req,res)=>res.type('text').send('STICKERKU Sticker Bot is running'));
app.post('/api/upload',(req,res)=>{try{const {code,stickerBase64,type}=req.body||{};if(!/^STK-\d{4}$/.test(code||''))return res.status(400).json({error:'Invalid sticker code.'});if(type!=='image/webp')return res.status(415).json({error:'Only WEBP image stickers are accepted.'});const m=String(stickerBase64||'').match(/^data:image\/webp;base64,([A-Za-z0-9+/=]+)$/);if(!m)return res.status(400).json({error:'A WEBP data URL is required.'});const bytes=Buffer.from(m[1],'base64');if(bytes.length>12*1024*1024)return res.status(413).json({error:'Sticker is too large.'});const filename=code+'.webp';fs.writeFileSync(path.join(UPLOADS,filename),bytes);const data=readData();data[code]={filename,createdAt:new Date().toISOString()};writeData(data);res.json({ok:true,code})}catch(e){console.error(e);res.status(500).json({error:'Upload failed.'})}});
app.get('/api/sticker/:code',(req,res)=>{const code=String(req.params.code||'').toUpperCase();if(!/^STK-\d{4}$/.test(code))return res.status(400).send('Invalid code.');const item=readData()[code];if(!item)return res.status(404).send('Sticker not found.');const file=path.join(UPLOADS,item.filename);if(!fs.existsSync(file))return res.status(404).send('Sticker not found.');res.type('image/webp').sendFile(file)});
app.listen(PORT,()=>console.log(`STICKERKU upload API listening on ${PORT}`));
