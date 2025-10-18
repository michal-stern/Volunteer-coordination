
const Controller = require('./Controller.js');
const RequestService = require('../services/RequestService.js');

class RequestController extends Controller {
    constructor() {
        super(RequestService);
    }

    async getFilteredRequests(req, res) {
        const { location, status, priority } = req.query;

        try {
            const filteredRequests = await this.service.getFilteredRequests(location, status, priority);
            res.json(filteredRequests);
        } catch (error) {
            res.status(404).json({ message: error.message });
        }
    }

    async findById(req, res) {
        const { helpRequestId } = req.params;

        try {
            const request = await this.service.findById(helpRequestId);
            if (!request) {
                return res.status(404).json({ message: `Request with ID ${helpRequestId} not found` });
            }
            res.json(request);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    async assignRequest(req, res) {
        try {
            const { id } = req.params;
            const { volunteerId } = req.body;

            const updatedRequest = await RequestService.assignRequestToVolunteer(id, volunteerId);
            res.json({updatedRequest });
        } catch (error) {
            res.status(error.status || 500).json({ message: error.message });
        }
    }
}

module.exports = new RequestController();


