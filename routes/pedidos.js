import express from "express";
import { v4 as uuidv4 } from "uuid";
const router = express.Router();

//Pedidos de prueba
let pedidos = [
  {
    id: "1",
    name: "Juan Perez",
    calle: "Principal 5",
    colonia: "Centro",
    zipCode: "28280",
    municipio: "Guadalajara",
    phone: "3335654898",
    metodoPago: "efectivo",
    productos: [
      { name: "Hawaiana chica", cantidad: 1, value: 120 },
      { name: "Tiramisu", cantidad: 1, value: 75 },
      { name: "Capuchino", cantidad: 1, value: 60 },
    ],
    total: 300,
  },

  {
    id: "2",
    name: "John Doe",
    calle: "Secundaria 2",
    colonia: "Benito Juádez",
    zipCode: "28987",
    municipio: "Guadalajara",
    phone: "3339654521",
    metodoPago: "Tarjeta",
    productos: [
      { name: "Hawaiana mediana", cantidad: 1, value: 130 },
      { name: "Peperoni mediana", cantidad: 1, value: 110 },
    ],
    total: 240,
  },
  {
    id: "3",
    name: "Jose Landa",
    calle: "Terciaria 3",
    colonia: "Lázaro Cárdenas",
    zipCode: "28412",
    municipio: "Tlaquepaque",
    phone: "3387456532",
    metodoPago: "Tarjeta",
    productos: [{ name: "Napolitana grande", cantidad: 1, value: 170 }],
    total: 170,
  },
];

// Obtener todos los pedidos
router.get("/", (req, res) => {
  res.send(pedidos);
});

//Añadir peliculas

router.post("/", (req, res) => {
  const pedido = req.body;
  pedidos.push({ ...pedido, id: uuidv4() });
  res.send(`${pedidos.name} ha sido añadido con éxito`);
});

//Consultar pedido por medio de su id

router.get("/:id", (req, res) => {
  const { id } = req.params;
  const pedido = pedidos.find((pedidos) => pedidos.id === id);
  res.send(pedido);
});

//Eliminar un pedido

router.delete("/:id", (req, res) => {
  const { id } = req.params;
  const pedidosTemp = pedidos.filter((pedidos) => pedidos.id !== id);
  pedidos = pedidosTemp;
  res.send(`Pedido con id: ${id} Fue eliminado con éxito`);
});

//Actualizar pedido
router.patch("/:id", (req, res) => {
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
});

export default router;
