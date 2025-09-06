import mongoose from "mongoose";

const cartSchema = new mongoose.Schema({
  productos: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
      cantidad: { type: Number, required: true }
    }
  ],
  total: { type: Number, required: true }
}, { timestamps: true });

export default mongoose.model("Cart", cartSchema);
