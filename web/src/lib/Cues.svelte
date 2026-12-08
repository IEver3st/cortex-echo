<script lang="ts">
  import { onDestroy, untrack } from 'svelte';
  import Glyph from './Glyph.svelte';
  import type { Family } from './styles';
  import type { Cue, Radar } from './types';

  let { cues, radar, name }: { cues: Cue[]; radar: Radar | null; name: (icon: string) => string } = $props();

  type Item = { id: string; icon: string; family: Family; color: string | null; angle: number; target: number; level: number; pulses: number; born: number; gone: number };

  const NAME_MS = 2200;
  const FADE_MS = 320;

  let items = $state<Item[]>([]);
  let width = $state(window.innerWidth);
  let height = $state(window.innerHeight);
  let clock = $state(performance.now());
  let frame = 0;
  let last = 0;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');

  const wrap = (degrees: number) => ((((degrees + 180) % 360) + 360) % 360) - 180;

  $effect(() => {
    const latest = cues;
    untrack(() => sync(latest));
  });

  function sync(latest: Cue[]) {
    const now = performance.now();
    const seen = new Set<string>();
    for (const cue of latest) {
      seen.add(cue.id);
      const item = items.find((entry) => entry.id === cue.id);
      if (item) {
        item.target = cue.b;
        item.level = cue.l;
        item.pulses = cue.p;
        item.icon = cue.i;
        item.family = cue.f;
        item.color = cue.c;
        if (item.gone) {
          item.gone = 0;
          item.born = now;
        }
      } else {
        items.push({ id: cue.id, icon: cue.i, family: cue.f, color: cue.c, angle: cue.b, target: cue.b, level: cue.l, pulses: cue.p, born: now, gone: 0 });
      }
    }
    for (const item of items) if (!seen.has(item.id) && !item.gone) item.gone = now;
    if (!frame && items.length) frame = requestAnimationFrame(tick);
  }

  function tick(now: number) {
    const step = Math.min(64, last ? now - last : 16);
    last = now;
    clock = performance.now();
    const ease = still.matches ? 1 : 1 - Math.exp(-step / 70);
    for (const item of items) item.angle = wrap(item.angle + wrap(item.target - item.angle) * ease);
    const kept = items.filter((item) => !item.gone || clock - item.gone < FADE_MS);
    if (kept.length !== items.length) items = kept;
    if (items.length) frame = requestAnimationFrame(tick);
    else {
      frame = 0;
      last = 0;
    }
  }

  onDestroy(() => cancelAnimationFrame(frame));

  const unit = $derived(Math.max(0.72, Math.min(width, height) * 0.000925925926));

  function place(angle: number) {
    const radians = (angle * Math.PI) / 180;
    const inset = 92 * unit;
    let x = width / 2 + (width / 2 - inset) * Math.sin(radians);
    let y = height / 2 - (height / 2 - inset * 0.9) * Math.cos(radians);
    if (radar) {
      const [left, top, right] = radar;
      if (x > left * width - 30 * unit && x < right * width + 30 * unit && y > top * height - 34 * unit) y = top * height - 34 * unit;
    }
    return { x, y };
  }

  const GAP = 96;

  function gap(a: number, b: number) {
    const one = place(a);
    const two = place(b);
    return Math.hypot(one.x - two.x, one.y - two.y);
  }

  function step(angle: number) {
    return (GAP * unit) / Math.max(1, gap(angle - 0.5, angle + 0.5));
  }

  type Group = { ids: string[]; wanted: number[]; start: number; end: number };

  function lay(group: Group) {
    const offsets = [0];
    for (let index = 1; index < group.wanted.length; index++) {
      const previous = offsets[index - 1];
      offsets.push(previous + step(group.wanted[0] + previous));
    }
    const centre = group.wanted.reduce((sum, value) => sum + value, 0) / group.wanted.length;
    const middle = offsets.reduce((sum, value) => sum + value, 0) / offsets.length;
    group.start = centre - middle;
    group.end = group.start + offsets[offsets.length - 1];
    return offsets;
  }

  function spread(list: Item[]) {
    const angles = new Map(list.map((item) => [item.id, item.angle]));
    if (list.length < 2) return angles;
    const sorted = [...list].sort((a, b) => a.angle - b.angle);
    let widest = 0;
    let first = 0;
    for (let index = 0; index < sorted.length; index++) {
      const next = sorted[(index + 1) % sorted.length].angle + (index + 1 === sorted.length ? 360 : 0);
      if (next - sorted[index].angle > widest) {
        widest = next - sorted[index].angle;
        first = (index + 1) % sorted.length;
      }
    }
    const groups: Group[] = [];
    for (let index = 0; index < sorted.length; index++) {
      const item = sorted[(first + index) % sorted.length];
      const angle = first + index >= sorted.length ? item.angle + 360 : item.angle;
      let group: Group = { ids: [item.id], wanted: [angle], start: angle, end: angle };
      while (groups.length) {
        const previous = groups[groups.length - 1];
        if (group.start >= previous.end + step(previous.end)) break;
        groups.pop();
        group = { ids: [...previous.ids, ...group.ids], wanted: [...previous.wanted, ...group.wanted], start: 0, end: 0 };
        lay(group);
      }
      groups.push(group);
    }
    for (const group of groups) {
      const offsets = lay(group);
      group.ids.forEach((id, index) => angles.set(id, wrap(group.start + offsets[index])));
    }
    return angles;
  }

  const shown = $derived(spread(items));
