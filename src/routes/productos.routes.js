import { Router } from "express";
import { getProductos, addProducto } from "../controllers/productos.controller.js";

const router = Router();

router.get("/", getProductos);
router.post("/", addProducto);

export default router;
