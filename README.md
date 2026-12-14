# Half-Life Solenoid

A 2D browser-based resource management puzzle game built with HTML5, CSS3, Vanilla JavaScript, and the HTML5 Canvas API.

## Gameplay Overview

Operate half-life solenoid rigs across cyclotron containment rings. Pulse magnetic plungers in rapid rhythmic sequences to actuate mechanical pin-locks while alternating between **High Friction** and **Zero Friction** states before half-life energy decays or moving particle trails block your route.

## Levels

1. **Level 1 — Controlled Tutorial Room**: Master basic solenoid alignment (`S1 → S2 → S3`) with a gentle half-life (`t½ = 24s`) and slow particle trail.
2. **Level 2 — High-Pressure Finale**: Combine 4-solenoid rhythmic sequences (`S1 → S2 → S3 → S4`), faster half-life decay (`t½ = 16s`), friction-state switching, and faster orbiting particle trails.

## Controls

- **Move:** `W A S D` or `Arrow Keys`
- **Activate / Toggle Solenoid:** `E` / `Space` (when near) or **Mouse Click**
- **Switch Friction State (High ↔ Zero):** `F`
- **Pause / Resume:** `P` or `Esc`
- **Instant Restart:** `R`
- **Start / Advance Level:** `Enter` or **Mouse Click** (press `2` on Main Menu for Level 2)

## Running Locally

Serve the project directory with any static HTTP server (required for ES modules), for example:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.
