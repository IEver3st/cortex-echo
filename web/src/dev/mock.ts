import en from '../../../locales/en.json';
import alley from './backdrops/alley.jpg';
import cover from './backdrops/cover.jpg';
import strawberry from './backdrops/strawberry.jpg';
import street from './backdrops/street.jpg';
import type { Family } from '../lib/styles';
import type { KindState, Size, Tone } from '../lib/types';

const query = new URLSearchParams(location.search);
const scene = query.get('scene') ?? 'busy';
const backdrops: Record<string, string> = { cover, alley, street, strawberry };
const accents: Record<string, string> = { mint: '#8fcbbf', blue: '#9bbcd3', lavender: '#bea9de', amber: '#d8ba82', paper: '#ebe9e6' };

const kinds: [string, Tone, Family][] = [
  ['gunshot', 'danger', 'danger'], ['explosion', 'danger', 'danger'], ['crash', 'alert', 'alert'], ['siren', 'alert', 'emergency'],
  ['horn', 'alert', 'alert'], ['alarm', 'alert', 'alert'], ['vehicle', 'presence', 'traffic'], ['aircraft', 'presence', 'traffic'],
  ['footsteps', 'presence', 'people'], ['ownsteps', 'presence', 'people'], ['voice', 'presence', 'people'], ['custom', 'alert', 'alert'],
  ['fire', 'danger', 'danger'], ['fight', 'danger', 'danger'], ['scream', 'danger', 'danger'], ['backfire', 'alert', 'alert'],
  ['tyrepop', 'alert', 'alert'], ['door', 'presence', 'traffic'], ['music', 'presence', 'traffic'], ['glass', 'alert', 'alert'],
  ['props', 'alert', 'alert'], ['chatter', 'presence', 'people'],
];

const state = {
  enabled: true,
  size: (query.get('size') ?? 'm') as Size,
  detail: (query.get('detail') ?? 'm') as Size,
  kinds: kinds.map<KindState>(([id, tone, family]) => ({ id, tone, family, on: true })),
  accent: accents[query.get('accent') ?? 'mint'] ?? accents.mint,
  strings: en as Record<string, string>,
};

type Source = { id: string; i: string; f: Family; c?: string; b: number; l: number; p: number; repeat?: number };

const scenes: Record<string, Source[]> = {
  busy: [
    { id: 'gunshot:1', i: 'gunshot', f: 'danger', b: 168, l: 0.85, p: 3, repeat: 700 },
    { id: 'siren:1', i: 'siren', f: 'emergency', b: -96, l: 0.45, p: 0 },
    { id: 'footsteps:1', i: 'footsteps', f: 'people', c: '#b58cff', b: -150, l: 0.7, p: 0 },
    { id: 'explosion:1', i: 'explosion', f: 'danger', b: 104, l: 0.5, p: 1, repeat: 3200 },
    { id: 'aircraft:1', i: 'aircraft', f: 'traffic', b: 12, l: 0.3, p: 0 },
  ],
  few: [
    { id: 'gunshot:2', i: 'gunshot', f: 'danger', b: -128, l: 0.8, p: 2, repeat: 900 },
    { id: 'alarm:2', i: 'alarm', f: 'alert', b: 70, l: 0.5, p: 0 },
  ],
  street: [
    { id: 'backfire:4', i: 'backfire', f: 'alert', b: -150, l: 0.8, p: 2, repeat: 600 },
    { id: 'scream:4', i: 'scream', f: 'danger', b: 120, l: 0.7, p: 1, repeat: 1100 },
    { id: 'glass:4', i: 'glass', f: 'alert', b: 60, l: 0.6, p: 1, repeat: 2400 },
    { id: 'props:4', i: 'props', f: 'alert', b: -70, l: 0.5, p: 1, repeat: 1800 },
    { id: 'music:4', i: 'music', f: 'traffic', b: 170, l: 0.4, p: 0 },
    { id: 'fire:4', i: 'fire', f: 'danger', b: -110, l: 0.55, p: 0 },
  ],
  icons: [
    { id: 'i1', i: 'fire', f: 'danger', b: -160, l: 0.8, p: 0 },
    { id: 'i2', i: 'fight', f: 'danger', b: -125, l: 0.8, p: 0 },
    { id: 'i3', i: 'scream', f: 'danger', b: -90, l: 0.8, p: 0 },
    { id: 'i4', i: 'backfire', f: 'alert', b: -55, l: 0.8, p: 0 },
    { id: 'i5', i: 'tyrepop', f: 'alert', b: 55, l: 0.8, p: 0 },
    { id: 'i6', i: 'door', f: 'traffic', b: 90, l: 0.8, p: 0 },
    { id: 'i7', i: 'music', f: 'traffic', b: 125, l: 0.8, p: 0 },
    { id: 'i8', i: 'glass', f: 'alert', b: 160, l: 0.8, p: 0 },
    { id: 'i9', i: 'props', f: 'alert', b: 180, l: 0.8, p: 0 },
    { id: 'i10', i: 'chatter', f: 'people', b: -180, l: 0.8, p: 0 },
  ],
  overlap: [
    { id: 'crash:1', i: 'crash', f: 'alert', b: 177, l: 0.9, p: 0 },
    { id: 'props:1', i: 'props', f: 'alert', b: -178, l: 0.8, p: 0 },
    { id: 'gunshot:1', i: 'gunshot', f: 'danger', b: 88, l: 0.9, p: 0 },
    { id: 'scream:1', i: 'scream', f: 'danger', b: 91, l: 0.7, p: 0 },
    { id: 'voice:1', i: 'voice', f: 'people', b: 93, l: 0.6, p: 0 },
  ],
  spin: [
    { id: 'gunshot:3', i: 'gunshot', f: 'danger', b: 140, l: 0.85, p: 1, repeat: 800 },
    { id: 'voice:3', i: 'voice', f: 'people', b: -60, l: 0.6, p: 0 },
  ],
};

const send = (action: string, data?: unknown) => window.postMessage({ action, data }, '*');

document.body.style.background = `#0f1012 url(${backdrops[query.get('bg') ?? 'strawberry'] ?? strawberry}) center / cover`;

function play(sources: Source[]) {
  send('radar', [0.017, 0.745, 0.181, 0.97]);
  send('cues', sources);
  if (query.get('still') === '1') return;
  const started = performance.now();
  const fired = new Map<string, number>();
  window.setInterval(() => {
    const now = performance.now() - started;
    for (const source of sources) {
      if (!source.repeat) continue;
      const due = Math.floor(now / source.repeat);
      if (due > (fired.get(source.id) ?? 0)) {
        fired.set(source.id, due);
        source.p += 1;
      }
    }
    const turn = scene === 'spin' ? (now / 1000) * 30 : 0;
    send('cues', sources.map((source) => ({ ...source, b: ((source.b - turn + 540) % 360) - 180 })));
  }, 50);
}

window.addEventListener('echo:post', (event) => {
  const { name } = (event as CustomEvent<{ name: string }>).detail;
  if (name === 'ready') {
    send('state', state);
    if (scene === 'toast') send('toast', 'toggled_on');
    else play(scenes[scene] ?? scenes.busy);
  }
});
