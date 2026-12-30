// Browser side validation for the contact form. The same rules run again on
// the server (backend/src/validators/contactRules.js) because anything that
// happens in the browser can be bypassed.

const NAME_PATTERN = /^[\p{L}][\p{L}\s.'-]*$/u;
const PHONE_PATTERN = /^\+?[0-9\s()-]{7,20}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const INTENTS = [
  { value: 'general', label: 'General enquiry' },
  { value: 'appointment', label: 'Book an appointment' },
  { value: 'emergency', label: 'Emergency' },
];

export const FIELD_LIMITS = { name: 80, email: 254, phone: 20, message: 1000 };

export function validateField(name, value) {
  const text = value.trim();

  switch (name) {
    case 'name':
      if (!text) return 'Please enter your name.';
      if (text.length < 2 || text.length > 80) return 'Name must be between 2 and 80 characters.';
      if (!NAME_PATTERN.test(text))
        return "Name can only contain letters, spaces, apostrophes, hyphens and dots.";
      return '';

    case 'email':
      if (!text) return 'Please enter your email address.';
      if (text.length > 254) return 'Email address is too long.';
      if (!EMAIL_PATTERN.test(text)) return 'Please enter a valid email address, e.g. name@example.com.';
      return '';

    case 'phone':
      if (!text) return 'Please enter your phone number.';
      if (!PHONE_PATTERN.test(text))
        return 'Phone number can only contain digits, spaces, brackets, hyphens and a leading +.';
      {
        const digits = text.replace(/\D/g, '');
        if (digits.length < 7 || digits.length > 15) return 'Phone number must have between 7 and 15 digits.';
      }
      return '';

    case 'message':
      if (text.length > 1000) return 'Message cannot be longer than 1000 characters.';
      return '';

    default:
      return '';
  }
}

export function validateForm(values) {
  const errors = {};
  Object.keys(FIELD_LIMITS).forEach((field) => {
    const error = validateField(field, values[field] || '');
    if (error) errors[field] = error;
  });
  return errors;
}
