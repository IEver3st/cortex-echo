import type { Family } from './styles';

export type Tone = 'danger' | 'alert' | 'presence';
export type Size = 's' | 'm' | 'l';
export type Radar = [number, number, number, number];

export type Cue = { id: string; i: string; f: Family; c: string | null; b: number; l: number; p: number };
export type KindState = { id: string; tone: Tone; family: Family; on: boolean };

export type Snapshot = {
  enabled: boolean;
  size: Size;
  detail: Size;
  kinds: KindState[];
  accent: string;
  strings: Record<string, string>;
};

const tones: readonly string[] = ['danger', 'alert', 'presence'];
const families: readonly string[] = ['danger', 'alert', 'emergency', 'people', 'traffic'];
const sizes: readonly string[] = ['s', 'm', 'l'];
const toneFamily: Record<Tone, Family> = { danger: 'danger', alert: 'alert', presence: 'people' };

const list = (value: unknown): unknown[] =>
  Array.isArray(value) ? value : value && typeof value === 'object' ? Object.values(value) : [];

const tone = (value: unknown): Tone => (tones.includes(String(value)) ? (value as Tone) : 'presence');
const family = (value: unknown, fallback: Family): Family => (families.includes(String(value)) ? (value as Family) : fallback);
const size = (value: unknown): Size => (sizes.includes(String(value)) ? (value as Size) : 'm');

export function readCues(value: unknown): Cue[] {
  const cues: Cue[] = [];
  for (const entry of list(value)) {
    if (!entry || typeof entry !== 'object') continue;
    const raw = entry as Record<string, unknown>;
    const bearing = Number(raw.b);
    const level = Number(raw.l);
    if (!Number.isFinite(bearing) || !Number.isFinite(level)) continue;
    cues.push({
      id: String(raw.id ?? ''),
      i: String(raw.i ?? 'custom'),
      f: family(raw.f, 'alert'),
      c: typeof raw.c === 'string' && /^#[0-9a-f]{6}$/i.test(raw.c) ? raw.c : null,
      b: bearing,
      l: Math.max(0, Math.min(1, level)),
      p: Number(raw.p) || 0,
    });
  }
  return cues;
}

export function readRadar(value: unknown): Radar | null {
  const parts = list(value).map(Number);
  return parts.length === 4 && parts.every(Number.isFinite) ? [parts[0], parts[1], parts[2], parts[3]] : null;
}

export function readSnapshot(value: unknown): Snapshot | null {
  if (!value || typeof value !== 'object') return null;
  const raw = value as Record<string, unknown>;
  const kinds: KindState[] = [];
  for (const entry of list(raw.kinds)) {
    if (!entry || typeof entry !== 'object') continue;
    const kind = entry as Record<string, unknown>;
    const kindTone = tone(kind.tone);
    kinds.push({ id: String(kind.id ?? ''), tone: kindTone, family: family(kind.family, toneFamily[kindTone]), on: kind.on === true });
  }
  const strings: Record<string, string> = {};
  if (raw.strings && typeof raw.strings === 'object') {
    for (const [key, text] of Object.entries(raw.strings)) strings[key] = String(text ?? '');
  }
  return {
    enabled: raw.enabled === true,
    size: size(raw.size),
    detail: size(raw.detail),
    kinds,
    accent: typeof raw.accent === 'string' ? raw.accent : '',
    strings,
  };
}
