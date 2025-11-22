const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const auth = require('../middlewares/auth');

// CREATE
router.post('/', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email) return res.status(400).json({ msg: 'Nombre y email requeridos' });
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ msg: 'Usuario ya existe' });

    const hashed = password ? await bcrypt.hash(password, 10) : null;
    const user = new User({ name, email, password: hashed });
    await user.save();
    const userObj = user.toObject(); delete userObj.password;
    res.status(201).json(userObj);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ ALL (protegida)
router.get('/', auth, async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// READ ONE
router.get('/:id', auth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ msg: 'No encontrado' });
    res.json(user);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// UPDATE
router.put('/:id', auth, async (req, res) => {
  try {
    const updates = { ...req.body };
    if (updates.password) updates.password = await bcrypt.hash(updates.password, 10);
    const user = await User.findByIdAndUpdate(req.params.id, updates, { new: true }).select('-password');
    if (!user) return res.status(404).json({ msg: 'No encontrado' });
    res.json(user);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// DELETE
router.delete('/:id', auth, async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id).select('-password');
    if (!user) return res.status(404).json({ msg: 'No encontrado' });
    res.json({ msg: 'Eliminado', user });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
