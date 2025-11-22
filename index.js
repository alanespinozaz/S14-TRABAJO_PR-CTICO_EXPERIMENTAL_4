// 🔥 1) Cargar dotenv ANTES que todo
import dotenv from "dotenv";
dotenv.config();

// 🔥 2) Luego importa todo lo demás
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import passport from "passport";

// 🔥 3) Passport SIEMPRE después de dotenv
import "./src/config/passport.js";

import authRoutes from "./src/routes/auth.routes.js";
import googleRoutes from "./src/routes/google.routes.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(passport.initialize());

app.use("/api/auth", authRoutes);
app.use("/auth", googleRoutes);

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("Conectado a MongoDB"))
  .catch((error) => console.log("Error al conectar:", error));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log("Servidor corriendo correctamente");
  console.log(`Servidor en puerto ${PORT}`);
});
