
const express = require('express');
const controller = require('../controllers/RequestController');

const router = express.Router();

router.get('/', controller.getFilteredRequests);

router.get('/:helpRequestId', controller.findById);

router.post('/:id', controller.assignRequest);


module.exports = router;


