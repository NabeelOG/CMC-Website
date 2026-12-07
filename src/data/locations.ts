export interface Branch {
  name: string;
  area: string;
  address: string;
  phone: string;
  hours: string;
  note?: string;
}

export const branches: Branch[] = [
  {
    name: 'CMC Maliyekkappady',
    area: 'Maliyekkappady',
    address: 'Maliyekkappady',
    phone: '+00 0000 000000',
    hours: 'Open 24 hours · 7 days',
    note: 'Basic healthcare · Home care',
  },
  {
    name: 'CMC Kunnathery',
    area: 'Kunnathery',
    address: 'Kunnathery',
    phone: '+00 0000 000001',
    hours: 'Daily 9 AM–10 PM',
    note: 'Basic healthcare · Home care',
  },
  {
    name: 'CMC Kangarappady',
    area: 'Kangarappady',
    address: 'Kangarappady',
    phone: '+00 0000 000002',
    hours: 'Open 24 hours · 7 days',
    note: 'Basic healthcare · Home care · Dental',
  },
  {
    name: 'CMC Naalammile',
    area: 'Naalammile',
    address: 'Naalammile',
    phone: '+00 0000 000003',
    hours: 'Daily 9 AM–10 PM',
    note: 'Basic healthcare · Home care',
  },
];

export const futureBranches = [
  {
    name: 'CMC Vennala',
    status: 'Opening soon',
    detail:
      'Our flagship clinic - top of the line care with basic healthcare, home care, dental, skin care and aesthetics, open 24 hours.',
  },
];
