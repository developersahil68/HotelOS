import { createClient } from "@supabase/supabase-js";
export const supabaseUrl = "https://wmxnxgurwnfjxdjdbpjp.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndteG54Z3Vyd25manhkamRicGpwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQwNzIwMjIsImV4cCI6MjA2OTY0ODAyMn0.noXjH3kO05wL8_PV0tcqQvtzzoRvCURk-yLqOb7oGZg";
const supabase = createClient(supabaseUrl, supabaseKey);
export default supabase;
