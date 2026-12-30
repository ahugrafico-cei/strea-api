import jwt from "jsonwebtoken";
import mongoose from "mongoose";

// Verificar que el usuario esté autenticado.
const protegerRuta = (request, response, next) => {
    try {
        const autorizacion = request.headers.authorization;

        // Comprobar que existe el encabezado Bearer.
        if (
            !autorizacion ||
            !autorizacion.startsWith("Bearer ")
        ) {
            return response.status(401).json({
                mensaje: "Debes iniciar sesión para realizar esta acción"
            });
        }

        // Comprobar la configuración del servidor.
        if (!process.env.JWT_SECRET) {
            console.error("JWT_SECRET no está configurado");

            return response.status(500).json({
                mensaje: "Error de configuración de autenticación"
            });
        }

        // Extraer el token.
        const token = autorizacion.slice(7).trim();

        if (!token) {
            return response.status(401).json({
                mensaje: "Token de autenticación no válido"
            });
        }

        // Verificar el token JWT.
        const datosUsuario = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Comprobar que el identificador sea válido.
        if (
            !datosUsuario.id ||
            !mongoose.isValidObjectId(datosUsuario.id)
        ) {
            return response.status(401).json({
                mensaje: "Token de autenticación no válido"
            });
        }

        // Guardar el identificador del usuario autenticado.
        request.usuario = {
            id: datosUsuario.id
        };

        next();

    } catch (error) {
        return response.status(401).json({
            mensaje: "Sesión inválida o expirada. Inicia sesión nuevamente"
        });
    }
};

export { protegerRuta };
