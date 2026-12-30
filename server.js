import express from "express";
import dotenv from "dotenv";
import conectarDB from "./config/db.js";
import movieRoutes from "./routes/movieRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import {
    noEncontrado,
    manejarError
} from "./middlewares/errorMiddleware.js";

dotenv.config();

const servidor = express();

// Ocultar información de Express.
servidor.disable("x-powered-by");

// Configuración CORS.
const origenesPermitidos = [
    "http://localhost:5173",
    "https://strea-frontend.vercel.app"
];

servidor.use((request, response, next) => {
    const origen = request.headers.origin;

    response.setHeader("Vary", "Origin");

    if (origenesPermitidos.includes(origen)) {
        response.setHeader("Access-Control-Allow-Origin", origen);
    }

    response.setHeader(
        "Access-Control-Allow-Methods",
        "GET, POST, PUT, DELETE, OPTIONS"
    );

    response.setHeader(
        "Access-Control-Allow-Headers",
        "Content-Type, Authorization"
    );

    if (request.method === "OPTIONS") {
        return response.sendStatus(204);
    }

    next();
});

// Middleware para recibir datos JSON.
servidor.use(express.json());

// Ruta inicial.
servidor.get("/", (request, response) => {
    response.json({
        mensaje: "API Strea conectando contigo :D"
    });
});

// Rutas de películas.
servidor.use("/api/movies", movieRoutes);

// Rutas de usuarios y autenticación.
servidor.use("/api/users", userRoutes);

// Middleware para rutas no encontradas (404).
servidor.use(noEncontrado);

// Middleware para errores del servidor (500).
servidor.use(manejarError);

const PORT = process.env.PORT || 4000;

// Conectar a MongoDB y levantar el servidor.
conectarDB()
    .then(() => {
        servidor.listen(PORT, () => {
            console.log(`Servidor funcionando en el puerto ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("Error al iniciar el servidor:", error);
        process.exit(1);
    });
