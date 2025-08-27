import express from "express";
import {
    getAmonestaciones,
    getAmonestacion,
    createAmonestacion,
    updateAmonestacion,
    deleteAmonestacion
} from "./amonestacion.controller.js";

const router = express.Router();

router.get("/", getAmonestaciones);
router.get("/:id", getAmonestacion);
router.post("/", createAmonestacion);
router.put("/:id", updateAmonestacion);
router.delete("/:id", deleteAmonestacion);

export default router;
