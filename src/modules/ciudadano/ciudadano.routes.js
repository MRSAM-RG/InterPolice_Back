import express from "express";
import {
  getCiudadanos,
  getCiudadano,
  createCiudadano,
  updateCiudadano,
  deleteCiudadano,
} from "./ciudadano.controller.js";
import { body, param } from "express-validator";
import { requireAuth } from "../../middlewares/auth.js";

const router = express.Router();

// Validaciones comunes
const ciudadanoValidation = [
  body('nombre').notEmpty().withMessage('El nombre es obligatorio'),
  body('apellido').notEmpty().withMessage('El apellido es obligatorio'),
  body('cedula').optional().isString().withMessage('La cédula debe ser texto'),
  body('fecha_nacimiento').optional().isDate().withMessage('Formato de fecha inválido'),
];

// Rutas públicas
router.get("/", getCiudadanos);
router.get("/:id", param("id").isInt().withMessage("ID inválido"), getCiudadano);

// Rutas protegidas con JWT
router.post("/", ciudadanoValidation, createCiudadano);
router.put("/:id", param("id").isInt(), ciudadanoValidation, updateCiudadano);
router.delete("/:id", param("id").isInt(), deleteCiudadano);

export default router;
