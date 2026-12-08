import { mount } from 'svelte';
import App from './App.svelte';
import './cortex.css';
import './app.css';

if (import.meta.env.DEV && !window.GetParentResourceName) await import('./dev/mock');
const target = document.getElementById('app');
if (!target) throw new Error('Cortex Echo mount point is missing.');
mount(App, { target });
