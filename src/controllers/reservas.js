function crearControladorReservas(servicio) {
  return {
    async listado(req, res, next) {
      try {
        const { datos: reservas } = await servicio.listar();
        return res.render("reservas/lista", {
          titulo: "Listado",
          reservas,
        });
      } catch (error) {
        return next(error);
      }
    },

    formulario(req, res) {
      return res.render("reservas/nueva", {
        titulo: "Nueva reserva",
        error: null,
        valores: {},
      });
    },

    async detalle(req, res, next) {
      try {
        const reserva = await servicio.buscarPorId(req.params.id);
        if (!reserva) {
          return res
            .status(404)
            .render("no_encontrados", { titulo: "No encontrado" });
        }
        return res.render("reservas/detalle", { titulo: "Detalle", reserva });
      } catch (error) {
        if (error.name === "CastError") {
          return res
            .status(404)
            .render("no_encontrados", { titulo: "No encontrado" });
        }
        return next(error);
      }
    },

    async crear(req, res, next) {
      try {
        const reserva = await servicio.crear(req.reservaValidada);

        if (!reserva) {
          return res
            .status(404)
            .render("no_encontrados", { titulo: "No encontrado" });
        }
        return res.render("reservas/editar", {
          titulo: "Editar reserva",
          reserva,
          error: null,
        });
      } catch (error) {
        if (error.name === "CastError") {
          return res.status(400).render("no_encontrados", {
            titulo: "No encontrado",
          });
        }
        return next(error);
      }
    },

    async editar(req, res, next) {
      try {
        const reserva = await servicio.buscarPorId(req.params.id);
        if (!reserva) {
          return res
            .status(404)
            .render("no_encontrados", { titulo: "No encontrado" });
        }
        return res.render("reservas/editar", {
          titulo: "Editar",
          reserva,
          error: null,
        });
      } catch (error) {
        if (error.name === "CastError") {
          return res
            .status(404)
            .render("no_encontrados", { titulo: "No encontrado" });
        }
        return next(error);
      }
    },

    async guardarEdicion(req, res, next) {
      try {
        const datos = {
          estudiante: req.body.estudiante,
          email: req.body.email,
          sala: req.body.sala,
          fecha: req.body.fecha,
          turno: req.body.turno,
          personas: req.body.personas,
          estado: req.body.estado,
        };

        const reserva = await servicio.actualizarCompleta(req.params.id, datos);

        if (!reserva) {
          return res.status(404).render("no_encontrados", {
            titulo: "No encontrado",
          });
        }
        return res.redirect(303, "/reservas");
      } catch (error) {
        if (error.name === "ValidationError" || error.name === "CastError") {
          return res.status(400).render("reservas/editar", {
            titulo: "Editar",
            reserva: {
              _id: req.params.id,
              estudiante: req.body.estudiante,
              email: req.body.email,
              sala: req.body.sala,
              fecha: req.body.fecha,
              turno: req.body.turno,
              personas: req.body.personas,
              estado: req.body.estado,
            },
            error: "Datos inválidos",
          });
        }
        return next(error);
      }
    },
  };
}

module.exports = crearControladorReservas;
