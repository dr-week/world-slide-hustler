import { createClient, SupabaseClient } from '@supabase/supabase-js';

const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {};
const URL = env.VITE_SUPABASE_URL;
const KEY = env.VITE_SUPABASE_ANON_KEY;
const LOCAL_KEY = 'sunset_plaza_save_v1';

export interface PlayerSaveData {
  name: string;
  outfitTint: number;
  coins: number;
  streak: number;
}

const supabase: SupabaseClient | null = URL && KEY ? createClient(URL, KEY) : null;

export async function signInWithGoogle() {
  if (!supabase) return { error: 'Configure VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY' };
  return supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: window.location.origin } });
}

export async function saveGame(data: PlayerSaveData) {
  localStorage.setItem(LOCAL_KEY, JSON.stringify(data));
  if (!supabase) return;
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return;
  await supabase.from('player_saves').upsert({ user_id: auth.user.id, data, updated_at: new Date().toISOString() });
}

export async function loadGame(): Promise<PlayerSaveData | null> {
  if (supabase) {
    const { data: auth } = await supabase.auth.getUser();
    if (auth.user) {
      const { data } = await supabase.from('player_saves').select('data').eq('user_id', auth.user.id).single();
      if (data?.data) return data.data as PlayerSaveData;
    }
  }
  const raw = localStorage.getItem(LOCAL_KEY);
  return raw ? (JSON.parse(raw) as PlayerSaveData) : null;
}
