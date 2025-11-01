import mongoose from "mongoose";

const pedidoSchema = mongoose.Schema({
  name: {
    type: String,
  },
  calle: {
    type: String,
  },
  colonia: {
    type: String,
  },
  zipCode: {
    type: String,
  },
  municipio: {
    type: String,
  },
  phone: {
    type: String,
  },
  metodoPago: {
    type: String,
  },
  productos: [
    { productName: String, size: String, quantity: Number, price: Number },
  ],
  total: {
    type: Number,
  },
  date: {
    type: String,
  },
  time: {
    type: String,
  },
});

const pedido = mongoose.model("pedido", pedidoSchema);
export default pedido;
