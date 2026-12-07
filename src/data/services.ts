export interface Service {
  slug: string;
  title: string;
  summary: string;
  points: string[];
}

export const services: Service[] = [
  {
    slug: 'family-medicine',
    title: 'Family Medicine',
    summary:
      'Checkups, long-term condition care and a doctor who knows your family history.',
    points: [
      'Routine checkups and health screenings',
      'Diabetes, blood pressure and asthma management',
      'Sick visits and follow-ups',
      'Referrals to specialists when you need one',
    ],
  },
  {
    slug: 'pediatrics',
    title: 'Paediatrics',
    summary:
      'Gentle care for newborns, children and teens, from fevers to growth checks.',
    points: [
      'Newborn and well-child visits',
      'Growth and development checks',
      'Childhood illness and fever care',
      'Routine immunisations',
    ],
  },
  {
    slug: 'womens-health',
    title: "Women's Health",
    summary:
      'Antenatal care, gynaecology and family-planning support in a private setting.',
    points: [
      'Antenatal and postnatal care',
      'Gynaecology consultations',
      'Screening and preventive checks',
      'Family planning counselling',
    ],
  },
  {
    slug: 'dental-care',
    title: 'Dental Care',
    summary:
      'Cleanings, fillings and gentle dental care for every age.',
    points: [
      'Checkups and scaling',
      'Fillings and extractions',
      'Children’s dentistry',
      'Emergency toothache visits',
    ],
  },
  {
    slug: 'diagnostics-lab',
    title: 'Diagnostics & Lab',
    summary:
      'In-house laboratory and basic imaging, with most reports ready within 24 hours.',
    points: [
      'Blood tests and pathology',
      'ECG and basic imaging referrals',
      'Home sample collection',
      'Reports available online or at the desk',
    ],
  },
  {
    slug: 'home-care',
    title: 'Home Care',
    summary:
      'Nursing, physiotherapy and sample collection at home for patients who cannot travel.',
    points: [
      'Home nursing and wound care',
      'Physiotherapy at home',
      'Elderly care support',
      'Post-hospital recovery visits',
    ],
  },
  {
    slug: 'physiotherapy',
    title: 'Physiotherapy',
    summary:
      'Hands-on rehab for back pain, sports injuries and post-surgery recovery.',
    points: [
      'Back, neck and joint pain',
      'Post-surgical rehabilitation',
      'Sports injuries',
      'Home sessions available',
    ],
  },
  {
    slug: 'dermatology',
    title: 'Dermatology',
    summary:
      'Practical care for skin, hair and nail concerns, from acne to chronic conditions.',
    points: [
      'Acne and eczema care',
      'Allergy-related skin issues',
      'Hair and nail concerns',
      'Minor procedures where needed',
    ],
  },
  {
    slug: 'ent-care',
    title: 'ENT Care',
    summary:
      'Ear, nose and throat care for infections, hearing concerns and sinus problems.',
    points: [
      'Ear infections and wax removal',
      'Sinus and allergy care',
      'Throat and voice concerns',
      'Hearing screening referrals',
    ],
  },
  {
    slug: 'vaccination',
    title: 'Vaccination',
    summary:
      "Children's immunisations, travel vaccines and seasonal flu shots.",
    points: [
      'Childhood immunisation schedule',
      'Flu and tetanus shots',
      'Travel vaccination advice',
      'Corporate vaccination drives',
    ],
  },
];
