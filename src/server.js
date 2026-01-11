import express from "express";
import dotenv from "dotenv";
import cors from "cors"; // ✅ Importamos CORS
import productosRoutes from "./routes/productos.routes.js";

dotenv.config();
const app = express();

// Middleware
app.use(cors()); // ✅ Esto permite que Angular (u otros orígenes) puedan hacer peticiones
app.use(express.json());

// Rutas
app.use("/api/productos", productosRoutes);

// Levantar servidor
app.listen(process.env.PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${process.env.PORT}`);
});
