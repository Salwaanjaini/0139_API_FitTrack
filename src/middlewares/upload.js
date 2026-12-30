import multer from 'multer';
import path from 'node:path';
import fs from 'node:fs';
const dir=path.resolve('uploads/profiles');fs.mkdirSync(dir,{recursive:true});
const storage=multer.diskStorage({destination:(_r,_f,cb)=>cb(null,dir),filename:(_r,f,cb)=>cb(null,`user-${Date.now()}-${Math.round(Math.random()*1e9)}${path.extname(f.originalname).toLowerCase()}`)});
function fileFilter(_r,f,cb){if(!['image/jpeg','image/png','image/webp'].includes(f.mimetype))return cb(new Error('Format foto harus JPG, PNG, atau WEBP.'));cb(null,true);}
export const uploadProfilePhoto=multer({storage,fileFilter,limits:{fileSize:2*1024*1024}}).single('foto');

