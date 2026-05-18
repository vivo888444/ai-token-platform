import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase configuration missing. Using demo mode.');
}

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-key',
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
    },
  }
);

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          username: string;
          email: string;
          token_balance: number;
          role: 'user' | 'admin';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          username?: string;
          email?: string;
          token_balance?: number;
          role?: 'user' | 'admin';
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          username?: string;
          email?: string;
          token_balance?: number;
          role?: 'user' | 'admin';
          updated_at?: string;
        };
      };
      token_transactions: {
        Row: {
          id: string;
          user_id: string;
          amount: number;
          type: 'recharge' | 'consume' | 'gift';
          description: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          amount: number;
          type: 'recharge' | 'consume' | 'gift';
          description: string;
          created_at?: string;
        };
        Update: {
          amount?: number;
          type?: 'recharge' | 'consume' | 'gift';
          description?: string;
        };
      };
      packages: {
        Row: {
          id: string;
          name: string;
          price: number;
          token_amount: number;
          discount: number;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          price: number;
          token_amount: number;
          discount?: number;
          is_active?: boolean;
          created_at?: string;
        };
        Update: {
          name?: string;
          price?: number;
          token_amount?: number;
          discount?: number;
          is_active?: boolean;
        };
      };
      orders: {
        Row: {
          id: string;
          order_no: string;
          user_id: string;
          package_id: string;
          amount: number;
          token_amount: number;
          status: 'pending' | 'completed' | 'failed' | 'refunded';
          payment_method: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          order_no: string;
          user_id: string;
          package_id: string;
          amount: number;
          token_amount: number;
          status?: 'pending' | 'completed' | 'failed' | 'refunded';
          payment_method: string;
          created_at?: string;
        };
        Update: {
          status?: 'pending' | 'completed' | 'failed' | 'refunded';
        };
      };
      announcements: {
        Row: {
          id: string;
          title: string;
          content: string;
          is_pinned: boolean;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          content: string;
          is_pinned?: boolean;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          title?: string;
          content?: string;
          is_pinned?: boolean;
          is_active?: boolean;
          updated_at?: string;
        };
      };
      tools: {
        Row: {
          id: string;
          name: string;
          description: string;
          icon: string;
          category: string;
          token_cost: number;
          is_enabled: boolean;
          usage_count: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description: string;
          icon: string;
          category: string;
          token_cost: number;
          is_enabled?: boolean;
          usage_count?: number;
          created_at?: string;
        };
        Update: {
          name?: string;
          description?: string;
          token_cost?: number;
          is_enabled?: boolean;
          usage_count?: number;
        };
      };
    };
  };
};
