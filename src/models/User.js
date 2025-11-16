const mongoose = require('mongoose');
const { Schema } = mongoose;

const userSchema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String },
    role: { type: String, enum: ['ADMIN', 'EDITOR', 'USER'], default: 'USER' },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
