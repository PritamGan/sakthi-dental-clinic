const { randomInt } = require('node:crypto');

// Characters that are easy to read out loud over the phone (no 0/O/1/I).
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

/**
 * Creates a unique, human friendly reference such as "SDC-260115-K7M2QX".
 * Format: clinic prefix - date (YYMMDD) - 6 random characters.
 */
function generateSubmissionId(date = new Date()) {
  const yearMonthDay = date.toISOString().slice(2, 10).replace(/-/g, '');

  let suffix = '';
  for (let i = 0; i < 6; i += 1) {
    suffix += ALPHABET[randomInt(ALPHABET.length)];
  }

  return `SDC-${yearMonthDay}-${suffix}`;
}

module.exports = { generateSubmissionId };
