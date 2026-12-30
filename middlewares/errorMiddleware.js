// Middleware para rutas no encontradas (404).
const noEncontrado = (request, response, next) => {
    response.status(404).json({
        mensaje: "Ruta no encontrada"
    });
};

// Middleware general para gestionar errores.
const manejarError = (error, request, response, next) => {
    console.error(error.stack || error.message);

    const estado = error.statusCode || error.status || 500;

    response.status(
        estado >= 400 && estado < 600 ? estado : 500
    ).json({
        mensaje: estado >= 500
            ? "Error interno del servidor"
            : error.message
    });
};

export { noEncontrado, manejarError };
