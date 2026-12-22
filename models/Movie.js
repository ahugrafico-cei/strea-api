import mongoose from "mongoose";

const movieSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    year: {
        type: Number,
        required: true
    },
    genre: {
        type: String,
        required: true
    },
    description: {
        type: String,
        default: ""
    },
    watched: {
        type: Boolean,
        required: true,
        default: false
    },
    userId: {
        type: String,
        required: true
    },
    poster: {
        type: String,
        default: ""
    }
});

const Movie = mongoose.model("Movie", movieSchema);

export default Movie;
