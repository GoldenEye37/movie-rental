// creating an api to create and manage genres 
const Joi = require('joi');
const mongoose = require('mongoose');
const express = require('express');
const router = express.Router();
const config = require('config');
const genres = require('./routes/genres');
const auth = require('./routes/auth'); 


mongoose.connect('mongodb://localhost/playground')
    .then(() => { console.log('Connected to mongo db successfully....')})
    .catch((error) => {console.error(`Failed to connect to mongo db : ${error}`)});

const app = express();

app.use(express.json());

// register apis 
app.use('/api/v1/genres', genres);
app.use('/api/v1/users', auth);

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Listening on port ${port}`));