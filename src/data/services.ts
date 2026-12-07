export interface Service {
  title: string;
  description: string;
  details: string[];
  format: string;
}

export const services: Service[] = [
  {
    title: 'Group Classes',
    description:
      'Strength, HIIT, yoga, boxing, spin and HYROX prep — 40+ coach-led classes a week, capped at 20 people so the coach can actually coach you.',
    details: ['40+ classes every week', 'All levels welcome', 'Coach-led, capped at 20'],
    format: '45–60 min · Studio floor',
  },
  {
    title: 'Personal Training',
    description:
      'One-to-one programming built around your goals, your schedule, and your body. Sessions include a full movement assessment to start.',
    details: ['Custom training plans', 'Form coaching in every session', 'Monthly progress reviews'],
    format: '60 min · By appointment · From ₹1,200/session',
  },
  {
    title: 'Nutrition Coaching',
    description:
      'Practical, judgement-free guidance built around real Indian food and real schedules. No cleanses, no rigid plans — just habits that last.',
    details: ['Weekly check-ins', 'Indian-diet meal templates', 'Works with any dietary style'],
    format: '6-week programme · Weekly check-ins',
  },
  {
    title: 'Recovery & Mobility',
    description:
      'Sauna, ice bath, guided stretching and breathwork for busy nervous systems. Training is only half the programme — recovery is the other half.',
    details: ['Sauna & ice bath included', 'Drop-in friendly', 'Includes take-home routines'],
    format: '30 min · Drop-in sessions',
  },
  {
    title: 'Open Gym Access',
    description:
      'Full access to squat racks, free weights, and conditioning zones across 12,000 sq ft. Coaching support is always on the floor when you need a spot.',
    details: ['7 days a week', 'Early and late hours', 'Barbell, dumbbell, and bodyweight zones'],
    format: 'Membership · 05:30–22:00',
  },
  {
    title: 'HYROX Prep',
    description:
      'Our 12-week race preparation batch: sleds, wall balls, farmer carries and the running between them. Forty members through their first race so far.',
    details: ['12-week structured plan', 'Two race simulations', 'Small batch — 12 spots'],
    format: '6:00 AM batch · Mon / Wed / Fri',
  },
];
