const express = require('express');
const bcrypt = require('bcrypt');
const { User, registerSchema } = require('../model/user.js'); // adjust path if needed

const router = express.Router();

// Register route
router.post('/api/users', async (req, res) => {
  try {
    // validate body
    const { error } = registerSchema.validate(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    // check if email exists
    const existing = await User.findOne({ email: req.body.email });
    if (existing) return res.status(400).send('Email already registered');

    // hash password
    const hashedPassword = await bcrypt.hash(req.body.password, 10);

    // save user
    const user = new User({
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      email: req.body.email,
      passwordHash: hashedPassword,
    });

    await user.save();
    res.status(201).send('User registered successfully');
  } catch (err) {
    res.status(500).send('Server error');
  }
});
module.exports = router;
