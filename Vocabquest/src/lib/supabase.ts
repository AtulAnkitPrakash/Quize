import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Word {
  id: string;
  word: string;
  meaning: string;
  hindi: string;
  quiz_number: number;
  word_number: number;
  created_at: string;
}

export interface UserProgress {
  id: string;
  quiz_number: number;
  completed: boolean;
  score: number;
  total_questions: number;
  completed_at: string | null;
  created_at: string;
}
