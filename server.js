const express = require('express');
const app = express();
const PORT = 8001;

// Konstanta TOKEN
const TOKEN = 'mysecrettoken';

// Middleware untuk parsing JSON
app.use(express.json());

// Fungsi authBearer
const authBearer = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN
    
    if (token !== TOKEN) {
        return res.status(401).json({
            error: "Unauthorized",
            message: "Token tidak valid atau tidak ditemukan"
        });
    }
    
    next();
};

// Route utama
app.get('/', (req, res) => {
    res.json({
        message: "Hello World dari Express.js!",
        status: "success"
    });
});

// Route API About
app.get('/api/about', (req, res) => {
    res.json({
        message: "Ini adalah API About",
        developer: "Annisa Fadilla",
        version: "1.0.0",
        description: "API sederhana menggunakan Express.js"
    });
});

// Route dengan Bearer Token Authentication
app.get('/api/payments', authBearer, (req, res) => {
    res.json({
        message: "Data pembayaran berhasil diakses",
        data: [
            {
                id: 1,
                amount: 100000,
                status: "completed",
                date: "2024-01-15"
            },
            {
                id: 2,
                amount: 250000,
                status: "pending",
                date: "2024-01-16"
            }
        ]
    });
});

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});