import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https://faxebmzlaorrwpivslph.supabase.co";
const supabaseKey = "sb_publishable_AXRT3pFVX0TWpdgB5Imttw_oJDySNzw";
// const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
