import { handshake } from './bridge';
import { readCues, readRadar, readSnapshot } from './types';
import type { Cue, KindState, Radar, Size } from './types';

class EchoState {
  enabled = $state(false);
  size = $state<Size>('m');
  detail = $state<Size>('m');
  kinds = $state<KindState[]>([]);
  strings = $state<Record<string, string>>({});
  toast = $state(false);
  cues = $state.raw<Cue[]>([]);
  radar = $state.raw<Radar | null>(null);
}

export const app = new EchoState();

let toastTimer = 0;

export const text = (key: string) => app.strings[key] ?? key;

function paint(hex: string) {
  const match = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex);
  if (!match) return;
  const [red, green, blue] = match.slice(1).map((part) => parseInt(part, 16));
  const deep = [red, green, blue].map((channel) => Math.round(channel * 0.45));
  const root = document.documentElement.style;
  root.setProperty('--cx-accent', hex);
  root.setProperty('--cx-accent-rgb', `${red}, ${green}, ${blue}`);
  root.setProperty('--cx-accent-deep', `rgb(${deep.join(', ')})`);
}

function apply(value: unknown) {
  const snapshot = readSnapshot(value);
  if (!snapshot) return;
  app.enabled = snapshot.enabled;
  app.size = snapshot.size;
  app.detail = snapshot.detail;
  app.kinds = snapshot.kinds;
  app.strings = snapshot.strings;
  paint(snapshot.accent);
}

function receive(event: MessageEvent<unknown>) {
  const message = event.data;
  if (!message || typeof message !== 'object') return;
  const { action, data } = message as { action?: unknown; data?: unknown };
  if (action === 'cues') app.cues = readCues(data);
  else if (action === 'radar') app.radar = readRadar(data);
  else if (action === 'state') apply(data);
  else if (action === 'accent' && typeof data === 'string') paint(data);
  else if (action === 'toast') {
    app.toast = true;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => (app.toast = false), 1700);
  }
}

export function connect(): () => void {
  window.addEventListener('message', receive);
  const stop = handshake();
  return () => {
    window.removeEventListener('message', receive);
    window.clearTimeout(toastTimer);
    stop();
  };
}
