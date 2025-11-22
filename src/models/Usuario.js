import mongoose from "mongoose";

const UsuarioSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  correo: { type: String, required: true, unique: true },
  password: { type: String },
  googleId: { type: String },
  foto: { type: String }
});

export default mongoose.model("Usuario", UsuarioSchema);
