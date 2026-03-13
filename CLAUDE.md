# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Sword God is a self-contained HTML5 Canvas 2D action-RPG. The entire game (~8,100 lines of JavaScript) lives in a single HTML file (`sword_god_full (5).html`) with an external configuration file (`game_config.js`).

## Running the Game

Open `sword_god_full (5).html` directly in a browser. No build step, package manager, or server required. The game renders on a 480x320 canvas with a CRT scanline overlay.

## Architecture

### File Structure
- **`sword_god_full (5).html`** - All game code: rendering, physics, combat, UI, save/load, enemy AI, menus, cutscenes
- **`game_config.js`** - Externalized balance constants (speeds, dimensions, cooldowns, leveling). Loaded via `<script>` tag before game code. All CONFIG values have inline fallback defaults in the HTML so the game works without it.

### Game State Machine
The top-level mode is `gameMode`: `'menu'` or `'gameplay'`. Within gameplay, `gameState` drives scene flow:
- `'fadein'` → `'wakeup'` → `'playing'` → `'escaping'` → `'entering_door'` → `'entering_throne'` → `'kernel_wakeup'`

### Zone/Scene System
The game has four distinct zones, each with hardcoded boundaries and their own rendering logic. Progression is linear:
1. **Starting Room** - Tutorial cell, player mines wall to escape (30 pickaxe hits)
2. **Main Cave** (x: -8000 to 1500) - Open area with procedural terrain, 7 enemy types spawn by depth, kill 20 to unseal boss door
3. **Boss Room** - Vertical platforming challenge with 20+ platforms leading to arena at top
4. **Throne Room** (1400px wide) - Torch pickup, bat encounter, Kernel boss cutscene/fight

Zone transitions use global booleans: `playerEscaped`, `playerInBossRoom`, `playerInThroneRoom`.

### Core Systems

**Rendering**: Canvas 2D API, camera with smooth follow (`camera.smoothing = 0.1`) and per-zone zoom levels. Background layer (sky/day-night cycle), world layer (terrain, platforms, decorations), entity layer (camera-transformed), UI layer (screen-space HUD).

**Combat**: Attack types include basic slash, heavy slash, lunge, counter/parry, spin slash, bleed strike, life drain, quake. Ultimate ability system (bar fills to 200, triggers cyclone disc). Blocking with depletable meter. All timings use frame counts (assumes 60fps).

**Enemy AI**: 7 types (Bat, Slime, Spider, Skeleton, Wraith, Golem, Shadow) with depth-based spawning. States: patrol → chase (aggro range) → hurt stun. Max 60 active enemies, despawn at 1400px distance.

**Physics**: Simple gravity model (0.4 px/frame), Y-position floor collision, no AABB — platforms use Y-position matching.

**Leveling**: EXP formula `50 * 1.2^(level-1)`, max level 50, +8 HP and +2 damage per level. Skill tree with unlockable abilities.

**Inventory**: 12-slot grid (4x3), stackable consumables (potions, keys), non-stackable equipment (sword, pickaxe, torch).

**Save/Load**: localStorage keys `swordgod_slot0/1/2`. Saves player stats, equipment, progression flags, inventory, enemy kill count, skill tree state.

**Input**: Remappable controls dictionary, keydown/keyup event-driven. Menu system pauses gameplay.

### Game Loop
`render()` via requestAnimationFrame. Increments global `t` each frame. Error handling wraps the loop to display errors on canvas.

## Working With This Codebase

- The HTML file is very large. Use line offsets when reading specific sections.
- All game constants that affect balance/feel are in `game_config.js`. Prefer editing config values there over changing inline defaults in the HTML.
- State is managed through global variables — search for variable declarations near the top of the `<script>` block (lines 20-270) to find state definitions.
- The `player` object (around line 207) holds all player state including position, health, combat flags, cooldowns, and equipped moves.
- Enemy type definitions are around line 4932 with spawn logic following.
- Combat/attack logic is concentrated around lines 6723-6903.
- The main render/update loop starts around line 7454.
