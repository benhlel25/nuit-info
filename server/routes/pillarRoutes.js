import express from 'express';
import Pillar from '../models/Pillar.js';

const router = express.Router();

// GET all pillars
router.get('/', async (req, res) => {
    try {
        const pillars = await Pillar.find().sort({ number: 1 });
        res.json(pillars);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET pillar by ID
router.get('/:id', async (req, res) => {
    try {
        const pillar = await Pillar.findById(req.params.id);
        if (!pillar) {
            return res.status(404).json({ error: 'Pillar not found' });
        }
        res.json(pillar);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET pillar by number
router.get('/number/:number', async (req, res) => {
    try {
        const pillar = await Pillar.findOne({ number: parseInt(req.params.number) });
        if (!pillar) {
            return res.status(404).json({ error: 'Pillar not found' });
        }
        res.json(pillar);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;
