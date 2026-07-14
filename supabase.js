import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://spdbjegtljqlmbbbwqxi.supabase.co";

const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNwZGJqZWd0bGpxbG1iYmJ3cXhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM0NjExNzksImV4cCI6MjA5OTAzNzE3OX0.fSmj5dMrUyRI5btpdR1lYeslgK5qrPR1K2YfB-DZ2-k";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);