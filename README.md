# Isotope Solenoid

A 2D browser-based resource management puzzle game built with HTML5, CSS3, Vanilla JavaScript, and the HTML5 Canvas API.

## Gameplay Overview

Operate half-life solenoid rigs across cyclotron containment rings. Pulse magnetic plungers in rapid rhythmic sequences to actuate mechanical pin-locks while alternating between **High Friction** and **Zero Friction** states before half-life energy decays or moving particle trails block your route.

## Levels (5 Playable Levels)

1. **Level 1 — Controlled Tutorial Room (Easy)**: Master basic solenoid alignment (`S1 → S2 → S3`) with a gentle half-life (`t½ = 24s`) and slow particle trail.
2. **Level 2 — High-Pressure Finale (Easy–Medium)**: Combine 4-solenoid rhythmic sequences (`S1 → S2 → S3 → S4`), friction-state switching, and orbiting particle trails.
3. **Level 3 — Magnetic Overload (Medium)**: Synchronize 6 interconnected solenoids (`S1`–`S6`) with limited starting energy (`80%`) and faster half-life decay (`t½ = 13s`).
4. **Level 4 — Particle Storm (Hard)**: Navigate 4 orbiting particle trails and automatic dynamic friction shifts every `6.0s` while completing a 6-solenoid sequence.
5. **Level 5 — Final Containment (Expert)**: Complete a 4-stage reactor stabilization sequence under `4.5s` dynamic friction shifts, `75%` starting energy, and `t½ = 11s`.

## Controls

- **Move:** `W A S D` or `Arrow Keys`
- **Activate / Toggle Solenoid:** `E` / `Space` (when near) or **Mouse Click**
- **Switch Friction State (High ↔ Zero):** `F`
- **Pause / Resume:** `P` or `Esc`
- **Instant Restart:** `R`
- **Start / Select Level:** `Enter` or **Mouse Click** (or press `1`–`5` on the Main Menu)

## Running Locally

Serve the project directory with any static HTTP server (required for ES modules), for example:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.
