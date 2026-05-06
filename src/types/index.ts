export interface NavLink {
  label: string;
  href: string;
}

export interface FeatureCard {
  title: string;
  description: string;
  imageLight: string;
  imageDark: string;
  ctaText: string;
  ctaHref: string;
  reverse?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface AvatarData {
  name: string;
  src: string;
  style: React.CSSProperties;
}

export interface UsernameInputState {
  value: string;
  status: "default" | "available" | "taken" | "checking";
}

// Profile page types
export interface ProfileData {
  username: string;
  displayName: string;
  headline: string;
  bio: string;
  website: string;
  avatarUrl: string;
  followers: number;
  tags: string[];
  socialLinks: SocialLink[];
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  linkUrl: string;
  tags?: string[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  duration: string;
  location?: string;
  description?: string;
  current?: boolean;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  year: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  startDate: string;
  expiryDate?: string;
}

export type ProfileTab = "work" | "resume" | "posts";

export interface JobListing {
  id: string;
  title: string;
  company: string;
  timeAgo: string;
  locationType: "remote" | "hybrid" | "in-office";
  location: string;
  experience?: string;
  hasPeerlistApply?: boolean;
  isAd?: boolean;
  adSponsor?: string;
  adDescription?: string;
}
