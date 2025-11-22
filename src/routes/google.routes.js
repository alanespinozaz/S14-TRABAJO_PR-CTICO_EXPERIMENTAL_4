import express from "express";
import passport from "passport";

const router = express.Router();

// Iniciar login con Google
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

// Callback
router.get(
  "/google/callback",
  passport.authenticate("google", { failureRedirect: "/auth/google/failure" }),
  (req, res) => {
    const { usuario, token } = req.user;

    res.json({
      msg: "Login con Google correcto",
      usuario,
      token,
    });
  }
);

// Error de login
router.get("/google/failure", (req, res) => {
  res.status(401).json({ msg: "Error al iniciar sesión con Google" });
});

export default router;
