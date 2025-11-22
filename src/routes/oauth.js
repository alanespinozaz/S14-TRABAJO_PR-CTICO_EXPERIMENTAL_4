const express = require('express');
const passport = require('passport');
const jwt = require('jsonwebtoken');
const router = express.Router();

router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

router.get('/google/callback',
  passport.authenticate('google', { session: false, failureRedirect: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/login` }),
  (req, res) => {
    // req.user es el usuario
    const payload = { id: req.user._id, email: req.user.email, role: req.user.role };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '8h' });
    // Redirigir al frontend con token (en query) — para pruebas
    const redirect = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/oauth-success?token=${token}`;
    res.redirect(redirect);
  }
);

module.exports = router;
