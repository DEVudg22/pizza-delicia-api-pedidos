import express from "express";
import bodyParser from "body-parser";
import pedidos from "./routes/pedidos.js";
import cors from "cors";
import mongoose from "mongoose";
import "dotenv/config";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());
app.use("/pedidos", pedidos);
app.use(express.json());

//GET

app.get("/", (req, res) => {
  console.log("[GET ROUTE]");
  res.send(
    "<h1>BIENVENIDO A LA API DE PEDIDOS, CONTACTE AL ADMINISTRADOR PARA AUTORIZAR SU USO</h1>"
  );
});

//CONEXIÓN A MONGODB

mongoose
  .connect(process.env.DB_URI)
  .then(() => console.log("conectado a la base de datos"))
  .catch((e) => console.error(e));

//Mensaje de que todo funciona correctamente
app.listen(PORT, () =>
  console.log(`Servidor corriendo en el puerto: http://localhost:${PORT}`)
);
