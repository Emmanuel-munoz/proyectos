import { Router } from "express";
import Proyecto from "../models/Proyecto.js";

const router = Router();

// Crear
router.post("/", async (req, res) => {
  try {
    const { nombre, precio, estado } = req.body;
    const nuevo = await Proyecto.create({ nombre, precio, estado });
    res.status(201).json(nuevo);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Listar todos
router.get("/", async (_req, res) => {
  const proyectos = await Proyecto.find().sort({ createdAt: -1 });
  res.json(proyectos);
});

// Obtener uno
router.get("/:id", async (req, res) => {
  try {
    const proyecto = await Proyecto.findById(req.params.id);
    if (!proyecto) return res.status(404).json({ error: "No encontrado" });
    res.json(proyecto);
  } catch {
    res.status(400).json({ error: "ID inválido" });
  }
});

// Actualizar
router.put("/:id", async (req, res) => {
  try {
    const { nombre, precio, estado } = req.body;
    const actualizado = await Proyecto.findByIdAndUpdate(
      req.params.id,
      { nombre, precio, estado },
      { new: true, runValidators: true }
    );
    if (!actualizado) return res.status(404).json({ error: "No encontrado" });
    res.json(actualizado);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Eliminar
router.delete("/:id", async (req, res) => {
  try {
    const eliminado = await Proyecto.findByIdAndDelete(req.params.id);
    if (!eliminado) return res.status(404).json({ error: "No encontrado" });
    res.json({ ok: true });
  } catch {
    res.status(400).json({ error: "ID inválido" });
  }
});

export default router;
