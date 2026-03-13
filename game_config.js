// ============================================
// SWORD GOD - GAME CONFIGURATION
// ============================================
// Edit these values to customize gameplay.
// This file is loaded by the main HTML file.
// ============================================

const CONFIG = {

    // --- PLAYER ---
    PLAYER_SPEED: 4,            // Horizontal movement speed
    PLAYER_JUMP_FORCE: 8,       // Jump velocity (higher = higher jump)
    PLAYER_GRAVITY: 0.4,        // Gravity pull per frame
    PLAYER_START_HEALTH: 100,   // Starting max health
    PLAYER_START_DAMAGE: 10,    // Starting attack damage
    PLAYER_START_SKILL_POINTS: 3,

    // --- STARTING ROOM ---
    ROOM_LEFT: 80,
    ROOM_RIGHT: 400,
    ROOM_FLOOR: 240,
    ROOM_CEILING: 60,
    TILE_SIZE: 20,

    // --- MINING / ESCAPE ---
    MINE_HITS_TO_ESCAPE: 30,    // Pickaxe hits to break through the wall

    // --- MAIN CAVE (after escaping the room) ---
    CAVE_LEFT: -1500,
    CAVE_RIGHT: 1500,
    CAVE_FLOOR: 240,
    CAVE_CEILING_BASE: 60,     // Base ceiling height (varies with terrain)

    // --- CAMERA ---
    CAMERA_ZOOM_ROOM: 1.5,     // Zoom level inside starting room
    CAMERA_ZOOM_CAVE: 1.2,     // Zoom level in the main cave
    CAMERA_SMOOTHING: 0.1,     // How fast camera follows player (0-1)

    // --- DAY/NIGHT CYCLE (for future outdoor area) ---
    DAY_CYCLE_MINUTES: 10,     // Full day/night cycle in real minutes

    // --- COMBAT ---
    ATTACK_FRAMES: 20,         // Duration of attack animation
    HEAVY_SLASH_FRAMES: 40,    // Duration of heavy slash animation
    DASH_FRAMES: 12,           // Duration of dash
    DASH_COOLDOWN_MS: 400,     // Dash cooldown in milliseconds
    RAGE_DURATION_FRAMES: 300, // Rage mode duration (5 sec at 60fps)

    // --- LEVELING ---
    MAX_LEVEL: 50,
    EXP_BASE: 50,              // Base EXP for level 1
    EXP_SCALING: 1.2,          // EXP multiplier per level

};
