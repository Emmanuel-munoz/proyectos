import mongoose from "mongoose";

const ProyectoSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, "El nombre es obligatorio"],
      trim: true,
      minlength: [2, "El nombre es muy corto"]
    },
    precio: {
      type: Number,
      required: [true, "El precio es obligatorio"],
      min: [0, "El precio no puede ser negativo"]
    },
    estado: {
      type: String,
      enum: ["pendiente", "en progreso", "completado"],
      default: "pendiente"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Proyecto", ProyectoSchema);
