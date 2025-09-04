const Joi = require('joi');
const mongoose = require('mongoose');

// Mongoose schema
const userSchema = new mongoose.Schema({
    firstName: String,
    lastName: String,
    email: { type: String, unique: true },
    passwordHash: String
});

const User = mongoose.model('User', userSchema);

// Joi schema for registration
const registerSchema = Joi.object({
    firstName: Joi.string().min(8).required(),
    lastName: Joi.string().min(8).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required()  
});

// Joi schema for login
const loginSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required()
});

module.exports = { User, registerSchema, loginSchema };
