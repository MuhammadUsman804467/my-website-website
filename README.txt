SETUP
1. supabase.com > New project > SQL Editor: paste supabase.sql and Run.
2. Copy the Project URL and public key into config.js.
3. Optional photos in images/: hero.jpg (home), me.jpg (about).
4. Already ran the old supabase.sql? Run this instead: alter table public.leads add column email text check (char_length(email) <= 120);
5. Put the whole folder online (e.g. drag it to app.netlify.com/drop).
6. Send a test message, then check Table Editor > leads.
