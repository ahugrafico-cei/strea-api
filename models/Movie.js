import mongoose from "mongoose";

const movieSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        year: {
            type: Number,
            required: true,
            min: 1888,
            max: 2100
        },

        genre: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            default: "",
            trim: true
        },

        status: {
            type: String,
            enum: ["vista", "pendiente", "por-ver"],
            default: "pendiente"
        },

        watched: {
            type: Boolean,
            required: true,
            default: false
        },

        userId: {
            type: String,
            required: true,
            index: true
        },

        poster: {
            type: String,
            default: "",
            trim: true
        }
    },
    {
        timestamps: true
    }
);

const Movie = mongoose.model("Movie", movieSchema);

export default Movie;
