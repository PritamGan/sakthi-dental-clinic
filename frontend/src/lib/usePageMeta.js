import { useEffect } from 'react';

const SITE_NAME = 'Sakthi Dental Clinic';

// Updates the browser tab title and the meta description when the page changes (SEO).
export default function usePageMeta({ title, description }) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE_NAME}` : SITE_NAME;

    const meta = document.querySelector('meta[name="description"]');
    if (meta && description) meta.setAttribute('content', description);
  }, [title, description]);
}
