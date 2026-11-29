const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Get all active landing page data in one request
router.get('/home', async (req, res) => {
    try {
        const [banners] = await db.query(
            'SELECT * FROM banners WHERE is_active = TRUE ORDER BY sort_order ASC, id DESC'
        );
        const [categories] = await db.query(
            'SELECT * FROM main_categories WHERE is_active = TRUE ORDER BY sort_order ASC, id ASC'
        );
        const [addonServices] = await db.query(
            'SELECT * FROM addon_services WHERE is_active = TRUE ORDER BY sort_order ASC, id DESC'
        );
        const [topServices] = await db.query(
            'SELECT * FROM top_services WHERE is_active = TRUE ORDER BY sort_order ASC, id DESC'
        );
        const [testimonials] = await db.query(
            'SELECT * FROM testimonials WHERE is_active = TRUE ORDER BY id DESC'
        );

        res.json({
            banners,
            categories,
            addonServices,
            topServices,
            testimonials,
        });
    } catch (error) {
        console.error('Error fetching home data:', error);
        res.status(500).json({ message: 'Server error fetching landing page data' });
    }
});

// Submit a new customer booking / lead from Cart or Book Now
router.post('/bookings', async (req, res) => {
    const { customer_name, phone, address, service_date, selected_items, total_amount } = req.body;

    if (!customer_name || !phone || !address) {
        return res.status(400).json({ message: 'Name, phone, and address are required' });
    }

    try {
        const [result] = await db.query(
            `INSERT INTO bookings (customer_name, phone, address, service_date, selected_items, total_amount)
       VALUES (?, ?, ?, ?, ?, ?)`,
            [
                customer_name,
                phone,
                address,
                service_date || null,
                JSON.stringify(selected_items || []),
                total_amount || 0,
            ]
        );

        res.status(201).json({
            message: 'Booking received! Our team will contact you shortly.',
            bookingId: result.insertId,
        });
    } catch (error) {
        console.error('Error creating booking:', error);
        res.status(500).json({ message: 'Failed to submit booking' });
    }
});

module.exports = router;
