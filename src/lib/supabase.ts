import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables. Ensure VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are set.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          avatar_url: string | null;
          branch: string | null;
          year: string | null;
          college: string | null;
          career_goal: string | null;
          bio: string | null;
          target_role: string | null;
          skills: string[] | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<Database['public']['Tables']['profiles']['Row']>;
        Update: Partial<Database['public']['Tables']['profiles']['Row']>;
      };
      courses: {
        Row: {
          id: string;
          title: string;
          provider: string | null;
          category: string | null;
          difficulty: string | null;
          duration_hours: number | null;
          rating: number | null;
          skills: string[] | null;
          thumbnail_url: string | null;
          description: string | null;
          created_at: string;
        };
        Insert: Partial<Database['public']['Tables']['courses']['Row']>;
        Update: Partial<Database['public']['Tables']['courses']['Row']>;
      };
      enrollments: {
        Row: {
          id: string;
          user_id: string;
          course_id: string;
          progress: number;
          status: string;
          enrolled_at: string;
          completed_at: string | null;
        };
        Insert: Partial<Database['public']['Tables']['enrollments']['Row']>;
        Update: Partial<Database['public']['Tables']['enrollments']['Row']>;
      };
      payments: {
        Row: {
          id: string;
          user_id: string;
          plan: string;
          amount: number;
          currency: string;
          status: string;
          created_at: string;
        };
        Insert: Partial<Database['public']['Tables']['payments']['Row']>;
        Update: Partial<Database['public']['Tables']['payments']['Row']>;
      };
      projects: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          description: string | null;
          skills: string[] | null;
          difficulty: string | null;
          status: string;
          github_url: string | null;
          created_at: string;
        };
        Insert: Partial<Database['public']['Tables']['projects']['Row']>;
        Update: Partial<Database['public']['Tables']['projects']['Row']>;
      };
      notifications: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          message: string;
          type: string;
          read: boolean;
          created_at: string;
        };
        Insert: Partial<Database['public']['Tables']['notifications']['Row']>;
        Update: Partial<Database['public']['Tables']['notifications']['Row']>;
      };
    };
  };
};
