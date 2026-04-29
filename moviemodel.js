const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },

    director: {
        type: String,
        required: true,
    },

    releaseYear: {
        type: Number,
        required: true,
    },

    genre: String,

    imdbRating: {
        type: Number,
        min: 0,
        max: 10,
    },

    isAvailable: {
        type: Boolean,
        default: true,
    },
});

module.exports = mongoose.model('Movie', movieSchema);