import { createClient } from '@supabase/supabase-js';

const envUrl = import.meta.env.PUBLIC_SUPABASE_URL;
const envKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

const isValidUrl = (url: string) => {
    try {
        new URL(url);
        return true;
    } catch {
        return false;
    }
};

const supabaseUrl = isValidUrl(envUrl) ? envUrl : 'https://placeholder.supabase.co';
const supabaseKey = envKey || 'placeholder';

export const supabase = createClient(supabaseUrl, supabaseKey);
