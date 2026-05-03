import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface TravelerData {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  passportNumber: string;
  nationality: string;
  isPrimary: boolean;
}

export interface SchengenCountryEntry {
  code: string;
  name: string;
  flag: string;
  startDate: string;
  endDate: string;
  nights: number;
  isMainDestination: boolean;
}

export interface ApplicationData {
  // flow type
  flowType: 'single' | 'schengen' | null;

  // destination
  destinationCountry: { code: string; name: string; flag: string; visaType?: string; fee?: number } | null;

  // schengen
  schengenCountries: SchengenCountryEntry[];
  mainDestinationCountry: string | null;
  userOverrideMainDestination: boolean;
  tripStartDate: string;
  tripEndDate: string;

  // personal info
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  nationality: string;
  passportNumber: string;
  passportExpiry: string;
  dateOfBirth: string;

  // travel details
  travelPurpose: string;
  accommodationName: string;
  accommodationAddress: string;

  // travelers
  travelers: TravelerData[];

  // appointment
  appointmentDate: string;
  appointmentTime: string;
  appointmentLocation: string;

  // OTP
  otpVerified: boolean;

  // payment
  paymentStatus: string;
}

const defaultApplication: ApplicationData = {
  flowType: null,
  destinationCountry: null,
  schengenCountries: [],
  mainDestinationCountry: null,
  userOverrideMainDestination: false,
  tripStartDate: '',
  tripEndDate: '',
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  nationality: '',
  passportNumber: '',
  passportExpiry: '',
  dateOfBirth: '',
  travelPurpose: '',
  accommodationName: '',
  accommodationAddress: '',
  travelers: [],
  appointmentDate: '',
  appointmentTime: '',
  appointmentLocation: '',
  otpVerified: false,
  paymentStatus: 'pending',
};

interface ApplicationContextType {
  application: ApplicationData;
  updateApplication: (updates: Partial<ApplicationData>) => void;
  resetApplication: () => void;
  computedMainDestination: () => SchengenCountryEntry | null;
}

const ApplicationContext = createContext<ApplicationContextType | null>(null);

export function ApplicationProvider({ children }: { children: ReactNode }) {
  const [application, setApplication] = useState<ApplicationData>(defaultApplication);

  const updateApplication = (updates: Partial<ApplicationData>) => {
    setApplication(prev => ({ ...prev, ...updates }));
  };

  const resetApplication = () => {
    setApplication(defaultApplication);
  };

  const computedMainDestination = (): SchengenCountryEntry | null => {
    if (application.schengenCountries.length === 0) return null;
    return application.schengenCountries.reduce((prev, curr) =>
      curr.nights > prev.nights ? curr : prev
    );
  };

  return (
    <ApplicationContext.Provider value={{ application, updateApplication, resetApplication, computedMainDestination }}>
      {children}
    </ApplicationContext.Provider>
  );
}

export function useApplication() {
  const ctx = useContext(ApplicationContext);
  if (!ctx) throw new Error('useApplication must be used within ApplicationProvider');
  return ctx;
}
