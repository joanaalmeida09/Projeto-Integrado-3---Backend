const express = require("express");
const router = express.Router();
const propostasOcultasController = require("../controllers/propostas_ocultas_controller");

// ✅ GET: Listar por admin (ESSENCIAL)
router.get("/admin/:id", propostasOcultasController.listarPorAdmin);

// GET: Listar todas
router.get("/", propostasOcultasController.listar);

// POST: Ocultar
router.post("/", propostasOcultasController.criar);

// DELETE: Mostrar novamente
router.delete("/:id_proposta", propostasOcultasController.remover);

module.exports = router;
