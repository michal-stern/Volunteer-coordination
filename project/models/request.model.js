const mongoose = require('mongoose');

const RequestsSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    volunteerId: { type: Number, default: null, required: false },
    problemDescription: { type: String, required: true },
    contactPhone: { type: String, required: true },
    locationId: { type: Number, required: true },
    statusId: { type: Number, required: true },
    priorityId: { type: Number, required: true }
  }, { versionKey: false }
);


const Requests = mongoose.model('help_requests', RequestsSchema);
module.exports = Requests;
