export interface Subject {
  id: string;
  name: string;
  levels: string[];
  description: string;
  iconName: string;
}

export interface PricingCard {
  id: string;
  title: string;
  price: string;
  subjects: string[];
  isHighlighted?: boolean;
}

export interface ContactPerson {
  name: string;
  phone: string;
  link: string;
  avatarColor: string;
}
