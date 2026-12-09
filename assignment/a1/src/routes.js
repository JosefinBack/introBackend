import express from 'express';

const router = express.Router();

router.get('/', function (req, res) {
    res.json({ message: 'HELLO WORLD' });
});

export default router; 