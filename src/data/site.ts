export const site = {
  name: 'IronPulse Gym',
  tagline: 'Strength, conditioning & community in Indiranagar.',
  description:
    'IronPulse Gym is a premium strength and conditioning gym in Indiranagar, Bengaluru — expert coaches, 40+ classes a week, sauna and ice bath, and a community that shows up for each other.',
  email: 'train@ironpulse.fit',
  phone: '+91 80 4965 7788',
  address: '3rd Floor, 27th Main, 100 Feet Road, Indiranagar, Bengaluru 560038',
  url: 'https://ironpulse.fit',
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Classes', href: '/services' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Testimonials', href: '/testimonials' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
  { label: '← Portfolio', href: 'https://www.aryankr.com' },
];
