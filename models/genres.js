const mongoose = require('mongoose');

// Connect to the database
mongoose.connect(
    'mongodb://localhost/playground'
).then(
    () => {console.log('Connected to the DB');}
).catch(
    (err) => {console.log(`Error connecting to the db: ${err}`);}
);


// Create Schema 
const genreSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    }
});

// create a model 
const Genre = mongoose.model('Genre', genreSchema);



/*
----------------------- Methods to Handle Genres ------------------------
*/

async function getGenres() {
    const genres = await Genre.find();
    console.log(`Fetched all genres: ${genres}`);
    return genres;
}


async function getGenre(id) {
    const genre = await Genre
        .findById({_id: id});
    
    if (!genre) {
        return {}; 
    } 

    console.log(`Genre found: ${genre}`);
    return genre; 
}


async function updateGenreName(id, new_name) {
    const course = await Genre.findOneAndUpdate(
        {_id:id}, 
        {
            $set: {
                name: new_name
            }
        }, 
        {new: true}
    );

    console.log(`Successfully updated Genre name to ${new_name}`);    
    return course; 
}


async function deleteGenre(id) {
    const result = await Genre.deleteOne({_id: id});
    console.log('Course deleted')
}


module.exports = {
    getGenres,
    getGenres,
    updateGenreName,
    deleteGenre
};