export type PracticeArea = {
  title: string;
  description: string;
  icon: string;
};

export type Lawyer = {
  name: string;
  title: string;
  specialties: string[];
  bio: string;
  email: string;
  image: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  image: string;
  content: string;
};

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
};

export type FAQItem = {
  question: string;
  answer: string;
};
