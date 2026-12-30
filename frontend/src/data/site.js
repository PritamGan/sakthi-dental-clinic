// Everything the site needs to know about the clinic in one place.
// Change a value here and it updates across the whole website.

export const SITE = {
  name: 'Sakthi Dental Clinic',
  shortName: 'Sakthi',
  tagline: 'Specialized Dental Care for Women, Children & Families',
  city: 'Hosur',

  address: {
    line1: 'B2/8, SBM Layout, Anthivadi',
    line2: 'Hosur, Tamil Nadu 635109, India',
    full: 'B2/8, SBM Layout, Anthivadi, Hosur, Tamil Nadu 635109, India',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent('Sakthi Dental Clinic, B2/8, SBM Layout, Anthivadi, Hosur, Tamil Nadu 635109'),
  },

  email: 'info@sakthidentalclinic.in',

  phones: [
    { label: '+91 98628 90897', href: 'tel:+919862890897' },
    { label: '+91 93632 98118', href: 'tel:+919363298118' },
  ],

  // Timings exactly as published on the contact page
  timings: {
    days: 'Sunday to Saturday',
    hours: '9 am to 7 pm',
    short: '9 AM – 7 PM',
  },
};

export const primaryPhone = SITE.phones[0];

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/treatments', label: 'Treatments' },
  { to: '/faq', label: 'FAQs' },
  { to: '/contact', label: 'Contact' },
];

export const HERO_STATS = [
  { value: '20+', label: 'Years of expertise' },
  { value: '9', label: 'Specialist doctors' },
  { value: '2004', label: 'Established in Hosur' },
];

export const WHY_CHOOSE = [
  {
    title: 'All-in-One Care',
    text: 'From general dentistry to specialized treatments, everything under one roof.',
    icon: 'layers',
  },
  {
    title: 'Experienced Doctors',
    text: 'Our dentists are professionally trained and committed to personalized patient care.',
    icon: 'stethoscope',
  },
  {
    title: 'Patient-Centric Approach',
    text: 'We prioritize comfort, safety, and transparency in every treatment we offer.',
    icon: 'heart',
  },
  {
    title: 'Technology-Driven Services',
    text: 'Modern tools and equipment ensure precision and safety.',
    icon: 'sparkles',
  },
];

export const AMENITIES = [
  { title: 'Convenient central location', icon: 'mapPin', text: 'Easy to reach in the heart of Hosur.' },
  { title: 'Hassle-free parking', icon: 'car', text: 'Parking available on site for your visit.' },
  { title: 'Doctors available daily', icon: 'clock', text: `(${SITE.timings.short})` },
  { title: 'Pickup & drop-off support', icon: 'bus', text: 'Ask us about pick-up and drop help.' },
  { title: 'Wheelchair access', icon: 'accessibility', text: 'Step-free access to the clinic.' },
];

// Add the clinic's real profile URLs here. Links left as '#' are hidden in the footer.
export const SOCIALS = [
  { name: 'Instagram', href: '#', icon: 'instagram' },
  { name: 'Facebook', href: '#', icon: 'facebook' },
  { name: 'YouTube', href: '#', icon: 'youtube' },
];
