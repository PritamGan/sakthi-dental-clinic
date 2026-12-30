// Privacy Policy content. Blocks are rendered by pages/Privacy.jsx.
// Supported blocks: { type: 'p', text }, { type: 'ul', items: [...] }.
// **text** becomes bold.
export const PRIVACY = {
  title: 'Privacy Policy',
  intro:
    'At Sakthi Dental Clinic, we are committed to protecting your privacy. This Privacy Policy outlines how we collect, use, store, and disclose information from visitors and users of our website.',
  sections: [
    {
      title: 'Information We Collect',
      blocks: [
        { type: 'p', text: 'We may collect personal identification information from users in several ways, including when users:' },
        {
          type: 'ul',
          items: [
            'Visit our website',
            'Fill out forms (e.g contact or appointment requests)',
            'Engage with features, services, or resources on our site',
          ],
        },
        { type: 'p', text: 'Types of information we may collect include:' },
        { type: 'ul', items: ['Name', 'Email address', 'Phone number'] },
        {
          type: 'p',
          text: 'Users can visit our site anonymously. We only collect personal data when it is voluntarily submitted by users. Refusing to provide certain personal information may limit access to some site features or services.',
        },
        {
          type: 'p',
          text: 'We may also gather **non-personal identification information**, such as:',
        },
        {
          type: 'ul',
          items: [
            'Browser type',
            'Device details',
            'Operating system',
            'Internet service provider',
            'Technical data related to user interaction with the site',
          ],
        },
      ],
    },
    {
      title: 'Cookies',
      blocks: [
        {
          type: 'p',
          text: "Our website may use “cookies” to enhance the user experience. Cookies are small files stored on a user's device for record-keeping purposes and to track preferences or site activity.",
        },
        {
          type: 'p',
          text: 'Users can set their browser to refuse cookies or alert them when cookies are being used. Please note that disabling cookies may affect some site functionality.',
        },
      ],
    },
    {
      title: 'How We Use Your Information',
      blocks: [
        { type: 'p', text: 'Collected information may be used for the following purposes:' },
        {
          type: 'ul',
          items: [
            '**To operate and manage the website:** Ensuring content displays properly and services run smoothly.',
            '**To improve customer service:** Helping us respond to inquiries more efficiently.',
            '**To enhance the website experience:** Feedback provided may help us improve content, usability, and performance.',
            '**To communicate via email:** We may use the email address to respond to inquiries, appointments, or service updates.',
          ],
        },
      ],
    },
    {
      title: 'Data Security',
      blocks: [
        {
          type: 'p',
          text: 'We implement appropriate security measures for data collection, storage, and processing to safeguard your personal information from unauthorized access, alteration, or destruction.',
        },
      ],
    },
    {
      title: 'Information Sharing',
      blocks: [
        {
          type: 'p',
          text: 'We do **not sell, trade, or rent** personal identification information to third parties.',
        },
        {
          type: 'p',
          text: 'We may share general demographic data (not linked to any personal information) with trusted partners or affiliates to improve service delivery and site performance.',
        },
      ],
    },
    {
      title: "Children's Privacy",
      blocks: [
        {
          type: 'p',
          text: "In compliance with the Children's Online Privacy Protection Act (COPPA), we do not knowingly collect any personal information from children under the age of 13. Our site is not intended to attract users below this age group.",
        },
      ],
    },
    {
      title: 'Changes to This Policy',
      blocks: [
        {
          type: 'p',
          text: 'Sakthi Dental Clinic may update this Privacy Policy from time to time. We encourage users to review this page periodically to stay informed about how we protect your information.',
        },
      ],
    },
    {
      title: 'Acceptance of Terms',
      blocks: [
        {
          type: 'p',
          text: 'By using this website, you agree to this policy. If you do not accept our Privacy Policy, please do not use our website.',
        },
        {
          type: 'p',
          text: 'Continued use of the site following any updates will be deemed as your acceptance of the revised policy.',
        },
      ],
    },
    { title: 'Contact Us', blocks: [], contact: true },
  ],
};
