const express = require('express');
const router = express.Router();
const { contactFormHandler } = require('../handlers/contactHandler');

router.post('/', contactFormHandler);

module.exports = router;
