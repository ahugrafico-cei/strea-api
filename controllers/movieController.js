
import mongoose from "mongoose";
import Movie from "../models/Movie.js";

// Obtener todas las películas del usuario autenticado.
const obtenerPeliculas = async (request, response) => {
    try {
        const peliculas = await Movie.find({
            userId: request.usuario.id
        });

        response.status(200).json(peliculas);
    } catch (error) {
        console.error("Error al obtener películas:", error.message);

        response.status(500).json({
            mensaje: "Error al obtener las películas"
        });
    }
};

// Obtener una película por ID.
const obtenerPelicula = async (request, response) => {
    try {
        const { id } = request.params;

        if (!mongoose.isValidObjectId(id)) {
            return response.status(400).json({
                mensaje: "Identificador de película no válido"
            });
        }

        const pelicula = await Movie.findOne({
            _id: id,
            userId: request.usuario.id
        });

        if (!pelicula) {
            return response.status(404).json({
                mensaje: "Película no encontrada"
            });
        }

        response.status(200).json(pelicula);
    } catch (error) {
        console.error("Error al obtener la película:", error.message);

        response.status(500).json({
            mensaje: "Error al obtener la película"
        });
    }
};

// Crear una película.
const crearPelicula = async (request, response) => {
    try {
        const {
            title,
            year,
            genre,
            description,
            status,
            watched,
            poster
        } = request.body;

        const peliculaVista = watched === true;

        const nuevaPelicula = new Movie({
            title,
            year,
            genre,
            description,
            status: peliculaVista ? "vista" : (status || "pendiente"),
            watched: peliculaVista,
            poster,
            userId: request.usuario.id
        });

        const peliculaGuardada = await nuevaPelicula.save();

        response.status(201).json(peliculaGuardada);
    } catch (error) {
        console.error("Error al crear la película:", error.message);

        response.status(400).json({
            mensaje: "Error al crear la película"
        });
    }
};

// Actualizar una película.
const actualizarPelicula = async (request, response) => {
    try {
        const { id } = request.params;

        if (!mongoose.isValidObjectId(id)) {
            return response.status(400).json({
                mensaje: "Identificador de película no válido"
            });
        }

        const camposPermitidos = [
            "title",
            "year",
            "genre",
            "description",
            "status",
            "watched",
            "poster"
        ];

        const datosActualizacion = {};

        camposPermitidos.forEach((campo) => {
            if (request.body[campo] !== undefined) {
                datosActualizacion[campo] = request.body[campo];
            }
        });

        // Sincronizar el estado con el campo watched.
        if (typeof datosActualizacion.watched === "boolean") {
            datosActualizacion.status = datosActualizacion.watched
                ? "vista"
                : "pendiente";
        } else if (typeof datosActualizacion.status === "string") {
            datosActualizacion.watched =
                datosActualizacion.status === "vista";
        }

        const peliculaActualizada = await Movie.findOneAndUpdate(
            {
                _id: id,
                userId: request.usuario.id
            },
            datosActualizacion,
            {
                new: true,
                runValidators: true
            }
        );

        if (!peliculaActualizada) {
            return response.status(404).json({
                mensaje: "Película no encontrada"
            });
        }

        response.status(200).json(peliculaActualizada);
    } catch (error) {
        console.error("Error al actualizar la película:", error.message);

        response.status(400).json({
            mensaje: "Error al actualizar la película"
        });
    }
};

// Eliminar una película.
const eliminarPelicula = async (request, response) => {
    try {
        const { id } = request.params;

        if (!mongoose.isValidObjectId(id)) {
            return response.status(400).json({
                mensaje: "Identificador de película no válido"
            });
        }

        const peliculaEliminada = await Movie.findOneAndDelete({
            _id: id,
            userId: request.usuario.id
        });

        if (!peliculaEliminada) {
            return response.status(404).json({
                mensaje: "Película no encontrada"
            });
        }

        response.status(200).json({
            mensaje: "Película eliminada correctamente"
        });
    } catch (error) {
        console.error("Error al eliminar la película:", error.message);

        response.status(500).json({
            mensaje: "Error al eliminar la película"
        });
    }
};

export {
    obtenerPeliculas,
    obtenerPelicula,
    crearPelicula,
    actualizarPelicula,
    eliminarPelicula
};
