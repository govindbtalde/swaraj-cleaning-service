const express = require('express');
const cors = require('cors');
const path = require('path');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const db = require('./config/db');
const publicRoutes = require('./routes/publicRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();

// Middleware
app.use(cors({
    origin: [
        'http://localhost:3000',
        'http://localhost:3001',
        /\.vercel\.app$/
    ],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true
}));

app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api', publicRoutes);
app.use('/api/admin', adminRoutes);

// Seed default admin & 3 main categories if empty
async function initializeDefaults() {
    try {
        const [admins] = await db.query('SELECT id FROM admins LIMIT 1');
        if (admins.length === 0) {
            const hash = await bcrypt.hash('swaraj123', 10);
            await db.query('INSERT INTO admins (username, password_hash) VALUES (?, ?)', [
                'admin',
                hash,
            ]);
            console.log('Default admin created -> Username: admin | Password: swaraj123');
        }

        const [categories] = await db.query('SELECT id FROM main_categories LIMIT 1');
        if (categories.length === 0) {
            await db.query(`
        INSERT INTO main_categories (title, slug, description, starting_price, sort_order) VALUES
        ('Full House Cleaning', 'full-house-cleaning', 'Complete deep cleaning for 1BHK, 2BHK, 3BHK & Villas.', 1999.00, 1),
        ('Office Cleaning', 'office-cleaning', 'Sanitization & deep cleaning for offices, shops & workspaces.', 2499.00, 2),
        ('Customised Cleaning', 'customised-cleaning', 'Tailored cleaning packages built around your exact needs.', 499.00, 3)
      `);
            console.log('Default 3 main service categories seeded.');
        }
    } catch (err) {
        console.error('Database initialization error:', err.message);
    }
}

const PORT = process.env.PORT || 5001;
app.listen(PORT, '0.0.0.0', async () => {
    console.log(`Swaraj Cleaning Server running on port ${PORT}`);
    await initializeDefaults();
});

