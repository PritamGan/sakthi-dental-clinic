import { useSearchParams } from 'react-router-dom';
import ContactDetails from '../components/contact/ContactDetails';
import ContactForm from '../components/forms/ContactForm';
import Container from '../components/ui/Container';
import PageHero from '../components/ui/PageHero';
import Reveal from '../components/ui/Reveal';
import usePageMeta from '../lib/usePageMeta';

export default function Contact() {
  // "Fix an Appointment" buttons link to /contact?intent=appointment
  const [searchParams] = useSearchParams();
  const initialIntent = searchParams.get('intent') || 'general';

  usePageMeta({
    title: 'Contact Us',
    description:
      'Contact Sakthi Dental Clinic, Hosur. Send us a message, book an appointment or call us at +91 98628 90897. Open Sunday to Saturday, 9 am to 7 pm.',
  });

  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="We are here to help"
        lead="Questions, appointments or a dental emergency, reach out and our team will take care of you."
      />

      <section className="py-16 sm:py-20">
        <Container className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          <Reveal>
            <ContactForm key={initialIntent} initialIntent={initialIntent} />
          </Reveal>
          <Reveal delay={100} className="lg:sticky lg:top-28 lg:self-start">
            <ContactDetails />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
