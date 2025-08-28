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

// Rutas públicas (para testing sin autenticación)
router.get("/public", getCiudadanos);                                           // Lista pública
router.get("/public/:id", param("id").isInt().withMessage("ID inválido"), getCiudadano); // Ver ciudadano público
router.post("/public", ciudadanoValidation, createCiudadano);                    // Crear público

// Rutas protegidas con autenticación
router.get("/", requireAuth, getCiudadanos);
router.get("/:id", requireAuth, param("id").isInt().withMessage("ID inválido"), getCiudadano);
router.post("/", requireAuth, ciudadanoValidation, createCiudadano);
router.put("/:id", requireAuth, param("id").isInt(), ciudadanoValidation, updateCiudadano);
router.delete("/:id", requireAuth, param("id").isInt(), deleteCiudadano);

export default router;
