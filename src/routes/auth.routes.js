import { Router } from "express";
import Usuario from "../models/Usuario.js";

const router = Router();

// REGISTRO
router.post("/register", async (req, res) => {
  try {
    const { nombre, email, password } = req.body;

    const existe = await Usuario.findOne({ email });
    if (existe) {
      return res.status(400).json({ error: "El correo ya está registrado" });
    }

    const usuario = new Usuario({ nombre, email, password });
    await usuario.save();

    res.json({ msg: "Usuario registrado correctamente" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const usuario = await Usuario.findOne({ email, password });

    if (!usuario) {
      return res.status(404).json({ error: "Credenciales incorrectas" });
    }

    res.json({ msg: "Login correcto", usuario });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
