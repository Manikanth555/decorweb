import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://hwzduprnbbsrobzledxh.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh3emR1cHJuYmJzcm9iemxlZHhoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMyMDQ2MDYsImV4cCI6MjA4ODc4MDYwNn0._NjSnqU1QjD2oLZs8pqC9Ub2thSbwqXuCKlCqITJofw";

export const supabase = createClient(supabaseUrl, supabaseKey);
