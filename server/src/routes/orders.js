const express  = require('express');
const router   = express.Router();
const { db }   = require('../config/firebase');
const { verifyToken } = require('../middleware/auth');
const { FieldValue } = require('firebase-admin/firestore');

const COLLECTION = 'orders';

// POST /api/orders — public (customer places order)
router.post('/', async (req, res) => {
  try {
    const { customerData, items } = req.body;
    if (!customerData || !items || !items.length) {
      return res.status(400).json({ error: 'customerData and items are required' });
    }
    const ref = await db.collection(COLLECTION).add({
      customerData,
      items,
      status:    'new',
      createdAt: FieldValue.serverTimestamp(),
    });
    res.status(201).json({ id: ref.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/orders — protected (admin only)
router.get('/', verifyToken, async (req, res) => {
  try {
    const snap = await db.collection(COLLECTION)
      .orderBy('createdAt', 'desc')
      .get();
    const orders = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/orders/:id — protected
router.get('/:id', verifyToken, async (req, res) => {
  try {
    const doc = await db.collection(COLLECTION).doc(req.params.id).get();
    if (!doc.exists) return res.status(404).json({ error: 'Order not found' });
    res.json({ id: doc.id, ...doc.data() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH /api/orders/:id/status — protected (update status)
router.patch('/:id/status', verifyToken, async (req, res) => {
  try {
    const { status } = req.body;
    if (!status) return res.status(400).json({ error: 'status is required' });
    await db.collection(COLLECTION).doc(req.params.id).update({
      status,
      updatedAt: FieldValue.serverTimestamp(),
    });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
