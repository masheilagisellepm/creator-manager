# Creator Manager - AGENCY FULL - Pang-benta
Bawat buyer = sariling Vercel deployment + sariling Supabase project.
Hindi isang link sa lahat. Isang deployment = isang agency lang.

Deploy per buyer:
1. Duplicate this repo / project in Vercel for that buyer only
2. Create new Supabase project for that buyer only, run supabase-schema.sql
3. Set env: NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY (buyer's own)
4. Deploy, give buyer their own link + admin access
5. Never give demo link to buyer.

Features included: Agency Overview + CRM, Creator Switcher, Add Creator (profile details only, NO real OF password), OnlyFans Account shell per creator, SuperChat, SuperVault, Scripts with paste CSV import, SuperQueue, Promos, Earnings, Chatters, Admin, AI Assistant.
Data persists in browser localStorage for demo; connect Supabase for real per-agency DB using supabase-schema.sql.
