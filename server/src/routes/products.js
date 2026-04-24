const express  = require('express');
const router   = express.Router();
const { db }   = require('../config/firebase');
const { verifyToken } = require('../middleware/auth');
const { FieldValue } = require('firebase-admin/firestore');

const COLLECTION = 'products';

// GET /api/products — public
router.get('/', async (req, res) => {
  try {
    const snap = await db.collection(COLLECTION)
      .orderBy('createdAt', 'desc')
      .get();
    const products = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/products/:id — public
router.get('/:id', async (req, res) => {
  try {
    const doc = await db.collection(COLLECTION).doc(req.params.id).get();
    if (!doc.exists) return res.status(404).json({ error: 'Product not found' });
    res.json({ id: doc.id, ...doc.data() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/products — protected (admin)
router.post('/', verifyToken, async (req, res) => {
  try {
    const { title, description, price, imageUrl, parameters, characteristics } = req.body;
    if (!title || price === undefined) {
      return res.status(400).json({ error: 'title and price are required' });
    }
    const ref = await db.collection(COLLECTION).add({
      title,
      description:     description     || '',
      price:           Number(price),
      imageUrl:        imageUrl        || '',
      parameters:      parameters      || [],
      characteristics: characteristics || [],
      createdAt:       FieldValue.serverTimestamp(),
    });
    res.status(201).json({ id: ref.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/products/:id — protected (admin)
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const { title, description, price, imageUrl, parameters, characteristics } = req.body;
    await db.collection(COLLECTION).doc(req.params.id).update({
      title,
      description:     description     || '',
      price:           Number(price),
      imageUrl:        imageUrl        || '',
      parameters:      parameters      || [],
      characteristics: characteristics || [],
      updatedAt:       FieldValue.serverTimestamp(),
    });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/products/:id — protected (admin)
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    await db.collection(COLLECTION).doc(req.params.id).delete();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
