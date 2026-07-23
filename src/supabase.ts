import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL as string;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(url, anonKey);

export type ReviewImage = {
  id: number;
  review_id: number;
  image_url: string;
  created_at: string;
};

export type Review = {
  id: number;
  product_id: string;
  name: string;
  city: string | null;
  rating: number;
  comment: string;
  created_at: string;
  review_images?: ReviewImage[];
};
