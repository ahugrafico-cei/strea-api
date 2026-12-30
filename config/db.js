import mongoose from "mongoose";

const conectarDB = async () => {
    try {
        // Comprobar que exista la variable de conexión.
        if (!process.env.MONGODB_URI) {
            throw new Error(
                "La variable MONGODB_URI no está configurada"
            );
        }

        // Conectar con MongoDB Atlas.
        await mongoose.connect(process.env.MONGODB_URI, {
            serverSelectionTimeoutMS: 10000
        });

        console.log("MongoDB Atlas conectado correctamente");

    } catch (error) {
        console.error(
            "Error al conectar con MongoDB:",
            error.message
        );

        process.exit(1);
    }
};

export default conectarDB;
