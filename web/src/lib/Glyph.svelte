<script lang="ts">
  import type { Family } from './styles';

  let { icon, family, size = 24 }: { icon: string; family: Family | 'off' | 'ink' | 'tint'; size?: number } = $props();
</script>

<g class="glyph {family}" transform="scale({size / 24}) translate(-12 -12)">
  {#if icon === 'gunshot'}
    <path d="M8.6 22.5V10.2c0-4.3 1.4-7.2 3.4-9 2 1.8 3.4 4.7 3.4 9v12.3z" />
    <rect class="cut" x="7.4" y="16.4" width="9.2" height="2.2" />
  {:else if icon === 'explosion'}
    <path d="M12 .8l2.4 5.6 5.7-2.3-2.4 5.6 5.6 2.3-5.6 2.4 2.3 5.6-5.6-2.3L12 23.2l-2.4-5.5-5.6 2.3 2.3-5.6L.8 12l5.5-2.3L4 4.1l5.6 2.3z" />
  {:else if icon === 'crash'}
    <path d="M2.6 21.5l4.4-7.3-3.6-1.4 6.8-4.6L8.6 2.5l6.2 4.9 1.6-4.4 1.5 6.4 4.6-.6-3.3 4.4 3.6 3.3-5 .5.7 5.5-4.4-3.8z" />
  {:else if icon === 'siren'}
    <path d="M6.6 18v-5a5.4 5.4 0 0 1 10.8 0v5h2.4v4H4.2v-4z" />
    <rect x="10.8" y="1" width="2.4" height="4.2" rx="1.2" />
    <rect x="3.4" y="4.4" width="2.4" height="4.2" rx="1.2" transform="rotate(-45 4.6 6.5)" />
    <rect x="18.2" y="4.4" width="2.4" height="4.2" rx="1.2" transform="rotate(45 19.4 6.5)" />
  {:else if icon === 'horn'}
    <path d="M2.5 9h4.2L14 4.5v15L6.7 15H2.5z" />
    <path d="M16.6 8.2l1.7-1.7a7.8 7.8 0 0 1 0 11l-1.7-1.7a5.4 5.4 0 0 0 0-7.6z" />
  {:else if icon === 'alarm'}
    <path d="M12 2.2A6.6 6.6 0 0 0 5.4 8.8v4.7L3.2 17v1.6h17.6V17l-2.2-3.5V8.8A6.6 6.6 0 0 0 12 2.2z" />
    <path d="M9.3 20h5.4a2.8 2.8 0 0 1-5.4 0z" />
  {:else if icon === 'skid'}
    <path fill-rule="evenodd" d="M15 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm0 4.6a3.4 3.4 0 1 1 0 6.8 3.4 3.4 0 0 1 0-6.8z" />
    <rect x="0.8" y="6.6" width="4.6" height="2" rx="1" />
    <rect x="0" y="11" width="5" height="2" rx="1" />
    <rect x="0.8" y="15.4" width="4.6" height="2" rx="1" />
  {:else if icon === 'vehicle'}
    <path d="M5.2 9.6l1.6-4.3A2 2 0 0 1 8.7 4h6.6a2 2 0 0 1 1.9 1.3l1.6 4.3 1.7.9V17h-1.8v2.6h-3.2V17h-7v2.6H5.3V17H3.5v-6.5z" />
  {:else if icon === 'aircraft'}
    <path d="M12 1.6c.9 0 1.6 1 1.6 2.5v4.6l8 4.8v2.3l-8-2.4v4.3l2.5 2v1.8L12 20.4l-4.1 1.1v-1.8l2.5-2v-4.3l-8 2.4v-2.3l8-4.8V4.1c0-1.5.7-2.5 1.6-2.5z" />
  {:else if icon === 'footsteps'}
    <ellipse cx="7.5" cy="10" rx="3.2" ry="4.8" />
    <ellipse cx="7.5" cy="19.4" rx="2.5" ry="2" />
    <ellipse cx="16.5" cy="6.4" rx="3.2" ry="4.8" />
    <ellipse cx="16.5" cy="15.8" rx="2.5" ry="2" />
  {:else if icon === 'voice'}
    <path d="M3.5 3.5h17a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-8.2l-5.8 5v-5h-3a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1z" />
  {:else if icon === 'chatter'}
    <path d="M2.2 2.8h11.6a1 1 0 0 1 1 1v7.4a1 1 0 0 1-1 1H8.2l-3.6 3.2v-3.2H2.2a1 1 0 0 1-1-1V3.8a1 1 0 0 1 1-1z" />
    <path d="M17 8.2h4.8a1 1 0 0 1 1 1v7.2a1 1 0 0 1-1 1h-1.6v3l-3.6-3h-5.4a1 1 0 0 1-1-1v-2.6h4.8a2 2 0 0 0 2-2z" />
  {:else if icon === 'scream'}
    <path d="M3.5 2.8h17a1 1 0 0 1 1 1v11.4a1 1 0 0 1-1 1h-8.2l-5.8 5v-5h-3a1 1 0 0 1-1-1V3.8a1 1 0 0 1 1-1z" />
    <rect class="cut" x="10.8" y="4.8" width="2.4" height="6" rx="1.2" />
    <circle class="cut" cx="12" cy="13.4" r="1.35" />
  {:else if icon === 'fight'}
    <path d="M5.4 9.4a1.9 1.9 0 0 1 3.5-1 1.9 1.9 0 0 1 3.5 0 1.9 1.9 0 0 1 3.5.3 1.9 1.9 0 0 1 3.7.6v6.2a6.8 6.8 0 0 1-6.8 6.8h-1.6a6 6 0 0 1-6-6v-3.4a1.9 1.9 0 0 1 1.1-1.7z" />
    <rect class="cut" x="8.4" y="8.6" width="1" height="4.6" rx="0.5" />
    <rect class="cut" x="11.9" y="8.4" width="1" height="4.8" rx="0.5" />
    <rect class="cut" x="15.4" y="8.8" width="1" height="4.4" rx="0.5" />
  {:else if icon === 'fire'}
    <path d="M12 1.4c.8 3.6 6.4 6.3 6.4 12.4a6.4 6.4 0 0 1-12.8 0c0-3 1.5-5 3-6.4.1 2.2.9 3.6 2.3 4.3C10.6 8.6 10.8 4.8 12 1.4z" />
  {:else if icon === 'backfire'}
    <rect x="0.8" y="10.2" width="9.6" height="3.6" rx="1" />
    <path d="M17.9 5.5L18.3 9.5L22.1 8.4L19.5 11.4L23.1 13.3L19.1 13.7L20.2 17.5L17.2 14.9L15.3 18.5L14.9 14.5L11.1 15.6L13.7 12.6L10.1 10.7L14.1 10.3L13 6.5L16 9.1z" />
  {:else if icon === 'tyrepop'}
    <path fill-rule="evenodd" d="M12 6.4a7.8 7.8 0 1 0 0 15.6 7.8 7.8 0 0 0 0-15.6zm0 4.3a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7z" />
    <rect x="10.9" y="0.4" width="2.2" height="4.2" rx="1.1" />
    <rect x="4.6" y="2.2" width="2.2" height="4.2" rx="1.1" transform="rotate(-40 5.7 4.3)" />
    <rect x="17.2" y="2.2" width="2.2" height="4.2" rx="1.1" transform="rotate(40 18.3 4.3)" />
  {:else if icon === 'door'}
    <path d="M3.5 4.5h9.8l7.2 6.6V20a1 1 0 0 1-1 1H4.5a1 1 0 0 1-1-1z" />
    <path class="cut" d="M5.8 6.6h6.6l5.2 4.8H5.8z" />
    <rect class="cut" x="13.4" y="13.8" width="4" height="1.6" rx="0.8" />
  {:else if icon === 'music'}
    <path d="M8.6 5.2l11.6-2.8v13.4h-2.3V7.3l-7 1.7v9.8H8.6z" />
    <circle cx="6.4" cy="18.6" r="3.3" />
    <circle cx="17.4" cy="15.9" r="3.1" />
  {:else if icon === 'glass'}
    <path d="M2.5 2.5h8.2L8.4 9.6l-5.9 1.8zM13.2 2.5h8.3v7.3l-6.6-1.6zM2.5 13.7l6.6-2 2.3 9.8H2.5zM21.5 12.3v9.2h-7.6l-1.6-8.6 3.4-2.4z" />
  {:else if icon === 'props'}
    <path d="M12 2.4l8.4 4.5L12 11.4 3.6 6.9z" />
    <path d="M2.9 8.3l8.3 4.5v9.4l-8.3-4.5z" />
    <path d="M21.1 8.3v9.4l-8.3 4.5v-9.4z" />
  {:else}
    <circle cx="12" cy="12" r="3.4" />
    <path fill-rule="evenodd" d="M12 2.8a9.2 9.2 0 1 0 0 18.4 9.2 9.2 0 0 0 0-18.4zm0 3.2a6 6 0 1 1 0 12 6 6 0 0 1 0-12z" />
  {/if}
</g>

<style>
  .glyph { fill: var(--paper); }
  .cut { fill: var(--ink); opacity: 0.55; }
  .danger { fill: var(--mark-danger); }
  .alert { fill: var(--mark-alert); }
  .emergency { fill: var(--mark-emergency); }
  .people { fill: var(--mark-people); }
  .traffic { fill: var(--mark-traffic); }
  .tint { fill: var(--tint); }
  .off { fill: var(--dim); }
  .ink { fill: var(--ink); }
</style>
