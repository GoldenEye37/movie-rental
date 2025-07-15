const mongoose = require('mongoose');
const genreModel = require('./genres');
const { required } = require('joi');

const Movie = mongoose.model('Movies', new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true, 
        minLength: 5,
        maxLength: 255
    },
    genre: {
        type: genreModel.genreSchema,
        required: true
    },
    numberInStock: {
        type: Number, 
        required: true
    },
    dailyRentalRate: {
        type: Number, 
        required: true
    }
}));


