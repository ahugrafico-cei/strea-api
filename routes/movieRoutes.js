import express from "express";

import {
    obtenerPeliculas,
    obtenerPelicula,
    crearPelicula,
    actualizarPelicula,
    eliminarPelicula
} from "../controllers/movieController.js";

import { protegerRuta } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Todas las operaciones requieren autenticación.

// Consultar todas las películas del usuario.
router.get("/", protegerRuta, obtenerPeliculas);

// Consultar una película por ID.
router.get("/:id", protegerRuta, obtenerPelicula);

// Crear una película.
router.post("/", protegerRuta, crearPelicula);

// Actualizar una película.
router.put("/:id", protegerRuta, actualizarPelicula);

// Eliminar una película.
router.delete("/:id", protegerRuta, eliminarPelicula);

export default router;
