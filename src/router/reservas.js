const express = require("express");
const {
  prepararAreaReservas,
  validarReserva,
} = require("../middleware/reservas");

function crearRouterReservas(controlador) {
  const router = express.Router();

  router.use(prepararAreaReservas);

  router.get("/", controlador.listado);
  router.get("/nueva", controlador.formulario);
  router.get("/:id/editar", controlador.editar);
  router.post("/:id/editar", controlador.guardarEdicion);
  router.get("/:id", controlador.detalle);
  router.post("/", validarReserva, controlador.crear);

  return router;
}

module.exports = crearRouterReservas;
