import jwt from 'jsonwebtoken';
export function createAccessToken(user){return jwt.sign({id:user.id_user,email:user.email,role:user.role},process.env.JWT_SECRET,{expiresIn:process.env.JWT_EXPIRES_IN||'1d'});}