</script>

<svelte:window bind:innerWidth={width} bind:innerHeight={height} />

<div class="cues" aria-hidden="true">
  {#each items as item (item.id)}
    {@const spot = place(shown.get(item.id) ?? item.angle)}
    {@const fading = item.gone ? Math.max(0, 1 - (clock - item.gone) / FADE_MS) : 1}
    {@const below = Math.abs(item.angle) > 110}
    <div
      class="cue {item.family}"
      style="transform: translate({spot.x}px, {spot.y}px); opacity: {(0.6 + 0.4 * item.level) * fading};{item.color ? ` --tint: ${item.color};` : ''}"
    >
      <svg class="pip" viewBox="-24 -24 48 48">
        {#key item.pulses}
          <circle class="ping" r="15" />
        {/key}
        <circle class="disc" r="15" />
        <g transform="rotate({item.angle})">
          <path class="chevron" d="M-5.5 -17.5L0 -23.5L5.5 -17.5Z" />
        </g>
        <Glyph icon={item.icon} family="tint" size={17} />
      </svg>
      {#if clock - item.born < NAME_MS}
        <span class="name" class:above={below}>{name(item.icon)}</span>
      {/if}
    </div>
  {/each}
</div>

<style>
  .cues {
    position: fixed;
    inset: 0;
    pointer-events: none;
  }
  .cue {
    position: absolute;
    left: 0;
    top: 0;
    width: 0;
    height: 0;
  }
  .pip {
    position: absolute;
    left: calc(-28 * var(--u));
    top: calc(-28 * var(--u));
    width: calc(56 * var(--u));
    height: calc(56 * var(--u));
    overflow: visible;
    filter: drop-shadow(0 var(--u) 0 var(--ink)) drop-shadow(0 0 calc(4 * var(--u)) rgba(15, 16, 18, 0.85));
  }
  .chevron { fill: var(--tint); }
  .disc {
    fill: rgba(15, 16, 18, 0.72);
    stroke: var(--tint);
    stroke-width: 1.6;
  }
  .ping {
    fill: none;
    stroke: var(--tint);
    stroke-width: 2;
    animation: ping 620ms var(--ease) both;
  }
  @keyframes ping {
    from { r: 15px; opacity: 0.95; }
    to { r: 27px; opacity: 0; }
  }
  .danger { --tint: var(--mark-danger); }
  .alert { --tint: var(--mark-alert); }
  .emergency { --tint: var(--mark-emergency); }
  .people { --tint: var(--mark-people); }
  .traffic { --tint: var(--mark-traffic); }

  .name {
    position: absolute;
    left: 0;
    top: calc(30 * var(--u));
    transform: translateX(-50%);
    padding-right: 0.15em;
    font: italic 800 calc(14 * var(--u)) / 1 var(--display);
    letter-spacing: 0.08em;
    text-transform: uppercase;
    white-space: nowrap;
    color: var(--paper);
    text-shadow: var(--halo);
    animation: name 2200ms linear both;
  }
  .name.above { top: auto; bottom: calc(30 * var(--u)); }
  @keyframes name {
    0% { opacity: 0; }
    8% { opacity: 1; }
    75% { opacity: 1; }
    100% { opacity: 0; }
  }
  @media (prefers-reduced-motion: reduce) {
    .ping { animation: none; opacity: 0; }
  }
</style>
