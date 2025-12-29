import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://zuufhaqqapokqbhukomb.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp1dWZoYXFxYXBva3FiaHVrb21iIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUyNDYyOTksImV4cCI6MjA3MDgyMjI5OX0.yIoaRSm8s8Kyqbfs4EpcXrZX73z5nBegzhSnAaOJx9c";

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);
