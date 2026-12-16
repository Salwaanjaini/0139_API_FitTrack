import {listResource,getResource,createResource,updateResource,deleteResource} from '../services/resourceService.js';import {asyncHandler} from '../utils/asyncHandler.js';import {success} from '../utils/response.js';
export const list=n=>asyncHandler(async(req,res)=>success(res,await listResource(n,req.user,req.query),'Daftar data berhasil diambil.'));
export const detail=n=>asyncHandler(async(req,res)=>success(res,await getResource(n,req.params.id,req.user),'Detail data berhasil diambil.'));
export const create=n=>asyncHandler(async(req,res)=>success(res,await createResource(n,req.body,req.user),'Data berhasil ditambahkan.',201));
export const update=n=>asyncHandler(async(req,res)=>success(res,await updateResource(n,req.params.id,req.body,req.user),'Data berhasil diperbarui.'));
export const remove=n=>asyncHandler(async(req,res)=>{await deleteResource(n,req.params.id,req.user);return success(res,null,'Data berhasil dihapus.');});
