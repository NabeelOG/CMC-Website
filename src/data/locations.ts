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
    name: 'CMC Health Avenue',
    area: 'Central District',
    address: '24 Health Avenue, Central District',
    phone: '+00 0000 000000',
    hours: 'Mon–Sat 8 AM–10 PM · Sun 9 AM–4 PM',
    note: 'Walk-ins welcome · Full lab on site',
  },
  {
    name: 'CMC Riverside',
    area: 'Riverside',
    address: '8 River Road, Riverside',
    phone: '+00 0000 000001',
    hours: 'Mon–Sat 8 AM–9 PM · Sun 9 AM–4 PM',
    note: 'Walk-ins welcome · Dental & physio',
  },
  {
    name: 'CMC Garden Town',
    area: 'Garden Town',
    address: '112 Garden Town Main Road',
    phone: '+00 0000 000002',
    hours: 'Mon–Sat 9 AM–9 PM',
    note: 'Home care hub · Sample collection',
  },
];

export const futureBranches = [
  { name: 'CMC Lakeside', status: 'Opening 2027', detail: 'Family medicine, lab and pharmacy under one roof.' },
  { name: 'CMC South Market', status: 'In planning', detail: 'A small evening-hours clinic focused on paediatrics.' },
];
