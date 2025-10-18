
const Repository = require('./Repository.js');
const Requests = require('../models/request.model.js');
const Locations = require('../models/location.model.js');
const Priorities = require('../models/priority.model.js');
const Statuses = require('../models/status.model.js');
const Volunteers = require('../models/volunteer.model.js');

class RequestsRepository extends Repository {
    constructor() {
        super(Requests);
    }

    async getLocationById(locationId) {
        return await Locations.findOne({ id: locationId });
    }

    async getStatusById(statusId) {
        return await Statuses.findOne({ id: statusId });
    }

    async getPriorityById(priorityId) {
        return await Priorities.findOne({ id: priorityId });
    }

    async getVolunteerById(volunteerId) {
        return await Volunteers.findOne({ id: volunteerId });
    }

    async findFilteredRequests(filters) {
        const requests = await Requests.find(filters);


        return await Promise.all(requests.map(async (request) => {
            const locationData = await this.getLocationById(request.locationId);
            const statusData = await this.getStatusById(request.statusId);
            const priorityData = await this.getPriorityById(request.priorityId);
            const volunteerData = request.volunteerId ? await this.getVolunteerById(request.volunteerId) : null;

            return {
                ...request.toObject(),
                locationName: locationData ? locationData.locationName : null,
                statusName: statusData ? statusData.statusName : null,
                priorityName: priorityData ? priorityData.priorityName : null,
                volunteerName: volunteerData ? `${volunteerData.firstName} ${volunteerData.lastName}` : null,
                locationId: undefined,
                statusId: undefined,
                priorityId: undefined,
                volunteerId: undefined
            };
        }));
    }

    async findById(id) {
        return await Requests.findOne({ id });
    }

    async update(id, updatedRequest) {
        return await Requests.findOneAndUpdate({ id }, updatedRequest, { new: true });
    }
}

module.exports = new RequestsRepository();
