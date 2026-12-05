# Google Login & Global Cloud Saves (Supabase SDK)

## 1. Architecture (`src/game/services/CloudSaveService.ts`)
- **SDK**: `@supabase/supabase-js` (open-source, works directly from browser/GitHub Pages).
- **Guest-First + Google OAuth**: Players can enter as guests (`localStorage`) or click **Sign in with Google** (`signInWithGoogle()`) to sync their **Creator Name**, **Avatar/Outfit**, **Coins**, and **Streaks** across any device worldwide.

## 2. Setup Steps (5 Minutes)
1. Create a free project at **supabase.com**.
2. Enable **Google Provider** under *Authentication → Providers* (using your Google Cloud OAuth Client ID & Secret).
3. Run this SQL in Supabase SQL Editor:
   ```sql
   create table player_saves (
     user_id uuid primary key references auth.users(id),
     data jsonb not null,
     updated_at timestamptz default now()
   );
   alter table player_saves enable row level security;
   create policy "own save" on player_saves for all using (auth.uid() = user_id);
   ```
4. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to `.env` (or GitHub Actions secrets).
