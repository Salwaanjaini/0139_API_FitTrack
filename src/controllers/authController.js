import bcrypt from 'bcryptjs';
import pool from '../config/database.js';
import AppError from '../utils/AppError.js';
import {asyncHandler} from '../utils/asyncHandler.js';
import {success} from '../utils/response.js';
import {createAccessToken} from '../utils/token.js';
const publicUser=u=>({id_user:u.id_user,nama:u.nama,email:u.email,role:u.role,foto_path:u.foto_path,created_at:u.created_at});
export const register=asyncHandler(async(req,res)=>{
 const {nama,email,password}=req.body;if(!nama||!email||!password)throw new AppError('nama, email, dan password wajib diisi.',400);
 if(String(password).length<8)throw new AppError('Password minimal 8 karakter.',400);
 const mail=String(email).trim().toLowerCase();const [old]=await pool.execute('SELECT id_user FROM users WHERE email=? LIMIT 1',[mail]);if(old.length)throw new AppError('Email sudah digunakan.',409);
 const hash=await bcrypt.hash(password,12);const [r]=await pool.execute("INSERT INTO users(nama,email,password_hash,role) VALUES(?,?,?,'user')",[String(nama).trim(),mail,hash]);
 const [rows]=await pool.execute('SELECT id_user,nama,email,role,foto_path,created_at FROM users WHERE id_user=?',[r.insertId]);const user=rows[0];
 return success(res,{user:publicUser(user),token:createAccessToken(user)},'Registrasi berhasil.',201);
});
export const login=asyncHandler(async(req,res)=>{
 const {email,password}=req.body;if(!email||!password)throw new AppError('Email dan password wajib diisi.',400);
 const [rows]=await pool.execute('SELECT id_user,nama,email,password_hash,role,foto_path,created_at FROM users WHERE email=? LIMIT 1',[String(email).trim().toLowerCase()]);
 const user=rows[0];if(!user||!(await bcrypt.compare(password,user.password_hash)))throw new AppError('Email atau password salah.',401);
 return success(res,{user:publicUser(user),token:createAccessToken(user)},'Login berhasil.');
});
export const me=asyncHandler(async(req,res)=>{const [rows]=await pool.execute('SELECT id_user,nama,email,role,foto_path,created_at FROM users WHERE id_user=?',[req.user.id]);if(!rows.length)throw new AppError('Akun tidak ditemukan.',404);return success(res,publicUser(rows[0]),'Profil sesi aktif.');});
