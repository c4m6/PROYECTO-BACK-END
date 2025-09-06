import Cart from "../models/Cart.js";
import Product from "../models/Product.js";

export const saveCart = async (req, res) => {
  try {
    const { productos } = req.body; 

    console.log("🛒 Carrito recibido:", productos);

    let total = 0;
    for (const item of productos) {
      const product = await Product.findById(item.productId);
      if (!product) return res.status(404).json({ message: `Producto ${item.productId} no encontrado` });
      total += product.precio * item.cantidad;
    }

    const newCart = new Cart({ productos, total });
    await newCart.save();

    res.status(201).json({ message: "Carrito almacenado correctamente", cart: newCart });
  } catch (error) {
    console.error("❌ Error al guardar carrito:", error);
    res.status(400).json({ message: "Error al guardar carrito", error });
  }
};
