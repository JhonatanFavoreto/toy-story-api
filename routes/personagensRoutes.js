import express from "express";
import { getAllPersonagens, getPersonagemById, createPersonagem, deletePersonagem, updatePersonagens } from "./../controllers/personagensController.js";

const router = express.Router();

router.get("/", getAllPersonagens);
router.get("/:id", getPersonagemById);
router.post("/", createPersonagem);
router.delete("/:id", deletePersonagem);
router.put("/:id", updatePersonagens);

export default router;