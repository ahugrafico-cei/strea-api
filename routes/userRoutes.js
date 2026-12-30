import express from "express";

import {
    registrarUsuario,
    iniciarSesion
} from "../controllers/userController.js";

const router = express.Router();

// Registrar un usuario.
router.post("/register", registrarUsuario);

// Iniciar sesión.
router.post("/login", iniciarSesion);

export default router;