export function notFoundHandler(req,_res,next){const e=new Error(`Endpoint ${req.method} ${req.originalUrl} tidak ditemukan.`);e.statusCode=404;next(e);}
export function errorHandler(err,_req,res,_next){let status=err.statusCode||500;let message=err.message||'Terjadi kesalahan pada server.';
 if(err.code==='ER_DUP_ENTRY'){status=409;message='Data sudah terdaftar atau memiliki nilai unik yang sama.';}
 if(err.code==='ER_ROW_IS_REFERENCED_2'){status=409;message='Data tidak dapat dihapus karena masih digunakan oleh data lain.';}
 if(err.code==='ER_NO_REFERENCED_ROW_2'){status=400;message='Referensi data tidak ditemukan.';}
 if(err.name==='MulterError'){status=400;message=err.code==='LIMIT_FILE_SIZE'?'Ukuran foto maksimal 2 MB.':'File foto tidak dapat diproses.';}
 if(process.env.NODE_ENV!=='production') console.error(err);
 res.status(status).json({success:false,message,...(process.env.NODE_ENV!=='production'?{stack:err.stack}:{})});}
