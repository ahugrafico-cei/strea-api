import mongoose from "mongoose";
import bcrypt from "bcryptjs";

// Esquema de usuarios de Strea.
const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 60
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            maxlength: 254,
            match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        },

        password: {
            type: String,
            required: true,
            select: false,
            minlength: 8
        }
    },
    {
        timestamps: true
    }
);

// Encriptar la contraseña antes de guardar el usuario.
userSchema.pre("save", async function () {
    if (!this.isModified("password")) {
        return;
    }

    this.password = await bcrypt.hash(this.password, 12);
});

// Comparar la contraseña introducida con el hash almacenado.
userSchema.methods.compararPassword = async function (passwordIntroducida) {
    return await bcrypt.compare(passwordIntroducida, this.password);
};

// Crear el modelo de usuario.
const User = mongoose.model("User", userSchema);

export default User;
