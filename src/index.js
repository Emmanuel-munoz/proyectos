import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import proyectosRouter from "./routes/proyectos.routes.js";

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.get("/api/health", (_req, res) => res.json({ ok: true, time: new Date() }));
app.use("/api/proyectos", proyectosRouter);

// DB + Server
const { PORT = 3000, MONGO_URI } = process.env;

async function empezar() {
  try {
    if (!MONGO_URI) {
      throw new Error("Falta MONGO_URI en variables de entorno");
    }
    await mongoose.connect(MONGO_URI);
    console.log("Conectado a MongoDB Atlas");
    app.listen(PORT, () => {
      console.log(` Servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error(" Error al iniciar la app:", err.message);
    process.exit(1);
  }
}

empezar();
