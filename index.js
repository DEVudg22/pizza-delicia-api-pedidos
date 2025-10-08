import express from "express";
import bodyParser from "body-parser";
import pedidos from "./routes/pedidos.js";
import cors from "cors";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());
app.use("/pedidos", pedidos);

//GET

app.get("/", (req, res) => {
  console.log("[GET ROUTE]");
  res.send(
    "<h1>BIENVENIDO A LA API DE PEDIDOS, CONTACTE AL ADMINISTRADOR PARA AUTORIZAR SU USO</h1>"
  );
});

//Mensaje de que todo funciona correctamente
app.listen(PORT, () =>
  console.log(`Servidor corriendo en el puerto: http://localhost:${PORT}`)
);
