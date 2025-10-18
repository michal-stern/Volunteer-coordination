
const Service = require('./Service.js');
const repo = require('../repositories/Volunteer.Repository.js');

class VolunteerService {
    constructor() { }


    async getVolunteerById(id) {
        const volunteer = await repo.findVolunteerById(id);
        if (!volunteer) {
            throw new Error(`Volunteer with id ${id} not found`);
        }
        return volunteer;
    }

    async createVolunteer(firstName, lastName, phone, expertise) {

        const newId = await repo.getNewVolunteerId();


        const newVolunteer = {
            id: newId,
            firstName,
            lastName,
            phone,
            expertise
        };


        const savedVolunteer = await repo.saveVolunteer(newVolunteer);
        return savedVolunteer;
    }
}

module.exports = new VolunteerService();
