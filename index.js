require('dotenv').config();
const express = require('express');
const connectDatabase = require('./config/db'); 

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Middleware untuk memastikan database terhubung (khusus Vercel/Serverless)
let databaseReady = false;
let databasePromise = null;

app.use(async (req, res, next) => {
  try {
    if (!databaseReady) {
      if (!databasePromise) {
        databasePromise = connectDatabase();
      }
      await databasePromise;
      databaseReady = true;
    }
    next();
  } catch (error) {
    console.error('Database initialization failed:', error.message);
    databasePromise = null;
    return res.status(500).json({
      message: 'Database initialization failed.'
    });
  }
});

// Panggil Routes
app.use('/api', require('./routes/api'));

// Jalankan Server
app.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`);
});

// WAJIB UNTUK VERCEL: Ekspor app agar bisa dijalankan sebagai serverless function
module.exports = app;