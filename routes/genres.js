
const express = require('express'); 
const router = express.Router();
const Joi = require('joi');

// functions from modules folder 
const genres_model = require('../models/genres');


// get all genres
router.get('/', (req, res) => {
    const genres = genres_model.getGenres()
        .then((result => {
            res.send(result);
        }))
        .catch((errors) => {
            res.status(500).send(errors);
        }); 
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
    // validate the post data using joi 
    const schema = Joi.object({
        name: Joi.string().min(3).required()
    });

    let result = schema.validate(req.body); 

    if (result.error){
        return res.status(400).send(
            result.error.details[0].message
        );
    }

    // create the genre 
    genres_model.createGenre(req.body)
        .then(model_result => {
            console.log(`Result ${model_result}`);
            if (model_result.success) {
                return res.send('Genre successfully created');
            } else {
                return res.status(500).send(model_result.error);
            }
        })
        .catch(err => {
            return res.status(500).send('An error occurred while creating the genre.');
        });
});

router.delete('/:id', (req, res) => {
    const genre = genres.find(g => g.id === parseInt(req.params.id));
    if (!genre) return res.status(404).send('The genre with the given ID was not found.');

    const index = genres.indexOf(genre);
    genres.splice(index, 1);
    res.send(genre);
});

module.exports = router;