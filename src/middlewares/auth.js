import jwt from 'jsonwebtoken';
import AppError from '../utils/AppError.js';
import {asyncHandler} from '../utils/asyncHandler.js';
export const authenticate=asyncHandler(async(req,_res,next)=>{
 const [scheme,token]=(req.headers.authorization||'').split(' ');
 if(scheme!=='Bearer'||!token) throw new AppError('Token autentikasi tidak ditemukan.',401);
 try{const p=jwt.verify(token,process.env.JWT_SECRET);req.user={id:Number(p.id),email:p.email,role:String(p.role||'user').toLowerCase()};next();}
 catch{throw new AppError('Token tidak valid atau sudah kedaluwarsa.',401);}
});
export function authorize(...roles){return(req,_res,next)=>req.user&&roles.includes(req.user.role)?next():next(new AppError('Anda tidak memiliki hak akses.',403));}
