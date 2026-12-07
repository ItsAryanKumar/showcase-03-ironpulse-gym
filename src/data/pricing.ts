export interface Plan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted: boolean;
}

export const plans: Plan[] = [
  {
    name: 'Essential',
    price: '2,999',
    period: 'per month',
    description: 'Open gym plus classes, for the regular trainer.',
    features: ['Open gym access, 05:30–22:00', '20 group classes a month', 'Locker room & showers', 'Starter nutrition consult', 'Free trial class'],
    highlighted: false,
  },
  {
    name: 'All-Access',
    price: '4,999',
    period: 'per month',
    description: 'Our most popular plan — everything, unlimited, anytime.',
    features: [
      'Unlimited open gym access',
      'Unlimited group classes',
      'Sauna & ice bath included',
      'Monthly body-composition scan',
      'Quarterly program review with a coach',
      '2 guest passes a month',
    ],
    highlighted: true,
  },
  {
    name: 'Couple / Family',
    price: '7,999',
    period: 'per month',
    description: 'Two members, one plan — train together, save together.',
    features: ['Everything in All-Access × 2', 'Shared PT discount (20% off)', 'Family challenge entries', "Kids' fitness workshop access", 'Priority class booking'],
    highlighted: false,
  },
];
