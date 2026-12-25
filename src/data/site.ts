export const site = {
  name: 'Saifur Rahman',
  domain: 'saifur.com.bd',
  url: 'https://saifur.com.bd',
  role: 'Complete website solutions',
  since: '2016',
  coverage: 'Worldwide · remote',
  email: 'mail.saifur23@gmail.com',
  phoneDisplay: '+880 1718 015497',
  phoneHref: 'tel:+8801718015497',
  whatsapp: 'https://wa.me/8801718015497?text=Saw%20your%20portfolio%20at%20saifur.com.bd',
  previousSite: 'https://saifur.work/',
  hosting: {
    label: 'USA Hosting',
    href: 'https://usahosting.site',
  },
  socials: [
    { label: 'Freelancer', href: 'https://www.freelancer.com/u/rahmansaifur' },
    { label: 'Fiverr', href: 'https://www.fiverr.com/saifur23' },
    { label: 'Facebook', href: 'https://www.facebook.com/saifur23/' },
  ],
  testimonial: {
    name: 'Thomas Ancona',
    company: 'Rock Your Company',
    companyUrl: 'https://commercialoutbound.ai/',
    projectUrl: 'https://commercialoutbound.ai/',
    videoId: 'cVRO3G1IrJ0',
  },
} as const;

export const nav = [
  { label: 'Work', href: '/work/' },
  { label: 'Lab', href: '/lab/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
] as const;

/* Telemetry strip under the hero. Values are the facts stated on this site:
   the year the work started, the volume of projects, the client spread, and
   the number of sites shown here by choice. */
export const stats = [
  { value: '2016', label: 'Building since' },
  { value: '1,000+', label: 'Projects delivered' },
  { value: 'Worldwide', label: 'Client base' },
  { value: '24H', label: 'Reply window' },
] as const;
