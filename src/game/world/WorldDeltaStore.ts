import { PropType } from '../models/PropFactory';

export interface SavedProp {
  type: PropType;
  x: number;
  y: number;
  z: number;
  yaw: number;
}

const KEY = 'sunset_plaza_delta_v1';

export function loadWorldProps(): SavedProp[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed?.props) ? parsed.props : [];
  } catch {
    return [];
  }
}

export function saveWorldProp(prop: SavedProp) {
  try {
    const props = loadWorldProps();
    props.push(prop);
    localStorage.setItem(KEY, JSON.stringify({ v: 1, props: props.slice(-80) }));
  } catch {
    // Ignore storage quota errors
  }
}
