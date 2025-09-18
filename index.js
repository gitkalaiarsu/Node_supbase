require('dotenv').config();

let express = require('express');
let app = express();
let authRouter = require('./router/auth');
const { validateSupabaseConfig } = require('./config/supabase');

const PORT = process.env.PORT || 3000;

if (!validateSupabaseConfig()) {
    console.error('Invalid Supabase configuration. Please check your environment variables.');
}

app.use(express.json());
app.use('/auth', authRouter);


app.listen(PORT, (err) => {
    if (err) {
        console.error('Failed to start server:', err.message, err.stack);
        process.exit(1);
    }
});
