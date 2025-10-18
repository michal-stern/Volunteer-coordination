const mongoose = require('mongoose');

const PrioritiesSchema = new mongoose.Schema({
  id: { type: Number, required: true },
  priorityName: String,
});


const Priorities = mongoose.model('priorities', PrioritiesSchema);
module.exports = Priorities