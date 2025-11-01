import express from "express";
const router = express.Router();
import pedido from "../models/pedido.mjs";
import mongoose from "mongoose";

router.get("/", (req, res) => {
  pedido
    .find()
    .then((data) => res.json(data))
    .catch((e) => res.json({ message: e }));
});

router.post("/", (req, res) => {
  const delivery = pedido(req.body);
  delivery
    .save()
    .then((data) => {
      res.json(data);
    })
    .catch((e) => res.json({ message: e }));
});

//Actualizar pedido
/*router.patch("/:id", (req, res) => {
  const { id } = req.params;
  const { name, calle, colonia, zipCode, municipio, phone, metodoPago } =
    req.body;
  let pedidoTemp = pedidos.find((pedidos) => pedidos.id === id);
  if (name) pedidoTemp.name = name;
  if (calle) pedidoTemp.calle = calle;
  if (colonia) pedidoTemp.colonia = colonia;
  if (zipCode) pedidoTemp.zipCode = zipCode;
  if (municipio) pedidoTemp.municipio = municipio;
  if (phone) pedidoTemp.phone = phone;
  if (metodoPago) pedidoTemp.metodoPago = metodoPago;
  res.send(`Pedido con ID: ${id} fue actualizado con éxito`);
});*/

export default router;
