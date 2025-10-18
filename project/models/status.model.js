const mongoose = require('mongoose');

const StatusesSchema = new mongoose.Schema({
    id: { type: Number, required: true },
    statusName: String,
});

const Statuses = mongoose.model('statuses', StatusesSchema);
module.exports = Statuses;
