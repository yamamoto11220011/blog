
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config();

const supabaseUrl = process.env.PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.PUBLIC_SUPABASE_ANON_KEY;
// Use service role key if available for admin tasks, but we want to test anon access like the browser
// actually `posts` usually requires auth to insert.
// So let's try to just SELECT first with full data.

const supabase = createClient(supabaseUrl, supabaseKey);

async function check() {
    console.log(`Checking connection to: ${supabaseUrl}`);

    // 1. Check Table Existence via Select
    console.log('Attempting SELECT...');
    const { data, error } = await supabase.from('posts').select('*').limit(1);

    if (error) {
        console.error('SELECT Failed:', error);
        if (error.code === '42P01' || error.message.includes('404')) {
            console.log('CONCLUSION: Table "posts" is MISSING.');
        } else {
            console.log('CONCLUSION: Table exists but other error.');
        }
    } else {
        console.log('SELECT Success!');
        console.log('Data retrieved:', data);
        console.log('CONCLUSION: Backend is WORKING.');
    }
}

check();
