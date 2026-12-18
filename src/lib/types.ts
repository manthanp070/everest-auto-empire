export type Car = {
  id: string;
  title: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  km_driven: number;
  fuel: string;
  transmission: string;
  owners: number;
  color: string;
  registration: string;
  description: string;
  image_urls: string[];
  status: 'available' | 'sold' | 'reserved';
  featured: boolean;
  created_at: string;
};

export type Service = {
  id: string;
  title: string;
  description: string;
  icon: string;
  sort_order: number;
  active: boolean;
};

export type Testimonial = {
  id: string;
  name: string;
  city: string;
  rating: number;
  comment: string;
  published: boolean;
  created_at: string;
};

export type Enquiry = {
  id: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  car_id: string | null;
  status: 'new' | 'contacted' | 'closed';
  created_at: string;
};

export type SiteSettings = Record<string, string>;

export function formatINR(price: number): string {
  if (price >= 100000) {
    const lakh = price / 100000;
    return `₹${lakh % 1 === 0 ? lakh.toFixed(0) : lakh.toFixed(2)} Lakh`;
  }
  return `₹${price.toLocaleString('en-IN')}`;
}

export function formatKm(km: number): string {
  return `${km.toLocaleString('en-IN')} km`;
}
