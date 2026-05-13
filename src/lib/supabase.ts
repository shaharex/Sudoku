import { createBrowserClient } from '@supabase/auth-helpers-nextjs';

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: { id: string; username: string; created_at: string };
        Insert: { id: string; username: string; created_at?: string };
        Update: { username?: string };
      };
      game_stats: {
        Row: {
          id: string;
          user_id: string;
          difficulty: string;
          completion_time_seconds: number;
          completed_at: string;
        };
        Insert: {
          user_id: string;
          difficulty: string;
          completion_time_seconds: number;
          completed_at?: string;
        };
        Update: never;
      };
      daily_completions: {
        Row: {
          id: string;
          user_id: string;
          puzzle_date: string;
          time_seconds: number;
          completed_at: string;
        };
        Insert: {
          user_id: string;
          puzzle_date: string;
          time_seconds: number;
          completed_at?: string;
        };
        Update: never;
      };
    };
  };
};

export const createClient = () =>
  createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
