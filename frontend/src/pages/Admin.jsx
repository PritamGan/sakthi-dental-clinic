import { Eye, EyeOff, Inbox, KeyRound, LogOut, RefreshCw, Search, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import Button from '../components/ui/Button';
import Container from '../components/ui/Container';
import { getSubmission, listSubmissions } from '../lib/api';
import { INTENTS } from '../lib/validation';
import usePageMeta from '../lib/usePageMeta';

// The staff key is kept only for this browser tab (sessionStorage), never in the code.
const STORAGE_KEY = 'sdc-staff-key';

const INTENT_LABELS = Object.fromEntries(INTENTS.map((item) => [item.value, item.label]));
const INTENT_STYLES = {
  general: 'bg-slate-100 text-slate-700 dark:bg-night-700 dark:text-slate-200',
  appointment: 'bg-brand-100 text-brand-700 dark:bg-brand-500/20 dark:text-brand-200',
  emergency: 'bg-accent-100 text-accent-700 dark:bg-accent-500/20 dark:text-accent-300',
};

function formatDateTime(isoString) {
  if (!isoString) return '-';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;
  return date.toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' });
}

/**
 * Staff inbox: lists the contact form submissions saved in the database.
 * Protected by the ADMIN_KEY set on the server (sent in the x-admin-key header).
 */
export default function Admin() {
  usePageMeta({ title: 'Staff Inbox', description: 'Staff area for viewing contact form submissions.' });

  const [key, setKey] = useState(() => sessionStorage.getItem(STORAGE_KEY) || '');
  const [showKey, setShowKey] = useState(false);
  const [view, setView] = useState('form'); // form (enter key) | loading | inbox | error
  const [error, setError] = useState('');
  const [items, setItems] = useState([]);
  const [reference, setReference] = useState('');
  const [lookup, setLookup] = useState(null); // { status, data | message }

  const loadInbox = async (adminKey) => {
    setView('loading');
    setError('');
    try {
      const response = await listSubmissions(adminKey);
      sessionStorage.setItem(STORAGE_KEY, adminKey);
      setItems(response.data || []);
      setView('inbox');
    } catch (err) {
      setError(err.status === 401 ? 'That key is not valid. Please check it and try again.' : err.message);
      setView('form');
    }
  };

  // Re-open the inbox automatically after a refresh if a key was saved
  useEffect(() => {
    // Runs once on mount: re-open the inbox automatically if a key was saved
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleUnlock = (event) => {
    event.preventDefault();
    const trimmed = key.trim();
    if (!trimmed) {
      setError('Please enter the staff key.');
      return;
    }
    loadInbox(trimmed);
  };

  const signOut = () => {
    sessionStorage.removeItem(STORAGE_KEY);
    setKey('');
    setItems([]);
    setLookup(null);
    setReference('');
    setView('form');
  };

  const handleLookup = async (event) => {
    event.preventDefault();
    const id = reference.trim().toUpperCase();
    if (!id) return;
    setLookup({ status: 'loading' });
    try {
      const response = await getSubmission(id);
      setLookup({ status: 'ready', data: response.data });
    } catch (err) {
      setLookup({ status: 'error', message: err.status === 404 ? 'No submission was found with that reference ID.' : err.message });
    }
  };

  const cardClass = 'rounded-3xl bg-white p-6 shadow-card ring-1 ring-line sm:p-8 dark:bg-night-900 dark:ring-night-700';

  return (
    <section className="py-14 sm:py-20">
      <Container className="max-w-6xl">
        {(view === 'form' || view === 'loading') && (
          <div className={`mx-auto max-w-md ${cardClass}`}>
            <span className="grid size-14 place-items-center rounded-2xl bg-brand-100 text-brand-700 dark:bg-brand-500/20 dark:text-brand-200">
              <ShieldCheck className="size-7" aria-hidden="true" />
            </span>
            <h1 className="mt-5 text-2xl font-bold tracking-tight text-ink sm:text-3xl">Staff inbox</h1>
            <p className="mt-2 text-ink-muted">
              Enter the staff key to view contact form submissions. Visitors do not need this page.
            </p>

            {error && (
              <p role="alert" className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700 ring-1 ring-red-200 dark:bg-red-500/10 dark:text-red-300 dark:ring-red-500/25">
                {error}
              </p>
            )}

            <form onSubmit={handleUnlock} className="mt-6">
              <label htmlFor="staff-key" className="block text-sm font-semibold text-ink">
                Staff key
              </label>
              <div className="relative mt-2">
                <KeyRound className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
                <input
                  id="staff-key"
                  type={showKey ? 'text' : 'password'}
                  value={key}
                  onChange={(event) => setKey(event.target.value)}
                  autoComplete="current-password"
                  className="field-input pr-12 pl-11"
                  disabled={view === 'loading'}
                />
                <button
                  type="button"
                  onClick={() => setShowKey((visible) => !visible)}
                  aria-label={showKey ? 'Hide key' : 'Show key'}
                  className="absolute right-3 top-1/2 grid size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-lg text-ink-muted hover:text-ink"
                >
                  {showKey ? <EyeOff className="size-4" aria-hidden="true" /> : <Eye className="size-4" aria-hidden="true" />}
                </button>
              </div>
              <Button type="submit" className="mt-5 w-full" disabled={view === 'loading'}>
                {view === 'loading' ? 'Opening...' : 'Open inbox'}
              </Button>
            </form>
          </div>
        )}

        {view === 'inbox' && (
          <div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">Staff inbox</h1>
                <p className="mt-1 text-ink-muted">{items.length} most recent submission{items.length === 1 ? '' : 's'}</p>
              </div>
              <div className="flex gap-2">
                <Button variant="secondary" onClick={() => loadInbox(key)}>
                  <RefreshCw className="size-4" aria-hidden="true" /> Refresh
                </Button>
                <Button variant="ghost" onClick={signOut}>
                  <LogOut className="size-4" aria-hidden="true" /> Sign out
                </Button>
              </div>
            </div>

            <form onSubmit={handleLookup} className={`${cardClass} mt-6 flex flex-col gap-3 sm:flex-row`}>
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
                <input
                  type="text"
                  value={reference}
                  onChange={(event) => setReference(event.target.value)}
                  placeholder="Look up a reference ID, e.g. SDC-260115-K7M2QX"
                  aria-label="Reference ID"
                  className="field-input pl-11 uppercase placeholder:normal-case"
                />
              </div>
              <Button type="submit" variant="secondary" disabled={lookup?.status === 'loading'}>
                {lookup?.status === 'loading' ? 'Searching...' : 'Look up'}
              </Button>
            </form>

            {lookup?.status === 'ready' && (
              <div role="status" className={`${cardClass} mt-4 border-l-4 border-l-emerald-500`}>
                <p className="text-sm font-semibold uppercase tracking-wider text-ink-muted">Found</p>
                <SubmissionRow item={lookup.data} />
              </div>
            )}
            {lookup?.status === 'error' && (
              <p role="alert" className="mt-4 rounded-2xl bg-red-50 p-4 text-sm text-red-700 ring-1 ring-red-200 dark:bg-red-500/10 dark:text-red-300 dark:ring-red-500/25">
                {lookup.message}
              </p>
            )}

            {items.length === 0 ? (
              <div className={`${cardClass} mt-6 text-center text-ink-muted`}>
                <Inbox className="mx-auto size-8" aria-hidden="true" />
                <p className="mt-3">No submissions yet. They will appear here as soon as someone uses the contact form.</p>
              </div>
            ) : (
              <div className={`${cardClass} mt-6 overflow-x-auto p-0 sm:p-0`}>
                <table className="w-full min-w-[900px] text-left text-sm">
                  <thead className="bg-surface-alt text-xs font-bold uppercase tracking-wider text-ink-muted dark:bg-night-800">
                    <tr>
                      <th className="px-5 py-4">Reference</th>
                      <th className="px-5 py-4">Name</th>
                      <th className="px-5 py-4">Contact</th>
                      <th className="px-5 py-4">Type</th>
                      <th className="px-5 py-4">Message</th>
                      <th className="px-5 py-4">Submitted on</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line dark:divide-night-700">
                    {items.map((item) => (
                      <tr key={item.submissionId} className="align-top transition-colors hover:bg-surface-alt/60 dark:hover:bg-night-800/60">
                        <td className="whitespace-nowrap px-5 py-4 font-mono text-xs font-semibold text-brand-700 dark:text-brand-300">{item.submissionId}</td>
                        <td className="px-5 py-4 font-semibold text-ink">{item.name}</td>
                        <td className="px-5 py-4 text-ink-muted">
                          {item.phone}
                          <br />
                          {item.email}
                        </td>
                        <td className="px-5 py-4">
                          <span className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${INTENT_STYLES[item.intent] || INTENT_STYLES.general}`}>
                            {INTENT_LABELS[item.intent] || item.intent}
                          </span>
                        </td>
                        <td className="max-w-xs px-5 py-4 text-ink-muted">{item.message || '-'}</td>
                        <td className="px-5 py-4 whitespace-nowrap text-ink-muted">{formatDateTime(item.createdAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </Container>
    </section>
  );
}

function SubmissionRow({ item }) {
  return (
    <dl className="mt-3 grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-3">
      {[
        ['Reference', item.submissionId],
        ['Name', item.name],
        ['Phone', item.phone],
        ['Email', item.email],
        ['Type', INTENT_LABELS[item.intent] || item.intent],
        ['Message', item.message || '-'],
        ['Submitted on', formatDateTime(item.createdAt)],
      ].map(([label, value]) => (
        <div key={label}>
          <dt className="text-xs font-semibold uppercase tracking-wider text-ink-muted">{label}</dt>
          <dd className="mt-0.5 break-words font-medium text-ink">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
