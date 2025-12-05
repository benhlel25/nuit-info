import express from 'express';
import Navigation from '../models/Navigation.js';

const router = express.Router();

// GET all navigation items
router.get('/', async (req, res) => {
    try {
        const navItems = await Navigation.find().sort({ order: 1 });
        res.json(navItems);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;
