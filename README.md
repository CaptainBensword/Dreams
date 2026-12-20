# MAGLEV — Automated Highway Driver

A third-person 3D maglev driving game with a lightweight engineering simulation layer. The experience is built in one HTML entry page with Three.js and vanilla JavaScript. No image assets or build process are required; Three.js is loaded from jsDelivr.

## Play

Open the GitHub Pages site or serve the repository root with a local static web server. Click **Enter the Highway**. Use:

- **W / S** or **Up / Down** — accelerate and brake
- **A / D** or **Left / Right** — steer between lanes
- **Shift** — high-power boost
- **Space** — emergency brake
- **Escape** — pause

Avoid traffic and ferromagnetic debris. Keep clear of the lane edges and watch the suspension telemetry.

## Simulation controls

- Spawn a merging pod from the visible access ramp.
- Drop ferromagnetic debris into a lane.
- Trigger a regional substation voltage sag.
- Disable local positioning markers to demonstrate lateral drift.
- Increase sensor latency/noise to stress the active EMS PID controller.

## Engineering notes

The vehicle uses an actively controlled EMS-style attractive lift model with a 15 mm target gap, feedback current control, and an intentionally simplified sensor-delay/noise path. The drive guideway is represented as a linear synchronous motor with synchronized traffic slots. Energy, gap, current, and slot-error values are illustrative. This is an interactive educational game, not a validated engineering model or a design tool.
