import express from "express";
import {
    getEstados,
    getEstado,
    createEstado,
    updateEstado,
    deleteEstado
} from "./estado.controller.js";

const router = express.Router();

router.get("/", getEstados);
router.get("/:id", getEstado);
router.post("/", createEstado);
router.put("/:id", updateEstado);
router.delete("/:id", deleteEstado);

export default router;