export type Project = {
  id: string;
  title: string;
  description: string;
  short_description?: string;
  github_url?: string;
  live_url?: string;
  tech_stack?: string[];
  featured_image?: string;
  order: number;
  created_at: string;
};

export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image?: string;
  author: string;
  published_at?: string;
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
};

export type Profile = {
  id: string;
  full_name: string;
  short_bio: string;
  bio: string;
  email: string;
  avatar_url?: string;
  location?: string;
  github_url?: string;
  linkedin_url?: string;
  twitter_url?: string;
  updated_at: string;
};

export type Certificate = {
  id: string;
  title: string;
  description?: string;
  issuing_organization: string;
  issue_date: string;
  expiry_date?: string;
  credential_id?: string;
  credential_url?: string;
  file_url: string;
  thumbnail_url?: string;
  is_verified: boolean;
  order: number;
  created_at: string;
};
