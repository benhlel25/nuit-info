import express from 'express';
import Content from '../models/Content.js';

const router = express.Router();

// GET all content
router.get('/', async (req, res) => {
    try {
        const content = await Content.find();
        res.json(content);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET content by section
router.get('/section/:section', async (req, res) => {
    try {
        const content = await Content.findOne({ section: req.params.section });
        if (!content) {
            return res.status(404).json({ error: 'Content not found' });
        }
        res.json(content);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;
