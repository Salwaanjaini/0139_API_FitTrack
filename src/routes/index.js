
import { Router } from 'express';

import auth from './authRoutes.js';
import profile from './profileRoutes.js';

import { createResourceRouter } from './resourceRoutes.js';
import { authenticate } from '../middlewares/auth.js';

import {
    history,
    statistics
} from '../controllers/historyController.js';

import {
    getAllUsers
} from '../controllers/profileController.js';

import { asyncHandler } from '../utils/asyncHandler.js';
import { success } from '../utils/response.js';
import { checkDatabase } from '../config/database.js';

const r = Router();

// Health Check
r.get(
    '/health',
    asyncHandler(async (_q, res) => {
        await checkDatabase();

        return success(
            res,
            {
                server: 'online',
                database: 'connected'
            },
            'FitTrack API aktif.'
        );
    })
);

// Authentication
r.use('/auth', auth);

// Profile
r.use('/profile', profile);

// Users
r.get('/users', authenticate, getAllUsers);

// Master Data
r.use('/kategori', createResourceRouter('kategori'));
r.use('/olahraga', createResourceRouter('olahraga'));

// User Resources
r.use('/aktivitas', createResourceRouter('aktivitas'));
r.use('/jadwal', createResourceRouter('jadwal'));
r.use('/target', createResourceRouter('target'));

// History
r.get('/riwayat', authenticate, history);

// Statistics
r.get('/statistik', authenticate, statistics);

export default r;
