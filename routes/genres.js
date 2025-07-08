
const express = require('express'); 
const router = express.Router();
const Joi = require('joi');

// functions from modules folder 
const genres_model = require('/models/genres');


// get all genres
router.get('/', (req, res) => {
    res.send(genres_model.genres);
});

// get a genre by id
router.get('/:id', (req, res) => {
    const id = req.params.id;

    const genre = genres.find(
        g => g.id === parseInt(id)
    );
    if (!genre) {
        res.status('400').send('Genre not found');
    }

    res.send(genre);
});

// create a genre
router.post('/', (req, res) => {
    const genre = {
        id: genres.length + 1,
        name: req.body.name
    };
    genres.push(genre);
    res.send(genre);
});

router.delete('/:id', (req, res) => {
    const genre = genres.find(g => g.id === parseInt(req.params.id));
    if (!genre) return res.status(404).send('The genre with the given ID was not found.');

    const index = genres.indexOf(genre);
    genres.splice(index, 1);
    res.send(genre);
});

exports.router = this.router;