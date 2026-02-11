
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config();

const supabaseUrl = process.env.PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.PUBLIC_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

async function check() {
    console.log('--- Checking Database Status ---');

    // 1. Check 'posts' table columns (hacky way via select)
    const { data: posts, error: postError } = await supabase.from('posts').select('*').limit(1);

    if (postError) {
        console.error('❌ Error assessing posts table:', postError.message);
    } else {
        console.log('✅ Posts table exists.');
        if (posts.length > 0) {
            const keys = Object.keys(posts[0]);
            console.log('   Columns:', keys.join(', '));
            if (!keys.includes('likes')) console.error('❌ "likes" column is MISSING.');
            else console.log('✅ "likes" column exists.');
        } else {
            console.log('   Table is empty, cannot verify columns strictly but likely ok if no error.');
            // Try to insert a dummy with 'likes' to test schema
            const { error: insertError } = await supabase.from('posts').insert({
                title: 'schema_test', body: 'test', likes: 0
            }).select();

            if (insertError && insertError.message.includes('likes')) {
                console.error('❌ "likes" column is DEFINITELY MISSING (Insert failed).');
            } else if (insertError) {
                console.error('⚠️ Insert test failed for other reason:', insertError.message);
            } else {
                console.log('✅ "likes" column exists (Insert succeeded).');
                // clean up
                await supabase.from('posts').delete().eq('title', 'schema_test');
            }
        }
    }

    // 2. Check Storage Buckets
    console.log('\n--- Checking Storage Buckets ---');
    const { data: buckets, error: bucketError } = await supabase.storage.listBuckets();

    if (bucketError) {
        console.error('❌ Error listing buckets:', bucketError.message);
    } else {
        const imageBucket = buckets.find(b => b.name === 'images');
        if (imageBucket) {
            console.log('✅ "images" bucket exists.');
            console.log(`   Public: ${imageBucket.public}`);
        } else {
            console.error('❌ "images" bucket is MISSING.');
        }
    }
}

check();
