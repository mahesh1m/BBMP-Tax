
export interface TaxRecord {
  year: string;
  link: string;
  category: 'Property Tax';
}

export interface SupportDocument {
  name: string;
  link: string;
  category: 'Supporting' | 'Khata/EC';
}

export interface UserProfile {
  name: string;
  flatNumber: string;
  apartment: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
