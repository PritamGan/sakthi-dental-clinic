const Submission = require('../models/Submission');
const connectDB = require('../config/db');
const { generateSubmissionId } = require('../utils/submissionId');

// Opens (or reuses) the MongoDB connection. If the database is unreachable the
// visitor gets a clear "try again later" message instead of a generic crash.
async function ensureDatabase(res) {
  try {
    await connectDB();
    return true;
  } catch (err) {
    console.error('Database connection failed:', err.message);
    res.status(503).json({
      message: 'We could not save your details right now. Please try again in a few minutes or call the clinic.',
    });
    return false;
  }
}

// POST /api/contact
const createSubmission = async (req, res, next) => {
  // Honeypot: real visitors never see the "website" field, so anything that fills
  // it in is treated as a bot and quietly ignored.
  if (req.body && req.body.website) {
    return res.status(202).json({ message: 'Thank you! Your message has been received.', data: null });
  }

  if (!(await ensureDatabase(res))) return;

  const { name, email, phone, message = '', intent = 'general' } = req.body;

  // A duplicate random ID is extremely unlikely, but retry a couple of times just in case.
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const submission = await Submission.create({
        submissionId: generateSubmissionId(),
        name,
        email,
        phone,
        message,
        intent,
      });

      return res.status(201).json({
        message: 'Thank you! Your message has been received. We will get back to you shortly.',
        data: submission.toPublicJSON(),
      });
    } catch (err) {
      const isDuplicateId = err && err.code === 11000;
      if (isDuplicateId && attempt < 3) continue;
      return next(err);
    }
  }
  return next(new Error('Submission could not be created.'));
};

// GET /api/contact/:submissionId
const getSubmission = async (req, res, next) => {
  if (!(await ensureDatabase(res))) return;

  try {
    const submission = await Submission.findOne({ submissionId: req.params.submissionId });

    if (!submission) {
      return res.status(404).json({ message: 'No submission was found with that reference ID.' });
    }

    return res.json({ data: submission.toPublicJSON() });
  } catch (err) {
    return next(err);
  }
};

// GET /api/contact  (admin only, protected by the x-admin-key header)
const listSubmissions = async (_req, res, next) => {
  if (!(await ensureDatabase(res))) return;

  try {
    const submissions = await Submission.find()
      .sort({ createdAt: -1 })
      .limit(100)
      .lean();

    const data = submissions.map(({ _id, ...rest }) => rest);

    return res.json({ count: data.length, data });
  } catch (err) {
    return next(err);
  }
};

module.exports = { createSubmission, getSubmission, listSubmissions };
