const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();
const supabaseUrl = process.env.SUPABASE_URL ;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
        autoRefreshToken: false,
        persistSession: false
    }
});

const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
    auth: {
        autoRefreshToken: false,
        persistSession: false
    }
});

const validateSupabaseConfig = () => {
    try {
        if (!process.env.SUPABASE_URL) {
            console.error('Supabase configuration error: SUPABASE_URL is not set or using placeholder value');
            return false;
        }
        
        if (!process.env.SUPABASE_ANON_KEY) {
            console.error('Supabase configuration error: SUPABASE_ANON_KEY is not set or using placeholder value');
            return false;
        }
        
        console.log('Supabase configuration validated successfully');
        console.log('Using anon key for auth operations');
        return true;
    } catch (error) {
        console.error('Supabase configuration validation error:', error.message, error.stack);
        return false;
    }
};

module.exports = {
    supabase,
    supabaseAdmin,
    validateSupabaseConfig
}; 