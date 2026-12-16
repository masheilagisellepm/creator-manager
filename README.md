# Creator Manager - GitHub Version (Way B)

Sarili mong version - minimal, malinaw, malinis. Next.js + Supabase.

## Ano laman
- Home feed
- SuperChat - bagong window, Online Fans
- SuperVault - folders + grid, upload
- Scripts - table Groups / Price / Media / Sent 7D / Earned 7D / Status, Import + New Script
- SuperQueue - calendar + detail
- AI Assistant - Suggest Caption, Find in Vault, Clean Up Queue

## Paano i-upload sa GitHub
1. github.com > New repository > name: creator-manager > Public > Create
2. Upload lahat ng files sa ZIP na to (drag & drop)
3. Commit

## Paano i-deploy ng libre (Vercel)
1. vercel.com > Add New Project > Import yung repo mo
2. Deploy - libre, walang monthly

## Paano i-connect sa Supabase (para naka-save talaga)
1. supabase.com > New Project (libre)
2. SQL Editor > run mo yung laman ng supabase/schema.sql
3. Settings > API > copy URL + anon key
4. Sa Vercel > Settings > Environment Variables > lagay NEXT_PUBLIC_SUPABASE_URL at NEXT_PUBLIC_SUPABASE_ANON_KEY
5. Redeploy

Kung walang Supabase pa, gagana pa rin - naka-local muna yung data sa browser mo.

## Paano mag-edit
Buksan mo lang yung file na gusto mo ayusin:
- app/page.js = Home
- app/superchat/page.js = SuperChat
- app/supervault/page.js = SuperVault
- app/scripts/page.js = Scripts
- app/queue/page.js = SuperQueue
- components/Sidebar.js = left rail + flyouts
- components/AIAssistant.js = AI
