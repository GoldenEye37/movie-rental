const express = require('express'); 
const router = express.Router();
const Joi = require('joi');

const user_model = require('../models/users');

function validateRegistrationPayload(payload) {
    const schema = Joi.object({
        username: Joi.string().required().trim().min(5).max(25), 
        email: Joi.string().email().required(),
        password: Joi.string()
            .min(8)
            .pattern(
                new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])')
            )
            .required()
            .messages({
                'string.pattern.base': 'Password must contain at least one lowercase letter, one uppercase letter, one number, and one special character'
            })
    });

    return schema.validate(payload);
}

// register users API 
router.post('/register', (req, res) => {
    const payload = req.body

    // validate payload using joi 
    const result = validateRegistrationPayload(payload); 

    if (result.error) {
        return res.status(400).send(
            result.error.details[0].message
        );
    }

    // check if user name is not alreay taken 
    const existing_user = user_model.checkIfUserExists(payload); 

    if (existing_user) {
        return res.status(400).send(
            'Username or email already taken'
        )
    }

    // create user 
    user_model.createUser(payload)
        .then(model_result => {
            console.log(`Result ${model_result}`);
            if (model_result.success) {
                return res.send('User created successfully!');
            } else {
                return res.status(500).send(model_result.error);
            }
        })
        .catch(err => {
            return res.status(500).send('An Internal Error occurred while registering user.');
        });
});



// Login Users 

// Reset Password 