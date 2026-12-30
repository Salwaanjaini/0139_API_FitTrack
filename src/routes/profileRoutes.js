import { Router } from 'express';

import {
    authenticate,
    authorize
} from '../middlewares/auth.js';

import { uploadProfilePhoto } from '../middlewares/upload.js';

import {
    updateProfile,
    uploadPhoto,
    deletePhoto,
    getAllUsers
} from '../controllers/profileController.js';

const r = Router();

r.use(authenticate);

// Hanya admin yang boleh melihat seluruh akun.
r.get('/all', authorize('admin'), getAllUsers);

// Profil milik akun yang sedang login.
r.put('/', updateProfile);
r.post('/photo', uploadProfilePhoto, uploadPhoto);
r.delete('/photo', deletePhoto);

export default r;