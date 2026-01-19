
export interface Property {
  id: string;
  title: string;
  location: string;
  price: string;
  beds: number;
  baths: number;
  sqft: number;
  image: string;
  category: 'Sales' | 'Lease' | 'Development';
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface NavLink {
  name: string;
  path: string;
}

export interface FormFields {
  fullName: string;
  email: string;
  phone: string;
  interest: string;
  dateTime: string;
  message: string;
}
