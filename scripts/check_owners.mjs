
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config();

const supabase = createClient(process.env.PUBLIC_SUPABASE_URL, process.env.PUBLIC_SUPABASE_ANON_KEY);

async function check() {
    console.log('--- Checking Posts & Ownership ---');
    const { data: posts, error } = await supabase.from('posts').select('id, title, user_id');

    if (error) {
        console.error('Error:', error);
        return;
    }

    console.log('Posts found:', posts.length);
    posts.forEach(p => {
        console.log(`- [${p.title}] ID: ${p.id}, Owner: ${p.user_id}`);
    });

    console.log('\n--- Checking Policies ---');
    // We can't easily list policies via JS client typically, but we know what we set.
    // "Users can delete own images" -> "auth.uid() = owner"
    // Wait, did we set DELETE policy for POSTS?
    // In database_setup.sql, we did:
    // create policy "Users can delete their own posts" on posts for delete using ( auth.uid() = user_id );

    // IF the test post has NULL user_id, no one can delete it via Client (authenticated).
}

check();
