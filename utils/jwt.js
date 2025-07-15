const _ = require('lodash');
const jwt = require('jsonwebtoken'); 
const config = require('config'); 


function generateAuthToken(user) {
    const payload = _.pick(['_id', 'username', 'email']); 

    return jwt.sign(
        payload,
        "some-secret-super-secret-jwt-key"
    )
}

function verifyToken(token) {
    try{
        return jwt.verify(
            token, 
            "some-secret-super-secret-jwt-key"
        );
    }
    catch (err) {
        return null;
    }
}


exports.generateAuthToken = generateAuthToken;
exports.verifyToken = verifyToken;