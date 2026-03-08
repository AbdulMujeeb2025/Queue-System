const mongoose = require('mongoose');

const tokenSchema = new mongoose.Schema({
    tokenNumber: { type: Number, required: true },
    phoneNumber: { type: String, required: true },
    purpose: { type: String, required: true, index: true },
    isUrgent: { type: Boolean, default: false, index: true },
    details: { type: Object },
    status: { type: String, default: 'Waiting', index: true },
    createdAt: { type: Date, default: Date.now, index: true }
});

// compound index to support queue selection queries efficiently
tokenSchema.index({ purpose: 1, status: 1, isUrgent: 1, createdAt: 1 });

const Token = mongoose.model('Token', tokenSchema);

module.exports = Token;
