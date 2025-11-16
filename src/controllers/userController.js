const User = require('../models/User');
const bcrypt = require('bcryptjs');

async function findById(id) {
    return User.findById(id).lean();
}

async function createUser(data) {
    const { name, email, password } = data;
    const passwordHash = await bcrypt.hash(password, 10);
    const u = new User({ name, email, passwordHash });
    await u.save();
    return u.toObject();
}

module.exports = { findById, createUser };




