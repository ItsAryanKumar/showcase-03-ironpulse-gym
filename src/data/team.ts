export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  initials: string;
}

export const team: TeamMember[] = [
  {
    name: 'Arjun Shetty',
    role: 'Head Coach & Founder',
    bio: 'Ex-national powerlifter with a 240 kg deadlift. Arjun founded IronPulse in 2019 after a decade coaching in Mumbai and London, and writes all our strength programming.',
    initials: 'AS',
  },
  {
    name: 'Divya Menon',
    role: 'Head of Yoga & Mobility',
    bio: 'RYT-500 yoga teacher and physiotherapist. Divya runs our mobility and yoga programme and leads the injury-prevention screening every new member gets.',
    initials: 'DM',
  },
  {
    name: "Marcus D'Costa",
    role: 'HIIT & HYROX Coach',
    bio: "HYROX doubles finisher and former CrossFit Games regional athlete. Marcus coaches our conditioning and HYROX prep batches.",
    initials: 'MD',
  },
  {
    name: 'Priya Nair',
    role: 'Nutrition Coach',
    bio: 'Sports nutritionist (MSc, NIN Hyderabad). Priya builds practical Indian-diet plans — more dal and eggs, fewer imported powders.',
    initials: 'PN',
  },
];

export interface Value {
  title: string;
  description: string;
}

export const values: Value[] = [
  {
    title: 'Strong for life',
    description:
      'We train for the body you take into your sixties, not a look for one summer. Every programme is built to last.',
  },
  {
    title: 'Coaching, not barking',
    description:
      'No yelling, no ego. Our coaches explain the why behind every set so you can train intelligently on your own.',
  },
  {
    title: 'Everyone belongs',
    description:
      'Whatever your starting point, the floor is yours. We scale every class and meet you exactly where you are.',
  },
  {
    title: 'Recovery counts',
    description:
      'Sauna, ice bath and mobility work are part of the programme, not an afterthought. Training breaks you down; recovery builds you back.',
  },
];
