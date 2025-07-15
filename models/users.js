const bcrypt = require('bycrypt');
const { object } = require('joi');
const mongoose = require('mongoose'); 

const userSchema = new mongoose.Schema({
    username: {
        type: String, 
        required: true,
        minLength: 5,
        maxLength: 25, 
        unique: true, 
        trim: true
    }, 
    email: {
        type: String, 
        required: true,
        minLength: 5,
        maxLength: 25, 
        unique: true, 
        validate: {
            validator: function(email) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                return emailRegex.test(value);
            }, 
            message: 'Please enter a valid email address!'
        }
    }, 
    password: {
        type: String, 
        required: true,
        minLength: 8,
        maxLength: 1024
    }
});

async function hashPassword(next) {
    if (!this.isModified('password')) return next();
    
    try {
        const salt = await bcrypt.genSalt(12);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (error) {
        next(error);
    }
}


async function checkPassword(password) {
    return bcrypt.compare(candidatePassword, password);
}

userSchema.pre('save', hashPassword);

const User = mongoose.model('Users', userSchema);

async function createUser(payload) {
    const user = new User({
        username: payload.username,
        email: payload.email,
        password: payload.password
    });

    try {
        const saved_user = await user.save();
        console.log(`Successfully saved a new user: ${saved_user}`);
        return {
            success: true,
            object: saved_user
        };
    } catch (ex) {
        console.log(`Failed to create user: ${ex}`);
        return {
            success: false,
            errors: ex.errors
        };
    }
}

async function getUserByUserName(username) {
    const user = User.findOne({username: username}); 

    if (!user) {
        return {
            success: false, 
            errors: 'User not found!'
        }
    }

    return {
        success: true, 
        object: user
    }
}

async function getUserByID(id) {
    const user = User.findOne({_id: id}); 

    if (!user) {
        return {
            success: false, 
            errors: 'User not found!'
        }
    }

    return {
        success: true, 
        object: user
    }
}


async function checkIfUserExits(payload) {
    const user = await User.findOne({
        $or: [
            {username: payload.username}, 
            {email: payload.email}
        ]
    }); 

    return user; 
}

exports = {
    checkPassword,
    checkIfUserExists,
    getUserByID,
    getUserByUserName,
    createUser,
    getUser,
    User
};
