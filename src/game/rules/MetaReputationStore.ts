export type ClubId = 'cafe' | 'runway' | 'drift';

export interface ClubRep {
  cafe: number;
  runway: number;
  drift: number;
  deliveries: number;
}

const KEY = 'sunset_plaza_rep_v1';

export function loadClubRep(): ClubRep {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { cafe: 0, runway: 0, drift: 0, deliveries: 0, ...JSON.parse(raw) };
  } catch { /* ignore */ }
  return { cafe: 0, runway: 0, drift: 0, deliveries: 0 };
}

export function addClubRep(club: ClubId, pts: number): ClubRep {
  const rep = loadClubRep();
  rep[club] += pts;
  rep.deliveries += 1;
  try { localStorage.setItem(KEY, JSON.stringify(rep)); } catch { /* ignore */ }
  window.dispatchEvent(new CustomEvent('club-rep', { detail: rep }));
  return rep;
}
