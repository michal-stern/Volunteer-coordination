
const Controller = require('./Controller.js');
const VolunteerService = require('../services/VolunteerService.js');

class VolunteerController extends Controller {
    constructor() {
        super(VolunteerService);
    }

    async getVolunteerById(req, res) {
        try {
            const volunteer = await this.service.getVolunteerById(req.params.id);
            res.json(volunteer);
        } catch (error) {
            res.status(404).json({ message: error.message });
        }
    }

    async createVolunteer(req, res) {
        const { firstName, lastName, phone, expertise } = req.body;

        try {
            // בדיקות תקינות
            if (!firstName || !lastName || !phone || !Array.isArray(expertise) || expertise.length === 0) {
                return res.status(400).json({
                    message: 'All fields are required: firstName, lastName, phone, and specialties (array).'
                });
            }

            const newVolunteer = await this.service.createVolunteer(firstName, lastName, phone, expertise);
            res.status(201).json({ id: newVolunteer.id });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
}

module.exports = new VolunteerController();
