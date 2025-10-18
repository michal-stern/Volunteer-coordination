
const Service = require('./Service.js');
const repo = require('../repositories/Request.Repository.js');
const VolunteerRepository = require('../repositories/Volunteer.Repository.js');
const Statuses = require('../models/status.model.js');


class RequestService extends Service {
    constructor() {
        super(repo);
    }


    async getFilteredRequests(locationId, statusId, priorityId) {
        const filters = {};

        if (statusId) {
            const statusData = await this.repo.getStatusById(statusId);
            if (!statusData) {
                throw new Error(`Status with ID '${statusId}' not found`);
            }
            filters.statusId = statusData.id;
        }


        if (locationId) {
            const locationData = await this.repo.getLocationById(locationId);
            if (!locationData) {
                throw new Error(`Location with ID '${locationId}' not found`);
            }
            filters.locationId = locationData.id;
        }


        if (priorityId) {
            const priorityData = await this.repo.getPriorityById(priorityId);
            if (!priorityData) {
                throw new Error(`Priority with ID '${priorityId}' not found`);
            }
            filters.priorityId = priorityData.id;
        }


        return await this.repo.findFilteredRequests(filters);
    }

    async findById(id) {
        return await this.repo.findById(id);
    }


    async assignRequestToVolunteer(requestId, volunteerId) {
        if (!volunteerId) {
            const error = new Error('Volunteer ID is required for assignment.');
            error.status = 400;
            throw error;
        }


        const request = await repo.findById(requestId);
        if (!request) {
            const error = new Error(`Request with ID ${requestId} not found`);
            error.status = 404;
            throw error;
        }


        if (request.volunteerId) {
            return { message: 'הבקשה כבר בטיפול על ידי מתנדב אחר', request };
        }


        const volunteer = await VolunteerRepository.findById(volunteerId);
        if (!volunteer) {
            const error = new Error(`Volunteer with ID ${volunteerId} not found`);
            error.status = 404;
            throw error;
        }

        const statusInProgress = await Statuses.findOne({ statusName: 'בטיפול' });
        if (!statusInProgress) {
            const error = new Error('Status "בטיפול" not found');
            error.status = 404;
            throw error;
        }

        request.volunteerId = volunteerId;
        request.statusId = statusInProgress.id;


        const updatedRequest = await repo.update(requestId, request);

        return { message: 'הבקשה שויכה בהצלחה למתנדב', request: updatedRequest };
    }
}

module.exports = new RequestService();
