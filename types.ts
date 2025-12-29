
export type InsuranceType = 'Aarogyasri' | 'Ayushman Bharat' | 'Private' | 'Self Pay';

export interface Hospital {
  id: string;
  name: string;
  city: string;
  address: string;
  type: 'Govt' | 'Private';
  specialties: string[];
  insuranceAccepted: InsuranceType[];
  rating: number;
  emergencySupport: boolean;
  contact: string;
  image: string;
}

export type CaseStatus = 'Case Received' | 'Hospital Contacted' | 'Admission Confirmed' | 'Patient Admitted' | 'Discharged';

export interface PatientCase {
  id: string;
  patientName: string;
  diagnosis: string;
  insuranceId: string;
  insuranceType: InsuranceType;
  status: CaseStatus;
  updatedAt: string;
  hospitalId?: string;
}

export interface User {
  id: string;
  name: string;
  role: 'patient' | 'admin' | 'doctor';
  phone: string;
}
