
// Conexao com o Supabase

const SUPABASE_URL = "http://localhost:3000";
const SUPABASE_KEY = "sb_publishable_8e9kAJKCSU7eA7kdm5YfLA_oguhmzIU";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);
