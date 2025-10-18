
const mongoose = require('mongoose');

const VolunteersSchema = new mongoose.Schema({
    id: { type: Number, required: true },
    firstName: String,
    lastName: String,
    phone: String,
    expertise: [String],
}, { versionKey: false }
);

const Volunteers = mongoose.model('volunteers', VolunteersSchema);

module.exports = Volunteers;
