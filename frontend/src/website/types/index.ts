export interface Course {
  slug: string;
  title: string;
  category: string;
  image: string;
  duration: string;
  rating: string;
  reviews: number;
  students: string;
  short: string;
  description: string;
  learn: string[];
  curriculum: string[];
  certification: string;
}
export interface Service {
  id: string;
  title: string;
  tagline: string;
  description: string;
  duration: string;
  icon: string;
  color: string;
  features: string[];
  process: [string, string][];
}
export interface TeamMember {
  name: string;
  role: string;
  skill: string;
  image: string;
}
