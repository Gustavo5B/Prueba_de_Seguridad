import { pool } from "../config/db.js";

export const getProductos = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Productos");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener productos" });
  }
};

export const addProducto = async (req, res) => {
  const { nombre, descripcion, precio, stock } = req.body;

  if (!nombre || precio == null) {
    return res.status(400).json({ message: "Nombre y precio son obligatorios" });
  }

  try {
    const [result] = await pool.query(
      "INSERT INTO Productos (nombre, descripcion, precio, stock) VALUES (?, ?, ?, ?)",
      [nombre, descripcion || "", precio, stock || 0]
    );

    res.status(201).json({ message: "Producto agregado ✅", id: result.insertId });
  } catch (error) {
    res.status(500).json({ message: "Error al agregar producto" });
  }
};
