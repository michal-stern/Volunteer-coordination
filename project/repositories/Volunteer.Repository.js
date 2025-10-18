
const Repository = require('./Repository.js');
const Volunteers = require('../models/volunteer.model.js');

class VolunteersRepository extends Repository {
    constructor() {
        super(Volunteers);
    }

    async findVolunteerById(id) {
        return await Volunteers.findOne({ id: id });
    }

    async getNewVolunteerId() {
        const lastVolunteer = await Volunteers.findOne().sort({ id: -1 });
        return lastVolunteer ? lastVolunteer.id + 1 : 1;
    }


    async saveVolunteer(volunteer) {
        const newVolunteer = new Volunteers(volunteer);
        await newVolunteer.save();
        return newVolunteer;
    }


    async findById(id) {
        return await Volunteers.findOne({ id });
    }
}

module.exports = new VolunteersRepository();
