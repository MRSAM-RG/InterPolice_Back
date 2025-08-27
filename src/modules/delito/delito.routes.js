import express from "express";
import {
    getDelitos,
    getDelito,
    createDelito,
    updateDelito,
    deleteDelito
} from "./delito.controller.js";

const router = express.Router();

router.get("/", getDelitos);
router.get("/:id", getDelito);
router.post("/", createDelito);
router.put("/:id", updateDelito);
router.delete("/:id", deleteDelito);

export default router;
