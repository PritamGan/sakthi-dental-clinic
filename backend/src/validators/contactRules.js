const { body, validationResult } = require('express-validator');

// Same rules are mirrored in frontend/src/lib/validation.js so the user gets
// instant feedback, while the API stays the source of truth.

// Letters from any language, spaces, apostrophes, hyphens and dots. Must start with a letter.
const NAME_PATTERN = /^[\p{L}][\p{L}\s.'-]*$/u;
// Anything shaped like a phone number; the number of digits is checked separately.
const PHONE_PATTERN = /^\+?[0-9\s()-]{7,20}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const contactRules = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Please enter your name.')
    .bail()
    .isLength({ min: 2, max: 80 })
    .withMessage('Name must be between 2 and 80 characters.')
    .bail()
    .matches(NAME_PATTERN)
    .withMessage("Name can only contain letters, spaces, apostrophes, hyphens and dots."),

  body('email')
    .trim()
    .notEmpty()
    .withMessage('Please enter your email address.')
    .bail()
    .isLength({ max: 254 })
    .withMessage('Email address is too long.')
    .bail()
    .matches(EMAIL_PATTERN)
    .withMessage('Please enter a valid email address, e.g. name@example.com.')
    .bail()
    .toLowerCase(),

  body('phone')
    .trim()
    .notEmpty()
    .withMessage('Please enter your phone number.')
    .bail()
    .matches(PHONE_PATTERN)
    .withMessage('Phone number can only contain digits, spaces, brackets, hyphens and a leading +.')
    .bail()
    .custom((value) => {
      const digits = value.replace(/\D/g, '');
      return digits.length >= 7 && digits.length <= 15;
    })
    .withMessage('Phone number must have between 7 and 15 digits.'),

  body('message')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Message cannot be longer than 1000 characters.'),

  body('intent')
    .optional({ values: 'falsy' })
    .trim()
    .isIn(['general', 'appointment', 'emergency'])
    .withMessage('Please choose a valid option.'),
];

// Turns validation results into: { errors: { fieldName: 'First error message' } }
function validate(rules) {
  return [
    ...rules,
    (req, res, next) => {
      const result = validationResult(req);
      if (result.isEmpty()) return next();

      const errors = result
        .array({ onlyFirstError: true })
        .reduce((acc, error) => {
          const field = error.path || error.param;
          acc[field] = error.msg;
          return acc;
        }, {});

      res.status(422).json({
        message: 'Please check the highlighted fields and try again.',
        errors,
      });
    },
  ];
}

module.exports = { contactRules, validate };
