
import { Hospital, PatientCase } from '../types';

export const CITIES = ['Vijayawada', 'Visakhapatnam', 'Guntur', 'Tirupati', 'Kurnool', 'Nellore', 'Anantapur', 'Rajahmundry'];

export const SPECIALTIES = [
  'Cardiology', 'Nephrology', 'Oncology', 'Orthopedics', 'Neurology', 
  'Gastroenterology', 'Pediatrics', 'Obstetrics & Gynecology', 'Emergency Medicine'
];

export const HOSPITALS: Hospital[] = [
  {
    id: 'h1',
    name: 'KIMS Hospitals',
    city: 'Visakhapatnam',
    address: 'Seethammadhara, Vizag, AP',
    type: 'Private',
    specialties: ['Cardiology', 'Neurology', 'Oncology', 'Emergency Medicine'],
    insuranceAccepted: ['Aarogyasri', 'Ayushman Bharat', 'Private'],
    rating: 4.8,
    emergencySupport: true,
    contact: '0891-123456',
    image: 'https://picsum.photos/seed/kims/600/400'
  },
  {
    id: 'h2',
    name: 'Ramesh Hospitals',
    city: 'Vijayawada',
    address: 'Near ITI Road, Vijayawada, AP',
    type: 'Private',
    specialties: ['Cardiology', 'Nephrology', 'Orthopedics'],
    insuranceAccepted: ['Aarogyasri', 'Private'],
    rating: 4.7,
    emergencySupport: true,
    contact: '0866-245678',
    image: 'https://picsum.photos/seed/ramesh/600/400'
  },
  {
    id: 'h3',
    name: 'Govt General Hospital (GGH)',
    city: 'Guntur',
    address: 'Main Road, Guntur, AP',
    type: 'Govt',
    specialties: ['Emergency Medicine', 'Pediatrics', 'Obstetrics & Gynecology', 'General Medicine'],
    insuranceAccepted: ['Aarogyasri', 'Ayushman Bharat'],
    rating: 4.2,
    emergencySupport: true,
    contact: '0863-111222',
    image: 'https://picsum.photos/seed/ggh/600/400'
  },
  {
    id: 'h4',
    name: 'Apollo Hospitals',
    city: 'Nellore',
    address: 'Muthukur Road, Nellore, AP',
    type: 'Private',
    specialties: ['Oncology', 'Gastroenterology', 'Nephrology'],
    insuranceAccepted: ['Private', 'Self Pay'],
    rating: 4.9,
    emergencySupport: true,
    contact: '0861-555666',
    image: 'https://picsum.photos/seed/apollo/600/400'
  },
  {
    id: 'h5',
    name: 'SVIMS',
    city: 'Tirupati',
    address: 'Alipiri Road, Tirupati, AP',
    type: 'Govt',
    specialties: ['Cardiology', 'Neurology', 'Oncology'],
    insuranceAccepted: ['Aarogyasri', 'Ayushman Bharat'],
    rating: 4.5,
    emergencySupport: true,
    contact: '0877-223344',
    image: 'https://picsum.photos/seed/svims/600/400'
  }
];

export const MOCK_CASES: PatientCase[] = [
  {
    id: 'case1',
    patientName: 'Venkata Rao',
    diagnosis: 'Acute Myocardial Infarction',
    insuranceId: 'ASRI-1234567',
    insuranceType: 'Aarogyasri',
    status: 'Admission Confirmed',
    updatedAt: new Date().toISOString(),
    hospitalId: 'h2'
  }
];
