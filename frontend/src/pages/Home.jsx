import Amenities from '../components/home/Amenities';
import AssuranceBanner from '../components/home/AssuranceBanner';
import Hero from '../components/home/Hero';
import Services from '../components/home/Services';
import Testimonials from '../components/home/Testimonials';
import WhyChoose from '../components/home/WhyChoose';
import CtaBand from '../components/ui/CtaBand';
import usePageMeta from '../lib/usePageMeta';

export default function Home() {
  usePageMeta({
    title: 'Specialized Dental Care for Women, Children & Families in Hosur',
    description:
      'Sakthi Dental Clinic in Hosur offers compassionate, expert-led dental care for women, children and families, from routine check-ups to implants, braces and laser dentistry. Open all days.',
  });

  return (
    <>
      <Hero />
      <AssuranceBanner />
      <WhyChoose />
      <Services />
      <Testimonials />
      <Amenities />
      <CtaBand />
    </>
  );
}
