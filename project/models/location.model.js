const mongoose = require('mongoose');

const LocationsSchema = new mongoose.Schema({
  id: { type: Number, required: true },
  locationName: String,

});


const Locations = mongoose.model('locations', LocationsSchema);
module.exports = Locations