import { createClient } from "@supabase/supabase-js";

// Read env variables
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Debug: check if values are loaded
console.log("SUPABASE URL:", supabaseUrl);
console.log("SUPABASE ANON KEY:", supabaseAnonKey);

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
