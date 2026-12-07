export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  initials: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'I have been a member of five gyms in Bengaluru. This is the first where a coach corrected my squat in week one and remembered it in week ten.',
    name: 'Karthik Subramanian',
    role: 'Member since 2021',
    initials: 'KS',
  },
  {
    quote:
      'Down 14 kg in eight months, and my deadlift doubled. The programming works, the coaches care, and the 6 AM batch feels like a team.',
    name: 'Sneha Kulkarni',
    role: 'Member since 2023',
    initials: 'SK',
  },
  {
    quote:
      'The HYROX prep batch took me from zero to finishing my first race in five months. Marcus programs like a scientist and motivates like a friend.',
    name: 'Rohan Mehta',
    role: 'HYROX finisher',
    initials: 'RM',
  },
  {
    quote:
      'As a 52-year-old beginner I was nervous. Divya’s mobility screening and the coaches’ patience got me lifting confidently within a month.',
    name: 'Lakshmi Iyer',
    role: 'Member since 2024',
    initials: 'LI',
  },
  {
    quote:
      'The sauna and ice bath after a heavy leg day are worth the membership alone. This place understands recovery, not just training.',
    name: 'Aditya Rao',
    role: 'Member since 2022',
    initials: 'AR',
  },
  {
    quote:
      'My wife and I train together here — couple membership, shared goals, and a community that feels like family. Best decision of 2024.',
    name: 'Vikram & Anitha',
    role: 'Couple members',
    initials: 'VA',
  },
];
