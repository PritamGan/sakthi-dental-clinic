import { ArrowLeft } from 'lucide-react';
import Button from '../components/ui/Button';
import Container from '../components/ui/Container';
import usePageMeta from '../lib/usePageMeta';

export default function NotFound() {
  usePageMeta({ title: 'Page Not Found' });

  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 rounded-full bg-brand-100/70 blur-3xl dark:bg-brand-500/15" />
      </div>
      <Container className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <p className="font-display text-7xl font-extrabold tracking-tight text-brand-300 sm:text-8xl dark:text-brand-500/60">404</p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">We could not find that page</h1>
        <p className="mt-4 max-w-md text-ink-muted">
          The link may be outdated or mistyped. Let us take you back to familiar ground.
        </p>
        <Button to="/" className="mt-8">
          <ArrowLeft className="size-4" aria-hidden="true" /> Back to home
        </Button>
      </Container>
    </section>
  );
}
