import ClinicGallery from '../components/about/ClinicGallery';
import FounderProfile from '../components/about/FounderProfile';
import TeamGrid from '../components/about/TeamGrid';
import VisionMission from '../components/about/VisionMission';
import CtaBand from '../components/ui/CtaBand';
import PageHero from '../components/ui/PageHero';
import usePageMeta from '../lib/usePageMeta';

export default function About() {
  usePageMeta({
    title: 'About Us',
    description:
      'Meet Dr. Anupriya and the team at Sakthi Dental Clinic, Hosur. Over 20 years of expertise, a patient-centric approach and a mission to make quality dental care accessible to all.',
  });

  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Care you can trust, from a team that knows Hosur"
        lead="Founded in 2004 by Dr. Anupriya, Sakthi Dental Clinic brings modern dentistry and a warm, welcoming experience to every patient."
      />
      <FounderProfile />
      <VisionMission />
      <TeamGrid />
      <ClinicGallery />
      <CtaBand />
    </>
  );
}
