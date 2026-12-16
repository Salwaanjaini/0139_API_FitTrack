
import express from 'express';
import path from 'node:path';
import routes from './routes/index.js';

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Akses file foto profil
app.use('/uploads', express.static(path.resolve('uploads')));

// Route utama API
app.get('/api/v1', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'FitTrack API berhasil berjalan!',
        version: '1.0.0'
    });
});

// Route seluruh fitur API
app.use('/api/v1', routes);

// Export aplikasi
export default app;
