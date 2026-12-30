import User from "../models/User.js";
import jwt from "jsonwebtoken";

// Generar token de autenticación.
const generarToken = (id) => {
    return jwt.sign(
        { id: id.toString() },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );
};

// Registrar un nuevo usuario.
const registrarUsuario = async (request, response) => {
    try {
        const { name, email, password } = request.body;

        // Validar los datos recibidos.
        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string" ||
            !name.trim() ||
            !email.trim() ||
            !password.trim()
        ) {
            return response.status(400).json({
                mensaje: "Debes completar todos los campos"
            });
        }

        const nombreNormalizado = name.trim();
        const correoNormalizado = email.trim().toLowerCase();

        // Validar los datos.
        if (nombreNormalizado.length < 2 || nombreNormalizado.length > 60) {
            return response.status(400).json({
                mensaje: "El nombre debe tener entre 2 y 60 caracteres"
            });
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correoNormalizado)) {
            return response.status(400).json({
                mensaje: "El correo electrónico no es válido"
            });
        }

        if (password.length < 8 || password.length > 72) {
            return response.status(400).json({
                mensaje: "La contraseña debe tener entre 8 y 72 caracteres"
            });
        }

        // Comprobar la configuración del JWT.
        if (!process.env.JWT_SECRET) {
            console.error("JWT_SECRET no está configurado");

            return response.status(500).json({
                mensaje: "Error de configuración del servidor"
            });
        }

        // Comprobar si el correo ya está registrado.
        const usuarioExistente = await User.findOne({
            email: correoNormalizado
        });

        if (usuarioExistente) {
            return response.status(409).json({
                mensaje: "Este correo electrónico ya está registrado"
            });
        }

        // Crear el usuario.
        const nuevoUsuario = new User({
            name: nombreNormalizado,
            email: correoNormalizado,
            password
        });

        await nuevoUsuario.save();

        // Generar token de autenticación.
        const token = generarToken(nuevoUsuario._id);

        response.status(201).json({
            mensaje: "Usuario registrado correctamente",
            token,
            usuario: {
                id: nuevoUsuario._id,
                name: nuevoUsuario.name,
                email: nuevoUsuario.email
            }
        });

    } catch (error) {
        console.error("Error al registrar usuario:", error.message);

        if (error.code === 11000) {
            return response.status(409).json({
                mensaje: "Este correo electrónico ya está registrado"
            });
        }

        response.status(500).json({
            mensaje: "Error al registrar el usuario"
        });
    }
};

// Iniciar sesión de un usuario.
const iniciarSesion = async (request, response) => {
    try {
        const { email, password } = request.body;

        // Validar las credenciales recibidas.
        if (
            typeof email !== "string" ||
            typeof password !== "string" ||
            !email.trim() ||
            !password
        ) {
            return response.status(400).json({
                mensaje: "Debes introducir un correo y una contraseña válidos"
            });
        }

        if (!process.env.JWT_SECRET) {
            console.error("JWT_SECRET no está configurado");

            return response.status(500).json({
                mensaje: "Error de configuración del servidor"
            });
        }

        // Buscar al usuario incluyendo su contraseña cifrada.
        const usuario = await User.findOne({
            email: email.trim().toLowerCase()
        }).select("+password");

        if (!usuario) {
            return response.status(401).json({
                mensaje: "Correo o contraseña incorrectos"
            });
        }

        // Verificar la contraseña.
        const passwordCorrecta = await usuario.compararPassword(password);

        if (!passwordCorrecta) {
            return response.status(401).json({
                mensaje: "Correo o contraseña incorrectos"
            });
        }

        const token = generarToken(usuario._id);

        response.status(200).json({
            mensaje: "Inicio de sesión correcto",
            token,
            usuario: {
                id: usuario._id,
                name: usuario.name,
                email: usuario.email
            }
        });

    } catch (error) {
        console.error("Error al iniciar sesión:", error.message);

        response.status(500).json({
            mensaje: "Error al iniciar sesión"
        });
    }
};

export { registrarUsuario, iniciarSesion };
