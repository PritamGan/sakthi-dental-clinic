import { CalendarCheck, CircleAlert, CircleCheckBig, LoaderCircle, MessageCircleQuestion, Send, Siren } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useRef, useState } from 'react';
import Button from '../ui/Button';
import Field from './Field';
import { submitContactForm } from '../../lib/api';
import { FIELD_LIMITS, INTENTS, validateField, validateForm } from '../../lib/validation';

const INITIAL_VALUES = {
  name: '',
  email: '',
  phone: '',
  message: '',
  website: '', // honeypot, must stay empty
};

const INTENT_ICONS = {
  general: MessageCircleQuestion,
  appointment: CalendarCheck,
  emergency: Siren,
};

const MESSAGE_PLACEHOLDERS = {
  general: 'How can we help you?',
  appointment: 'Preferred date and time, treatment, anything we should know...',
  emergency: 'What happened and how urgent is it?',
};

function formatDateTime(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;
  return date.toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

/**
 * Contact / lead capture form. Flow:
 *  1. Validate in the browser (lib/validation.js) and show inline errors
 *  2. POST to /api/contact, where the server validates again and saves to MongoDB
 *  3. Show the server's message: success (with reference ID) or error
 */
export default function ContactForm({ initialIntent = 'general' }) {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [intent, setIntent] = useState(
    INTENTS.some((item) => item.value === initialIntent) ? initialIntent : 'general'
  );
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [banner, setBanner] = useState(''); // message shown above the form
  const [result, setResult] = useState(null);
  const formRef = useRef(null);

  const setFieldError = (field, message) =>
    setErrors((current) => ({ ...current, [field]: message }));

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    // Re-validate while typing only after a field already has an error
    if (errors[name]) setFieldError(name, validateField(name, value));
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setFieldError(name, validateField(name, value));
  };

  const focusFirstInvalid = (fieldErrors) => {
    const first = Object.keys(FIELD_LIMITS).find((field) => fieldErrors[field]);
    if (!first) return;
    const element = formRef.current?.querySelector(`[name="${first}"]`);
    if (element) element.focus();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Step 1: browser validation
    const fieldErrors = validateForm(values);
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) {
      setBanner('Please correct the highlighted fields and submit again.');
      focusFirstInvalid(fieldErrors);
      return;
    }

    // Step 2: send to the API
    setStatus('submitting');
    setBanner('');

    try {
      const response = await submitContactForm({
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        message: values.message.trim(),
        intent,
        website: values.website,
      });

      setResult(response.data);
      setBanner(response.message);
      setStatus('success');
      setValues(INITIAL_VALUES);
    } catch (err) {
      // The server rejected the data: show its field level messages
      if (err.fieldErrors && Object.keys(err.fieldErrors).length > 0) {
        setErrors(err.fieldErrors);
        setBanner(err.message);
        focusFirstInvalid(err.fieldErrors);
      } else {
        setBanner(err.message);
      }
      setStatus('error');
    }
  };

  const resetForm = () => {
    setStatus('idle');
    setBanner('');
    setResult(null);
    setErrors({});
  };

  return (
    <div className="rounded-[2rem] bg-white p-6 shadow-card ring-1 ring-line sm:p-10 dark:bg-night-900 dark:ring-night-700">
      <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
        We would love to hear from you
      </h2>
      <p className="mt-2 text-ink-muted">
        Share your details and our team will get back to you as soon as possible.
      </p>

      {/* What kind of request is this? */}
      <fieldset className="mt-7">
        <legend className="text-sm font-semibold text-ink">How can we help?</legend>
        <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="How can we help">
          {INTENTS.map((item) => {
            const IconComponent = INTENT_ICONS[item.value];
            return (
              <div key={item.value} className="relative">
                <input
                  type="radio"
                  id={`intent-${item.value}`}
                  name="intent"
                  value={item.value}
                  checked={intent === item.value}
                  onChange={() => setIntent(item.value)}
                  className="peer sr-only"
                />
                <label
                  htmlFor={`intent-${item.value}`}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-surface-alt px-4 py-2.5 text-sm font-semibold text-ink-muted ring-1 ring-line transition-colors peer-checked:bg-brand-600 peer-checked:text-white peer-checked:ring-brand-600 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-500 hover:bg-surface-soft dark:bg-night-800 dark:ring-night-700 dark:hover:bg-night-700"
                >
                  <IconComponent className="size-4" aria-hidden="true" />
                  {item.label}
                </label>
              </div>
            );
          })}
        </div>
      </fieldset>

      {status === 'success' && result ? (
        <div
          role="status"
          className="mt-8 rounded-3xl bg-emerald-50 p-6 ring-1 ring-emerald-200 sm:p-8 dark:bg-emerald-500/10 dark:ring-emerald-500/25"
        >
          <CircleCheckBig className="size-12 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          <h3 className="mt-4 text-xl font-bold text-emerald-900 dark:text-emerald-100">
            Thank you! Your message has been received.
          </h3>
          <p className="mt-2 text-emerald-800 dark:text-emerald-200/90">
            We will get back to you shortly at {result.email} or {result.phone}.
          </p>
          <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
            <div className="rounded-2xl bg-white/70 p-4 ring-1 ring-emerald-100 dark:bg-night-900/60 dark:ring-emerald-500/20">
              <dt className="text-xs font-semibold uppercase tracking-wider text-ink-muted">Reference ID</dt>
              <dd className="mt-1 font-display text-lg font-bold tracking-wide text-ink">{result.submissionId}</dd>
            </div>
            <div className="rounded-2xl bg-white/70 p-4 ring-1 ring-emerald-100 dark:bg-night-900/60 dark:ring-emerald-500/20">
              <dt className="text-xs font-semibold uppercase tracking-wider text-ink-muted">Submitted on</dt>
              <dd className="mt-1 font-semibold text-ink">{formatDateTime(result.createdAt)}</dd>
            </div>
          </dl>
          <Button onClick={resetForm} variant="secondary" className="mt-6">
            Send another message
          </Button>
        </div>
      ) : (
        <form ref={formRef} onSubmit={handleSubmit} noValidate className="mt-7">
          {/* Honeypot: hidden from people, visible to spam bots */}
          <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input
              id="website"
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={values.website}
              onChange={handleChange}
            />
          </div>

          {banner && status === 'error' && (
            <div
              role="alert"
              className="mb-6 flex items-start gap-3 rounded-2xl bg-red-50 p-4 text-sm text-red-700 ring-1 ring-red-200 dark:bg-red-500/10 dark:text-red-300 dark:ring-red-500/25"
            >
              <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
              <span>{banner}</span>
            </div>
          )}

          {banner && status === 'success' && <p className="sr-only">{banner}</p>}

          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              label="Name"
              name="name"
              value={values.name}
              error={errors.name}
              required
              autoComplete="name"
              placeholder="Your full name"
              maxLength={FIELD_LIMITS.name}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            <Field
              label="Email"
              name="email"
              type="email"
              value={values.email}
              error={errors.email}
              required
              autoComplete="email"
              placeholder="name@example.com"
              maxLength={FIELD_LIMITS.email}
              onChange={handleChange}
              onBlur={handleBlur}
            />
          </div>

          <Field
            label="Phone Number"
            name="phone"
            type="tel"
            value={values.phone}
            error={errors.phone}
            required
            autoComplete="tel"
            placeholder="+91 98765 43210"
            inputMode="tel"
            maxLength={FIELD_LIMITS.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            className="mt-5"
          />

          <Field
            label="Your Message"
            name="message"
            multiline
            rows={5}
            value={values.message}
            error={errors.message}
            placeholder={MESSAGE_PLACEHOLDERS[intent]}
            maxLength={FIELD_LIMITS.message}
            hint={`${values.message.length} / ${FIELD_LIMITS.message} characters (optional)`}
            onChange={handleChange}
            onBlur={handleBlur}
            className="mt-5"
          />

          <Button type="submit" variant="accent" size="lg" disabled={status === 'submitting'} className="mt-7 w-full sm:w-auto">
            {status === 'submitting' ? (
              <>
                <LoaderCircle className="size-5 animate-spin" aria-hidden="true" /> Sending...
              </>
            ) : (
              <>
                <Send className="size-5" aria-hidden="true" /> Submit
              </>
            )}
          </Button>

          <p className="mt-5 text-xs leading-relaxed text-ink-muted">
            By submitting this form you agree to our{' '}
            <Link to="/privacy" className="font-semibold text-brand-700 underline-offset-2 hover:underline dark:text-brand-300">
              Privacy Policy
            </Link>
            . Please don't share medical records here, our team will guide you in person.
          </p>
        </form>
      )}
    </div>
  );
}
