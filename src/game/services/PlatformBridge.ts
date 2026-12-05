export type StorePlatform = 'steam' | 'google-play' | 'itch' | 'web';

interface NativeStoreBridge {
  unlockAchievement?: (id: string) => void;
}

export function getStorePlatform(): StorePlatform {
  const w = window as unknown as Record<string, unknown>;
  if (w.steamworks) return 'steam';
  if (w.AndroidPlayGames || /wv|Capacitor/i.test(navigator.userAgent)) return 'google-play';
  if (window.location.hostname.includes('itch.io') || window.location.hostname.includes('hwcdn.net')) return 'itch';
  return 'web';
}

export function unlockAchievement(id: string) {
  const w = window as unknown as { steamworks?: NativeStoreBridge; AndroidPlayGames?: NativeStoreBridge };
  w.steamworks?.unlockAchievement?.(id);
  w.AndroidPlayGames?.unlockAchievement?.(id);
}
