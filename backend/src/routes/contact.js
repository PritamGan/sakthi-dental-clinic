const router = require('express').Router();
const { param } = require('express-validator');

const { contactRules, validate } = require('../validators/contactRules');
const adminAuth = require('../middleware/adminAuth');
const {
  createSubmission,
  getSubmission,
  listSubmissions,
} = require('../controllers/contactController');

router.get('/', adminAuth, listSubmissions);

router.post('/', validate(contactRules), createSubmission);

router.get(
  '/:submissionId',
  validate([
    param('submissionId')
      .matches(/^SDC-\d{6}-[A-Z0-9]{6}$/i)
      .withMessage('Reference ID must look like SDC-260115-K7M2QX.'),
  ]),
  getSubmission
);

module.exports = router;
