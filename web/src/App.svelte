<script lang="ts">
  import { onMount } from 'svelte';
  import Cues from './lib/Cues.svelte';
  import { app, connect, text } from './lib/state.svelte';

  const name = (icon: string) => text(`mark_${icon}`);

  onMount(connect);
</script>

{#if app.enabled}
  <Cues cues={app.cues} radar={app.radar} {name} />
{/if}

{#if app.toast}
  <div class="toast cx-label" class:off={!app.enabled}>
    <span class="cx-label-name">{text('title')}</span>
    <span class="cx-label-status">{text(app.enabled ? 'on' : 'off')}</span>
  </div>
{/if}

<style>
  .toast {
    position: fixed;
    left: 50%;
    top: 24%;
    transform: translateX(-50%);
    animation: rise 240ms var(--ease) both;
  }
  @keyframes rise {
    from { opacity: 0; transform: translate(-50%, calc(5 * var(--u))); }
  }
</style>
