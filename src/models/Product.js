import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  nombre: { type: String, required: true },
  precio: { type: Number, required: true },
  stock: { type: Number, required: true },
  marca: { type: String },
  categoria: { type: String },
  descripcionCorta: { type: String },
  descripcionLarga: { type: String },
  envioSinCargo: { type: Boolean, default: false },
  edadDesde: { type: Number },
  edadHasta: { type: Number },
  foto: { type: String }
}, { timestamps: true });

export default mongoose.model("Product", productSchema);
