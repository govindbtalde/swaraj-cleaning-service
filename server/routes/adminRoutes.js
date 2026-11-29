const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');

// 1. Admin Login
router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const [rows] = await db.query('SELECT * FROM admins WHERE username = ?', [username]);
        if (rows.length === 0) return res.status(401).json({ message: 'Invalid credentials' });

        const admin = rows[0];
        const isMatch = await bcrypt.compare(password, admin.password_hash);
        if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

        const token = jwt.sign({ id: admin.id, username: admin.username }, process.env.JWT_SECRET, {
            expiresIn: '7d',
        });
        res.json({ token, username: admin.username });
    } catch (err) {
        res.status(500).json({ message: 'Login error' });
    }
});

// 2. Image Upload Endpoint
router.post('/upload', auth, upload.single('image'), (req, res) => {
    if (!req.file) return res.status(400).json({ message: 'No image uploaded' });
    res.json({ imageUrl: req.file.path });
});


// 3. Banners CRUD
router.get('/banners', auth, async (req, res) => {
    const [rows] = await db.query('SELECT * FROM banners ORDER BY sort_order ASC, id DESC');
    res.json(rows);
});

router.post('/banners', auth, async (req, res) => {
    const { title, subtitle, image_url, button_text, sort_order } = req.body;
    const [result] = await db.query(
        'INSERT INTO banners (title, subtitle, image_url, button_text, sort_order) VALUES (?, ?, ?, ?, ?)',
        [title, subtitle, image_url, button_text || 'Book Now', sort_order || 0]
    );
    res.status(201).json({ id: result.insertId });
});

router.put('/banners/:id', auth, async (req, res) => {
    const { title, subtitle, image_url, button_text, is_active, sort_order } = req.body;
    await db.query(
        'UPDATE banners SET title=?, subtitle=?, image_url=?, button_text=?, is_active=?, sort_order=? WHERE id=?',
        [title, subtitle, image_url, button_text, is_active, sort_order, req.params.id]
    );
    res.json({ message: 'Banner updated' });
});

router.delete('/banners/:id', auth, async (req, res) => {
    await db.query('DELETE FROM banners WHERE id = ?', [req.params.id]);
    res.json({ message: 'Banner deleted' });
});

// 4. Main Categories (Full House, Office, Customised) Update
router.get('/categories', auth, async (req, res) => {
    const [rows] = await db.query('SELECT * FROM main_categories ORDER BY sort_order ASC');
    res.json(rows);
});

router.put('/categories/:id', auth, async (req, res) => {
    const { title, description, starting_price, image_url, is_active } = req.body;
    await db.query(
        'UPDATE main_categories SET title=?, description=?, starting_price=?, image_url=?, is_active=? WHERE id=?',
        [title, description, starting_price, image_url, is_active, req.params.id]
    );
    res.json({ message: 'Category updated' });
});

// 5. "Pick Only What You Need" (addon_services) CRUD
router.get('/addon-services', auth, async (req, res) => {
    const [rows] = await db.query('SELECT * FROM addon_services ORDER BY sort_order ASC, id DESC');
    res.json(rows);
});

router.post('/addon-services', auth, async (req, res) => {
    const { title, description, price, image_url, sort_order } = req.body;
    const [result] = await db.query(
        'INSERT INTO addon_services (title, description, price, image_url, sort_order) VALUES (?, ?, ?, ?, ?)',
        [title, description, price, image_url, sort_order || 0]
    );
    res.status(201).json({ id: result.insertId });
});

router.put('/addon-services/:id', auth, async (req, res) => {
    const { title, description, price, image_url, is_active, sort_order } = req.body;
    await db.query(
        'UPDATE addon_services SET title=?, description=?, price=?, image_url=?, is_active=?, sort_order=? WHERE id=?',
        [title, description, price, image_url, is_active, sort_order, req.params.id]
    );
    res.json({ message: 'Service updated' });
});

router.delete('/addon-services/:id', auth, async (req, res) => {
    await db.query('DELETE FROM addon_services WHERE id = ?', [req.params.id]);
    res.json({ message: 'Service deleted' });
});

// 6. "Top Services" (top_services) CRUD
router.get('/top-services', auth, async (req, res) => {
    const [rows] = await db.query('SELECT * FROM top_services ORDER BY sort_order ASC, id DESC');
    res.json(rows);
});

router.post('/top-services', auth, async (req, res) => {
    const { title, price, rating, image_url, sort_order } = req.body;
    const [result] = await db.query(
        'INSERT INTO top_services (title, price, rating, image_url, sort_order) VALUES (?, ?, ?, ?, ?)',
        [title, price, rating || 5.0, image_url, sort_order || 0]
    );
    res.status(201).json({ id: result.insertId });
});

router.put('/top-services/:id', auth, async (req, res) => {
    const { title, price, rating, image_url, is_active, sort_order } = req.body;
    await db.query(
        'UPDATE top_services SET title=?, price=?, rating=?, image_url=?, is_active=?, sort_order=? WHERE id=?',
        [title, price, rating, image_url, is_active, sort_order, req.params.id]
    );
    res.json({ message: 'Top service updated' });
});

router.delete('/top-services/:id', auth, async (req, res) => {
    await db.query('DELETE FROM top_services WHERE id = ?', [req.params.id]);
    res.json({ message: 'Top service deleted' });
});

// 7. Testimonials CRUD
router.get('/testimonials', auth, async (req, res) => {
    const [rows] = await db.query('SELECT * FROM testimonials ORDER BY id DESC');
    res.json(rows);
});

router.post('/testimonials', auth, async (req, res) => {
    const { customer_name, location, rating, review_text } = req.body;
    const [result] = await db.query(
        'INSERT INTO testimonials (customer_name, location, rating, review_text) VALUES (?, ?, ?, ?)',
        [customer_name, location, rating || 5, review_text]
    );
    res.status(201).json({ id: result.insertId });
});

router.delete('/testimonials/:id', auth, async (req, res) => {
    await db.query('DELETE FROM testimonials WHERE id = ?', [req.params.id]);
    res.json({ message: 'Testimonial deleted' });
});

// 8. Customer Leads & Bookings
router.get('/bookings', auth, async (req, res) => {
    const [rows] = await db.query('SELECT * FROM bookings ORDER BY created_at DESC');
    res.json(rows);
});

router.put('/bookings/:id/status', auth, async (req, res) => {
    const { status } = req.body;
    await db.query('UPDATE bookings SET status = ? WHERE id = ?', [status, req.params.id]);
    res.json({ message: 'Booking status updated' });
});

module.exports = router;
