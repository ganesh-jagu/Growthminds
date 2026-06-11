export interface CurriculumChapter {
  chapter: string;
  title: string;
  duration: string;
  topics: string[];
}

export interface ClassTiming {
  day: string;
  time: string;
  mode: string;
}

export interface Professor {
  name: string;
  title: string;
  company: string;
  experience: string;
  bio: string;
  avatar: string;
}

export interface Course {
  id: number;
  slug: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  duration: string;
  rating: number;
  reviews: number;
  enrolled: number;
  price: number;
  originalPrice: number;
  emiPrice: string;
  technologies: string[];
  mode: string;
  placement: boolean;
  image: string;
  badge: string;
  level: string;
  category: string;
  nextBatch: string;
  highlights: string[];
  classTimings: ClassTiming[];
  curriculum: CurriculumChapter[];
  projects: string[];
  professor: Professor;
  certifications: string[];
  placementSupport: string[];
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  review: string;
  rating: number;
  avatar: string;
  salary: string;
}

export interface Stat {
  value: string;
  label: string;
  icon: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface HiringPartner {
  name: string;
  logo: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Mentor {
  name: string;
  role: string;
  exp: string;
  avatar: string;
  company: string;
  bio: string;
}

export interface WhyFeature {
  title: string;
  desc: string;
  icon: string;
}

export interface JourneyStep {
  step: string;
  title: string;
  desc: string;
}

export interface RecentPlacement {
  name: string;
  role: string;
  company: string;
  date: string;
  salary: string;
  avatar?: string;
}

export interface PlacementStat {
  value: string;
  label: string;
}

export interface ContactInfo {
  phonePrimary: string;
  phoneSecondary: string;
  whatsapp: string;
  email: string;
  emailSecondary: string;
  addressLine: string;
  addressSub: string;
  officeHours: string;
  officeHoursSub: string;
}
