# MAGLEV — Automated Highway Systems

A self-contained, browser-based 2D engineering demonstrator for a magnetic-levitation automated highway. The simulation uses HTML5 Canvas, CSS, and vanilla JavaScript in `index.html`; it has no external libraries or asset dependencies.

## Run

Open `index.html` in a modern browser, or enable GitHub Pages for the repository root.

## Simulation systems

- Three-lane linear synchronous motor guideway with moving field patterns and synchronized traffic slots
- Zipper merge controller that creates room by adjusting adjacent slot speeds
- EMS levitation cross-section with a 15 mm target gap, nonlinear attraction approximation, and high-rate PID feedback
- Sensor latency/noise, coil power limits, and vehicle mass/load effects
- Embedded local positioning markers and a marker-outage drift scenario
- Ferromagnetic debris, regional power sag, capacitor-bank support, and emergency skid-pad visuals
- Live gap/current/energy/slot telemetry, event log, pause, and reset controls

## Model notes

This is an educational approximation, not a validated engineering model. The levitation display uses an actively controlled EMS-style attractive force model to illustrate why passive static magnetic suspension is unstable under Earnshaw's theorem. The traffic, motor-wave, fault, and energy models are intentionally simplified for interactive visualization. It should not be used for vehicle design, safety analysis, or infrastructure sizing.
