import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "https://bchqwuwrkpkbujfdlshc.supabase.co";
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJjaHF3dXdya3BrYnVqZmRsc2hjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMxNDI0NjQsImV4cCI6MjA4ODcxODQ2NH0.2V8Dx4CHLdhBpDVdbqVIj9W0B6Y7UskfquPPoUivfks";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default supabase;
