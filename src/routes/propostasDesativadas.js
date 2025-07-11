const express = require("express");
const router = express.Router();
const controller = require("../controllers/propostasDesativadas_controller");

router.get("/empresa/:id", controller.getByEmpresa);
router.post("/", controller.create);
router.delete("/:id", controller.delete);

module.exports = router;
