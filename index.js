const express = require('express');
const connectDatabase = require('./config/db');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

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
    } catch (err) {
        databasePromise = null;
        res.status(500).json({ message: 'Database connection failed', error: err.message });
    }
});

app.use('/api', require('./routes/api'));

// Hanya jalankan server saat lokal (di Vercel tidak memakai listen)
if (process.env.NODE_ENV !== 'production') {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
}

module.exports = app;