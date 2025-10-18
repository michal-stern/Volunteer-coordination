
const express = require('express');
const router = express.Router();
const VolunteerController = require('../controllers/VolunteerController.js');

router.get('/:id', (req, res) => VolunteerController.getVolunteerById(req, res));

router.post('/', (req, res) => VolunteerController.createVolunteer(req, res));

module.exports = router;
