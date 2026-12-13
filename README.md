# TerraSync concept preview

A wildlife camera spots an elephant near a village. The next camera goes offline. Where should the forest team check first?

**This concept demo uses scripted events and fictional data.** Team The Elite will build the app from scratch during the on-site finals.

[![Open live demo on Vercel](docs/live.svg)](https://terrasync-concept.vercel.app/)
[![Watch the project demo on YouTube](docs/watch.svg)](https://youtu.be/_vEPYGkd4hw)

## Run locally

Run npm ci and npm run offline to generate TerraSync.html for offline use. For development use Node 20.19+ or 22.12+, run npm ci, then npm run dev. Run npm run build for the static dist folder and npm run offline to regenerate the standalone HTML.

## Presenter walkthrough

1. Launch The Silent Camera and point to the 18:00 C-02 sighting.
2. Simulate the C-07 outage. The striped area has missing evidence. C-09 also went offline at 18:06.
3. Reveal the risk assessment. Zone A has higher presence, but Zone B has a busy road and an observation gap.
4. Compare options for one available team. Record a mock choice and open the reasoning.
5. Compare healthy, degraded and offline observations in the separate 60% example, then open the evaluation plan. Reset or use Scenario Lab to rerun the corridor with different evidence.

All camera events, exposure levels, timings, zone estimates and options are illustrative fixtures in the browser. The map uses a generated fictional aerial image and local overlays. The elephant photo comes from the supplied presentation. No live data, location requests, alerts, backend, trained models, inference engine, optimiser or validated results. Decisions exist only in memory. Never use this preview for safety decisions.

