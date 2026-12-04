'use strict';

// ==========================================================================
// CONFIG build version1 of the game
// ==========================================================================

const CONFIG = {
  // Logical portrait canvas resolution
  LOGICAL_WIDTH: 360,
  LOGICAL_HEIGHT: 640,
  MAX_DPR: 3,

  // Block & tower dimensions (logical px)
  BLOCK_HEIGHT: 24,
  BASE_WIDTH: 240,
  BASE_BOTTOM_MARGIN: 16,
  BLOCK_BEVEL_HEIGHT: 3,
  BLOCK_INNER_HIGHLIGHT_HEIGHT: 1.5,
  BLOCK_RADIUS: 5,
  BLOCK_SHADOW_OFFSET_Y: 4,
  BLOCK_SHADOW_COLOR: 'rgba(0, 0, 0, 0.28)',
  BLOCK_INNER_HIGHLIGHT_COLOR: 'rgba(255, 255, 255, 0.42)',
  BLOCK_RIM_COLOR: 'rgba(255, 255, 255, 0.14)',

  // Active block outer glow & horizontal motion trail
  ACTIVE_OUTLINE_COLOR: 'rgba(255, 255, 255, 0.45)',
  ACTIVE_GLOW_INNER_PAD: 4,
  ACTIVE_GLOW_OUTER_PAD: 9,
  ACTIVE_GLOW_INNER_ALPHA: 0.18,
  ACTIVE_GLOW_OUTER_ALPHA: 0.08,
  ACTIVE_TRAIL_COUNT: 5,
  ACTIVE_TRAIL_MAX_ALPHA: 0.16,

  // Combo aura (streak >= 3)
  COMBO_AURA_THRESHOLD: 3,
  COMBO_AURA_MAX_STEPS: 8,
  COMBO_AURA_PULSE_SPEED: 6.0,
  COMBO_AURA_INNER_COLOR: '#fffbeb',
  COMBO_AURA_OUTER_COLOR: '#fbbf24',
  COMBO_AURA_BASE_PAD: 5,
  COMBO_AURA_EXTRA_PAD: 10,

  // Landing squash & 3x surge auto-stack animation
  LAND_SQUASH_START: 0.9,
  LAND_SQUASH_DURATION: 0.1, // 100 ms
  SURGE_TRIGGER_COMBO: 3,
  SURGE_AUTO_BLOCKS: 3,
  SURGE_FIRST_DELAY: 0.08,
  SURGE_STEP_INTERVAL: 0.12,
  SURGE_POP_DURATION: 0.14,
  SURGE_DROP_OFFSET_Y: 16,
  SURGE_SHAKE_DURATION: 0.14,
  SURGE_SHAKE_INTENSITY: 2.8,

  // Core gameplay thresholds & scoring
  PERFECT_TOLERANCE: 5.5,
  NORMAL_SCORE: 1,
  PERFECT_SCORE: 2,
  COMBO_WIDEN_INTERVAL: 5,
  COMBO_WIDEN_AMOUNT: 6,
  reviveMinWidth: 72,
  REVIVE_PLACEMENT_ID: 'revive_run',
  REVIVE_MOCK_AD_MS: 500,
  REVIVE_UNAVAILABLE_MS: 1600,
  REVIVE_PARTICLE_COUNT: 22,
  REVIVE_EFFECT_COLOR: '#fbbf24',
  interstitialMinRuns: 3,
  interstitialCooldownMs: 90000,
  interstitialGraceRuns: 2,
  INTERSTITIAL_PLACEMENT_ID: 'run_retry',

  // Difficulty & speed curve (px/sec)
  WARMUP_BLOCKS: 8,
  WARMUP_START_SPEED: 108,
  START_SPEED: 136,
  SPEED_INCREMENT: 2.0,
  MAX_SPEED: 340,
  SPEED_VARIATION_INTERVAL: 10,
  SPEED_VARIATION_MIN: 0.05,
  SPEED_VARIATION_MAX: 0.10,

  // Camera tracking
  CAMERA_TARGET_Y_RATIO: 0.35,
  CAMERA_LERP_SPEED: 8.0,

  // Timing, debris & juice physics
  MAX_DT: 0.05,
  GAME_OVER_LOCKOUT_MS: 400,
  GAME_OVER_FADE_DELAY_MS: 80,
  GAME_OVER_FADE_DURATION_MS: 300,
  SHAKE_DURATION: 0.20, // 200 ms
  SHAKE_INTENSITY: 7,
  SLOWMO_DURATION: 0.34,
  SLOWMO_SCALE: 0.28,
  FALL_GRAVITY: 1180,
  FALL_DRIFT_SPEED: 58,
  FALL_INITIAL_VY: -45,
  FALL_ROTATE_SPEED: 2.8,
  FALL_FADE_RATE: 0.85,
  GAME_OVER_MISS_DRIFT: 115,
  GAME_OVER_MISS_VY: -95,
  GAME_OVER_MISS_SPIN: 7.5,
  EFFECT_DURATION: 0.42,
  EFFECT_EXPAND_X: 30,
  EFFECT_EXPAND_Y: 14,
  PARTICLE_BURST_COUNT: 14,
  PARTICLE_WIDEN_EXTRA: 6,
  PARTICLE_BEST_LINE_COUNT: 24,
  PARTICLE_MIN_SPEED: 75,
  PARTICLE_MAX_SPEED: 210,
  PARTICLE_GRAVITY: 380,
  PARTICLE_DRAG: 2.8,
  PARTICLE_MIN_SIZE: 2.5,
  PARTICLE_MAX_SIZE: 5.5,
  PARTICLE_DURATION: 0.55,
  FLOAT_TEXT_DURATION: 0.85,
  FLOAT_TEXT_RISE_SPEED: 46,
  NEW_BEST_BANNER_DURATION: 1.5,
  PULSE_SPEED: 3.4,
  PULSE_MIN_ALPHA: 0.42,
  PULSE_MAX_ALPHA: 1.0,

  // Pre-allocated pool capacities (zero main-loop allocations)
  TOWER_POOL_SIZE: 128,
  FALLING_POOL_SIZE: 32,
  EFFECT_POOL_SIZE: 16,
  PARTICLE_POOL_SIZE: 60,
  FLOAT_TEXT_POOL_SIZE: 12,
  PERFECT_TEXT_CACHE_LIMIT: 32,

  // Block rainbow palette generation
  PALETTE_SIZE: 60,
  PALETTE_START_HUE: 192,
  PALETTE_HUE_STEP: 6,
  PALETTE_SATURATION: 82,
  PALETTE_MAIN_LIGHT: 54,
  PALETTE_TOP_LIGHT: 72,
  PALETTE_BOTTOM_LIGHT: 38,

  // Atmospheric altitude gradient zones (new zone every 10 blocks)
  BG_PALETTE_INTERVAL: 10,
  BG_LERP_SPEED: 3.2,
  BG_ZONES: [
    // Zone 0: Warm sunset horizon at the base
    ['#1b1448', '#5b2266', '#c2485c', '#f28d52'],
    // Zone 1: Velvet crimson dusk
    ['#121542', '#362066', '#7c306c', '#d45c6a'],
    // Zone 2: Deep twilight indigo
    ['#090d2a', '#18205a', '#2c3782', '#4858a8'],
    // Zone 3: Cosmic teal aurora
    ['#060b21', '#0e2247', '#164b6e', '#1e7e7a'],
    // Zone 4: Starry emerald & violet aurora
    ['#07061c', '#1b124d', '#1e4a6b', '#338a7c'],
    // Zone 5: High-altitude astral nebula
    ['#050516', '#1a0f3d', '#411c66', '#6e2c7d']
  ],

  // Parallax Layer 1: Geometric hills & drifting clouds near base
  PARALLAX_HILL_SCROLL: 0.16,
  PARALLAX_HILL_FAR_COLOR: 'rgba(26, 17, 56, 0.42)',
  PARALLAX_HILL_NEAR_COLOR: 'rgba(18, 13, 44, 0.58)',
  PARALLAX_CLOUD_COUNT: 5,
  PARALLAX_CLOUD_SCROLL: 0.25,
  PARALLAX_CLOUD_MIN_SPEED: 6,
  PARALLAX_CLOUD_MAX_SPEED: 14,
  PARALLAX_CLOUD_COLOR: 'rgba(255, 224, 214, 0.16)',

  // Parallax Layer 2: Twinkling stars & floating dust motes (25% camera speed)
  PARALLAX_STAR_COUNT: 38,
  PARALLAX_STAR_SCROLL: 0.25,
  PARALLAX_STAR_MIN_SIZE: 1.1,
  PARALLAX_STAR_MAX_SIZE: 2.8,
  PARALLAX_STAR_MIN_SPEED: 1.6,
  PARALLAX_STAR_MAX_SPEED: 4.2,
  PARALLAX_MOTE_DRIFT_SPEED: 7.5,
  PARALLAX_STAR_COLOR: '#f8fafc',
  PARALLAX_MOTE_COLOR: '#fde68a',

  // Rising grainy ambient particles ("altitude embers / dust motes")
  AMBIENT_POOL_SIZE: 55,
  AMBIENT_BASE_COUNT: 20,
  AMBIENT_MAX_SCORE: 50,
  AMBIENT_MIN_SIZE: 1.0,
  AMBIENT_MAX_SIZE: 2.5,
  AMBIENT_MIN_ALPHA: 0.12,
  AMBIENT_MAX_ALPHA: 0.45,
  AMBIENT_MIN_SPEED_LOW: 15,
  AMBIENT_MAX_SPEED_LOW: 30,
  AMBIENT_MIN_SPEED_HIGH: 36,
  AMBIENT_MAX_SPEED_HIGH: 65,
  AMBIENT_MIN_SWAY_AMP: 2.0,
  AMBIENT_MAX_SWAY_AMP: 7.5,
  AMBIENT_MIN_SWAY_FREQ: 0.8,
  AMBIENT_MAX_SWAY_FREQ: 2.0,
  AMBIENT_PARALLAX_FACTOR: 0.22,
  AMBIENT_ZONE_COLORS: [
    ['#fde68a', '#fdba74', '#fecdd3'], // Warm golden/amber embers
    ['#fda4af', '#f9a8d4', '#fde68a'], // Crimson dusk embers
    ['#a5b4fc', '#c4b5fd', '#93c5fd'], // Twilight lavender dust
    ['#67e8f9', '#5eead4', '#bae6fd'], // Cosmic cyan dust
    ['#99f6e4', '#d8b4fe', '#67e8f9'], // Aurora cyan/violet dust
    ['#e9d5ff', '#a5f3fc', '#f5d0fe']  // Astral violet/cyan dust
  ],

  // Subtle base alignment guides & altitude grid
  BG_GRID_SPACING: 120,
  BG_GRID_COLOR: 'rgba(255, 255, 255, 0.045)',
  GUIDE_LINE_COLOR: 'rgba(255, 255, 255, 0.075)',
  GUIDE_LINE_WIDTH: 1,

  // Plinth, BEST laser target line, HUD & frosted UI styling
  PLINTH_COLOR: '#191b3a',
  PLINTH_HIGHLIGHT_COLOR: 'rgba(255, 255, 255, 0.24)',
  EFFECT_PERFECT_COLOR: '#ffffff',
  PARTICLE_SPARK_COLOR: '#ffffff',
  PARTICLE_WIDEN_COLOR: '#5ce1e6',
  PARTICLE_BEST_GOLD_COLOR: '#fbbf24',

  BEST_LINE_COLOR: '#fbbf24',
  BEST_LINE_GLOW_COLOR: 'rgba(251, 191, 36, 0.30)',
  BEST_LINE_PASSED_COLOR: '#5ce1e6',
  BEST_LINE_PASSED_GLOW_COLOR: 'rgba(92, 225, 230, 0.28)',
  BEST_LINE_WIDTH: 1.6,
  BEST_LINE_GLOW_WIDTH: 5.5,
  BEST_LINE_DASH: [7, 5],
  EMPTY_DASH: [],
  BEST_PILL_HEIGHT: 20,
  BEST_PILL_RADIUS: 10,
  BEST_PILL_PAD_X: 10,
  BEST_PILL_RIGHT_MARGIN: 8,
  BEST_PILL_BG_COLOR: 'rgba(15, 23, 46, 0.84)',
  BEST_PILL_TEXT_PAD: 46,

  OVERLAY_COLOR: 'rgba(8, 12, 28, 0.44)',
  CARD_SHADOW_COLOR: 'rgba(0, 0, 0, 0.34)',
  CARD_BG_COLOR: 'rgba(15, 23, 46, 0.62)',
  CARD_SHEEN_COLOR: 'rgba(255, 255, 255, 0.09)',
  CARD_BORDER_COLOR: 'rgba(255, 255, 255, 0.20)',
  CARD_RADIUS: 20,
  CARD_SHADOW_OFFSET_Y: 10,

  // Shared menu & screen button styling (360px logical width -> 70% = 252px)
  BTN_WIDTH: 252,
  BTN_X: 54,
  BTN_RADIUS: 18,
  BTN_PRESS_SCALE: 0.95,
  BTN_SHADOW_OFFSET_Y: 3.5,
  BTN_SHADOW_COLOR: 'rgba(0, 0, 0, 0.32)',
  BTN_PRIMARY_FILL_COLOR: '#22d3ee',
  BTN_PRIMARY_HIGHLIGHT_COLOR: 'rgba(255, 255, 255, 0.30)',
  BTN_PRIMARY_GLOW_COLOR: 'rgba(92, 225, 230, 0.32)',
  BTN_PRIMARY_TEXT_COLOR: '#061224',
  BTN_SECONDARY_FILL_COLOR: 'rgba(15, 23, 46, 0.72)',
  BTN_SECONDARY_BORDER_COLOR: 'rgba(255, 255, 255, 0.22)',
  BTN_SECONDARY_TEXT_COLOR: '#f8fafc',
  REVIVE_BTN_FILL_COLOR: '#f59e0b',
  REVIVE_BTN_HIGHLIGHT_COLOR: 'rgba(255, 255, 255, 0.34)',
  REVIVE_BTN_GLOW_COLOR: 'rgba(251, 191, 36, 0.36)',
  REVIVE_BTN_BORDER_COLOR: 'rgba(253, 230, 138, 0.75)',
  REVIVE_BTN_TEXT_COLOR: '#1a0e02',

  // Main Menu layout & animation
  MENU_TITLE_TOP_Y: 102,
  MENU_TITLE_BOTTOM_Y: 146,
  MENU_TITLE_BOB_SPEED: 2.1,
  MENU_TITLE_BOB_AMPLITUDE: 6,
  MENU_BEST_PILL_Y: 196,
  MENU_BEST_PILL_W: 136,
  MENU_BEST_PILL_H: 28,
  MENU_BEST_PILL_RADIUS: 14,
  MENU_BEST_PILL_BG_COLOR: 'rgba(15, 23, 46, 0.68)',
  MENU_BEST_PILL_BORDER_COLOR: 'rgba(251, 191, 36, 0.45)',
  MENU_PLAY_BTN_Y: 254,
  MENU_PLAY_BTN_H: 66,
  MENU_LB_BTN_Y: 336,
  MENU_LB_BTN_H: 58,
  MENU_SOUND_BTN_Y: 410,
  MENU_SOUND_BTN_H: 58,

  // Leaderboard screen layout & styling
  LEADERBOARD_MAX_ENTRIES: 10,
  MONTH_NAMES: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  LB_TITLE_Y: 74,
  LB_CARD_X: 24,
  LB_CARD_Y: 106,
  LB_CARD_W: 312,
  LB_CARD_H: 418,
  LB_ROW_X: 38,
  LB_ROW_W: 284,
  LB_ROW_START_Y: 120,
  LB_ROW_HEIGHT: 34,
  LB_ROW_GAP: 5,
  LB_ROW_RADIUS: 10,
  LB_ROW_BG_COLOR: 'rgba(255, 255, 255, 0.06)',
  LB_ROW_FIRST_BG_COLOR: 'rgba(251, 191, 36, 0.18)',
  LB_ROW_FIRST_BORDER_COLOR: 'rgba(251, 191, 36, 0.58)',
  LB_EMPTY_Y: 312,
  LB_BACK_BTN_Y: 544,
  LB_BACK_BTN_H: 58,

  MUTE_BTN_CENTER_X: 332,
  MUTE_BTN_CENTER_Y: 28,
  MUTE_BTN_RADIUS: 16,
  MUTE_BTN_HIT_X: 308,
  MUTE_BTN_HIT_Y: 4,
  MUTE_BTN_HIT_SIZE: 48,
  MUTE_BTN_BG_COLOR: 'rgba(15, 23, 46, 0.56)',
  MUTE_BTN_BORDER_COLOR: 'rgba(255, 255, 255, 0.22)',
  MUTE_BTN_ICON_COLOR: '#f8fafc',
  MUTE_BTN_MUTED_COLOR: '#f87171',

  HOME_BTN_CENTER_X: 28,
  HOME_BTN_CENTER_Y: 28,
  HOME_BTN_RADIUS: 16,
  HOME_BTN_HIT_X: 4,
  HOME_BTN_HIT_Y: 4,
  HOME_BTN_HIT_SIZE: 48,
  HOME_BTN_ICON_COLOR: '#f8fafc',

  TEXT_PRIMARY_COLOR: '#f8fafc',
  TEXT_ACCENT_COLOR: '#5ce1e6',
  TEXT_GOLD_COLOR: '#fbbf24',
  TEXT_MUTED_COLOR: '#cbd5e1',
  TEXT_SHADOW_COLOR: 'rgba(0, 0, 0, 0.42)',

  // Typography
  FONT_TITLE: '800 42px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  FONT_SCORE: '800 58px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  FONT_HEADING: '800 26px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  FONT_PROMPT: '800 18px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  FONT_REVIVE_BTN: '800 14px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  FONT_BTN_SECONDARY: '700 16px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  FONT_SUB: '600 13px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  FONT_ROW: '700 14px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  FONT_FLOAT: '800 15px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  FONT_BEST_LINE: '700 11px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  FONT_BANNER: '800 16px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',

  // Static UI copy
  TITLE_TOP: 'STACK',
  TITLE_BOTTOM: 'SURGE',
  MENU_BEST_PREFIX: 'BEST: ',
  BTN_LABEL_PLAY: 'PLAY',
  BTN_LABEL_LEADERBOARD: 'LEADERBOARD',
  BTN_LABEL_SOUND_ON: 'SOUND: ON',
  BTN_LABEL_SOUND_OFF: 'SOUND: OFF',
  BTN_LABEL_BACK: 'BACK',
  BTN_LABEL_RETRY: 'TAP TO RETRY',
  BTN_LABEL_REVIVE: 'WATCH AD TO REVIVE',
  BTN_LABEL_REVIVE_LOADING: 'WATCHING AD...',
  BTN_LABEL_AD_UNAVAILABLE: 'AD UNAVAILABLE',
  BTN_LABEL_MENU: 'MENU',
  TITLE_LEADERBOARD: 'MY TOP RUNS',
  EMPTY_LEADERBOARD: 'No runs yet. Play to set a score!',
  PROMPT_GAME_OVER: 'GAME OVER',
  GAMEOVER_SCORE_PREFIX: 'SCORE: ',
  GAMEOVER_BEST_PREFIX: 'BEST: ',
  LABEL_NEW_BEST: 'NEW BEST!',
  LABEL_BEST_LINE: 'BEST',
  TEXT_PERFECT_SINGLE: 'PERFECT',
  TEXT_WIDEN: 'WIDE +6!',
  TEXT_SURGE: '3x SURGE +3!',
  TEXT_REVIVED: 'REVIVED!',

  // HUD & Game Over coordinates (logical px)
  HUD_PLAYING_SCORE_Y: 74,
  HUD_PLAYING_COMBO_Y: 108,
  HUD_PLAYING_NEW_BEST_Y: 138,

  GAMEOVER_CARD_X: 28,
  GAMEOVER_CARD_Y: 64,
  GAMEOVER_CARD_W: 304,
  GAMEOVER_CARD_H_WITH_REVIVE: 312,
  GAMEOVER_CARD_H_NO_REVIVE: 242,
  HUD_GAMEOVER_TITLE_Y: 100,
  HUD_GAMEOVER_SCORE_Y: 142,
  HUD_GAMEOVER_BEST_Y: 176,
  HUD_GAMEOVER_NEW_BEST_Y: 204,
  HUD_GAMEOVER_DIVIDER_Y: 216,
  HUD_GAMEOVER_DIVIDER_COLOR: 'rgba(255, 255, 255, 0.10)',
  GO_REVIVE_BTN_Y: 230,
  GO_REVIVE_BTN_H: 56,
  GO_RETRY_BTN_Y: 302,
  GO_RETRY_ONLY_BTN_Y: 232,
  GO_RETRY_BTN_H: 56,
  GO_MENU_BTN_Y: 394,
  GO_MENU_ONLY_BTN_Y: 328,
  GO_MENU_BTN_H: 56,
  GO_LB_BTN_Y: 464,
  GO_LB_ONLY_BTN_Y: 398,
  GO_LB_BTN_H: 56,
  HUD_RETRY_DIM_ALPHA: 0.42,

  // First-time user onboarding hand + tap ripple parameters
  ONBOARDING_MENU_X: 244,
  ONBOARDING_MENU_Y: 294,
  ONBOARDING_PLAY_X: 180,
  ONBOARDING_PLAY_Y: 560,
  ONBOARDING_CYCLE_DURATION: 1.4,
  ONBOARDING_TAP_FRAC: 0.32,
  ONBOARDING_TAP_SCALE: 0.9,
  ONBOARDING_TAP_DIP: 5,
  ONBOARDING_RIPPLE_MIN_R: 6,
  ONBOARDING_RIPPLE_MAX_R: 28,
  ONBOARDING_RIPPLE_ALPHA: 0.65,
  ONBOARDING_FADE_DURATION: 0.28,
  ONBOARDING_HAND_ANGLE: -0.42,
  ONBOARDING_FILL_COLOR: '#ffffff',
  ONBOARDING_OUTLINE_COLOR: 'rgba(10, 14, 28, 0.85)',
  ONBOARDING_OUTLINE_WIDTH: 2.4,
  ONBOARDING_RIPPLE_COLOR: '#ffffff',
  ONBOARDING_SHADOW_COLOR: 'rgba(6, 10, 22, 0.55)',

  // Web Audio synthesis parameters
  AUDIO_MASTER_GAIN: 0.45,
  AUDIO_MIN_GAIN: 0.0001,
  AUDIO_THUD_START_HZ: 175,
  AUDIO_THUD_END_HZ: 58,
  AUDIO_THUD_DURATION: 0.10,
  AUDIO_THUD_GAIN: 0.52,
  AUDIO_CHIME_BASE_HZ: 523.25, // C5
  AUDIO_CHIME_MAX_STEPS: 8,
  AUDIO_CHIME_DURATION: 0.30,
  AUDIO_CHIME_GAIN: 0.44,
  AUDIO_CHIME_HARMONIC_GAIN: 0.14,
  AUDIO_GAMEOVER_START_HZ: 340,
  AUDIO_GAMEOVER_END_HZ: 110,
  AUDIO_GAMEOVER_DURATION: 0.38,
  AUDIO_GAMEOVER_GAIN: 0.40,
  AUDIO_NEW_BEST_NOTES: [587.33, 739.99, 880.0, 1174.66],
  AUDIO_NEW_BEST_STEP: 0.055,
  AUDIO_NEW_BEST_DURATION: 0.24,
  AUDIO_NEW_BEST_GAIN: 0.34,

  // Ambient procedural BGM (72 BPM Rhodes + Kalimba pentatonic loop)
  AUDIO_BGM_GAIN: 0.22,
  AUDIO_BGM_BPM: 72,
  AUDIO_BGM_CHORDS: [
    [174.61, 220.00, 261.63, 329.63], // Fmaj7
    [164.81, 196.00, 246.94, 293.66], // Em7
    [146.83, 174.61, 220.00, 261.63], // Dm7
    [130.81, 164.81, 196.00, 246.94]  // Cmaj7
  ],
  AUDIO_BGM_CHORD_VOICE_GAIN: 0.085,
  AUDIO_BGM_CHORD_ATTACK: 0.28,
  AUDIO_BGM_CHORD_FILTER_HZ: 900,
  AUDIO_BGM_MELODY_SCALE: [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50],
  AUDIO_BGM_PLUCK_GAIN: 0.14,
  AUDIO_BGM_PLUCK_DURATION: 0.65,
  AUDIO_BGM_LOOKAHEAD_MS: 220,
  AUDIO_BGM_SCHEDULE_AHEAD_S: 0.45
};

const GAME_MODE = {
  MENU: 0,
  LEADERBOARD: 1,
  PLAYING: 2,
  GAME_OVER: 3
};

// ==========================================================================
// AUDIO
// ==========================================================================

function noop() {}

const AUDIO = {
  ctx: null,
  masterGain: null,
  bgmGain: null,
  bgmStarted: false,
  bgmTimerId: 0,
  bgmNextTime: 0,
  bgmStepIndex: 0,
  unlockedSilentBuffer: false,
  _isMuted: false,

  get isMuted() {
    return this._isMuted;
  },

  set isMuted(muted) {
    this._isMuted = Boolean(muted);
    this.syncMasterGain();
    if (this._isMuted) {
      this.stopBgmScheduler();
    } else if (!state.isPaused) {
      this.resumeIfEnabled();
    }
  },

  setMuted(muted) {
    this.isMuted = muted;
  },

  toggleMute() {
    const nextMuted = !this._isMuted;
    this.isMuted = nextMuted;
    if (!nextMuted) {
      this.unlock();
    }
    return nextMuted;
  },

  syncMasterGain() {
    if (!this.ctx || !this.masterGain) {
      return;
    }
    try {
      const target = this._isMuted ? 0 : CONFIG.AUDIO_MASTER_GAIN;
      this.masterGain.gain.setValueAtTime(target, this.ctx.currentTime);
    } catch (_) {
      // Ignore Web Audio state errors
    }
  },

  suspend() {
    this.stopBgmScheduler();
    try {
      if (this.ctx && this.ctx.state === 'running' && typeof this.ctx.suspend === 'function') {
        const p = this.ctx.suspend();
        if (p && typeof p.catch === 'function') {
          p.catch(noop);
        }
      }
    } catch (_) {
      // Ignore Web Audio suspend errors
    }
  },

  resumeIfEnabled() {
    if (this._isMuted || state.isPaused) {
      return;
    }
    try {
      if (!this.ctx) {
        this.tryAutoStart();
        return;
      }
      if (this.ctx.state !== 'running' && typeof this.ctx.resume === 'function') {
        const p = this.ctx.resume();
        if (p && typeof p.catch === 'function') {
          p.catch(noop);
        }
      }
      if (this.bgmStarted && !state.isPaused) {
        this.startBgm();
      } else if (!this.bgmStarted && this.ctx.state === 'running') {
        this.startBgm();
      }
    } catch (_) {
      // Ignore Web Audio resume errors
    }
  },

  ensureContext() {
    if (this.ctx) {
      return true;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) {
      return false;
    }
    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(
      this._isMuted ? 0 : CONFIG.AUDIO_MASTER_GAIN,
      this.ctx.currentTime
    );
    this.masterGain.connect(this.ctx.destination);

    this.bgmGain = this.ctx.createGain();
    this.bgmGain.gain.setValueAtTime(CONFIG.AUDIO_BGM_GAIN, this.ctx.currentTime);
    this.bgmGain.connect(this.masterGain);

    this.ctx.onstatechange = function () {
      if (AUDIO.ctx && AUDIO.ctx.state === 'running' && !AUDIO._isMuted && !state.isPaused) {
        AUDIO.startBgm();
      }
    };
    return true;
  },

  tryAutoStart() {
    if (this._isMuted || state.isPaused) {
      return;
    }
    try {
      if (!this.ensureContext()) {
        return;
      }
      if (this.ctx.state === 'running') {
        this.startBgm();
      } else if (typeof this.ctx.resume === 'function') {
        const p = this.ctx.resume();
        if (p && typeof p.then === 'function') {
          p.then(function () {
            if (AUDIO.ctx && AUDIO.ctx.state === 'running' && !AUDIO._isMuted && !state.isPaused) {
              AUDIO.startBgm();
            }
          }).catch(noop);
        }
      }
    } catch (_) {
      // Ignore autoplay restrictions before first user interaction
    }
  },

  unlock() {
    try {
      if (!this.ensureContext()) {
        return;
      }

      if (!state.isPaused && !this._isMuted && this.ctx.state !== 'running' && typeof this.ctx.resume === 'function') {
        const p = this.ctx.resume();
        if (p && typeof p.catch === 'function') {
          p.catch(noop);
        }
      }

      // Play a 1-sample silent buffer once inside gesture to unlock WebKit/Safari audio hardware
      if (!this.unlockedSilentBuffer &&
          typeof this.ctx.createBuffer === 'function' &&
          typeof this.ctx.createBufferSource === 'function') {
        const silentBuf = this.ctx.createBuffer(1, 1, 22050);
        const silentSrc = this.ctx.createBufferSource();
        silentSrc.buffer = silentBuf;
        silentSrc.connect(this.masterGain);
        silentSrc.start(0);
        this.unlockedSilentBuffer = true;
      }

      if (!state.isPaused && !this._isMuted) {
        this.startBgm();
      }
    } catch (_) {
      // Ignore if Web Audio is blocked or unavailable
    }
  },

  startBgm() {
    if (!this.ctx || !this.bgmGain || this.bgmTimerId !== 0) {
      return;
    }
    this.bgmStarted = true;
    this.bgmNextTime = this.ctx.currentTime + 0.06;
    this.bgmTimerId = setInterval(function () {
      AUDIO.scheduleBgmTick();
    }, CONFIG.AUDIO_BGM_LOOKAHEAD_MS);
  },

  stopBgmScheduler() {
    if (this.bgmTimerId !== 0) {
      clearInterval(this.bgmTimerId);
      this.bgmTimerId = 0;
    }
  },

  scheduleRhodesChord(chordFreqs, startTime, barDur) {
    try {
      let dest = this.bgmGain;
      if (typeof this.ctx.createBiquadFilter === 'function') {
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(CONFIG.AUDIO_BGM_CHORD_FILTER_HZ, startTime);
        filter.connect(this.bgmGain);
        dest = filter;
      }

      const attack = CONFIG.AUDIO_BGM_CHORD_ATTACK;
      for (let i = 0; i < chordFreqs.length; i++) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = (i % 2 === 0) ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(chordFreqs[i], startTime);

        gain.gain.setValueAtTime(CONFIG.AUDIO_MIN_GAIN, startTime);
        gain.gain.linearRampToValueAtTime(CONFIG.AUDIO_BGM_CHORD_VOICE_GAIN, startTime + attack);
        gain.gain.exponentialRampToValueAtTime(CONFIG.AUDIO_MIN_GAIN, startTime + barDur * 0.96);

        osc.connect(gain);
        gain.connect(dest);

        osc.start(startTime);
        osc.stop(startTime + barDur);
      }
    } catch (_) {
      // Ignore BGM chord scheduling errors
    }
  },

  scheduleKalimbaPluck(freq, startTime) {
    try {
      const dur = CONFIG.AUDIO_BGM_PLUCK_DURATION;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(CONFIG.AUDIO_MIN_GAIN, startTime);
      gain.gain.linearRampToValueAtTime(CONFIG.AUDIO_BGM_PLUCK_GAIN, startTime + 0.008);
      gain.gain.exponentialRampToValueAtTime(CONFIG.AUDIO_MIN_GAIN, startTime + dur);

      osc.connect(gain);
      gain.connect(this.bgmGain);

      osc.start(startTime);
      osc.stop(startTime + dur + 0.015);
    } catch (_) {
      // Ignore BGM pluck scheduling errors
    }
  },

  scheduleBgmTick() {
    if (this._isMuted || state.isPaused || !this.ctx || !this.bgmGain || this.ctx.state !== 'running') {
      return;
    }

    const stepDur = (60 / CONFIG.AUDIO_BGM_BPM) * 0.5; // eighth note (~0.417s at 72 BPM)
    const barDur = stepDur * 8;
    const now = this.ctx.currentTime;

    if (this.bgmNextTime < now - 0.4) {
      this.bgmNextTime = now + 0.05;
    }

    const scale = CONFIG.AUDIO_BGM_MELODY_SCALE;
    const chords = CONFIG.AUDIO_BGM_CHORDS;

    while (this.bgmNextTime < now + CONFIG.AUDIO_BGM_SCHEDULE_AHEAD_S) {
      const stepInBar = this.bgmStepIndex % 8;
      const barIndex = Math.floor(this.bgmStepIndex / 8) % chords.length;

      if (stepInBar === 0) {
        this.scheduleRhodesChord(chords[barIndex], this.bgmNextTime, barDur);
      }

      // Sparse, organic pentatonic kalimba plucks that vary slightly each bar
      let shouldPluck = false;
      if (stepInBar === 0) {
        shouldPluck = Math.random() < 0.72;
      } else if (stepInBar === 2 || stepInBar === 5) {
        shouldPluck = Math.random() < 0.48;
      } else if (stepInBar === 3 || stepInBar === 6) {
        shouldPluck = Math.random() < 0.36;
      }

      if (shouldPluck) {
        const noteIdx = (barIndex + stepInBar + Math.floor(Math.random() * 3)) % scale.length;
        this.scheduleKalimbaPluck(scale[noteIdx], this.bgmNextTime);
      }

      this.bgmNextTime += stepDur;
      this.bgmStepIndex = (this.bgmStepIndex + 1) % (chords.length * 8);
    }
  },

  canPlay() {
    if (this._isMuted || state.isPaused) {
      return false;
    }
    if (!this.ctx || !this.masterGain) {
      this.unlock();
      if (!this.ctx || !this.masterGain) {
        return false;
      }
    }
    if (this.ctx.state !== 'running' && typeof this.ctx.resume === 'function') {
      try {
        const p = this.ctx.resume();
        if (p && typeof p.catch === 'function') {
          p.catch(noop);
        }
      } catch (_) {
        // Ignore resume failure
      }
    }
    return true;
  },

  playNormalDrop() {
    if (!this.canPlay()) {
      return;
    }
    try {
      const now = this.ctx.currentTime;
      const dur = CONFIG.AUDIO_THUD_DURATION;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(CONFIG.AUDIO_THUD_START_HZ, now);
      osc.frequency.exponentialRampToValueAtTime(CONFIG.AUDIO_THUD_END_HZ, now + dur);

      gain.gain.setValueAtTime(CONFIG.AUDIO_MIN_GAIN, now);
      gain.gain.linearRampToValueAtTime(CONFIG.AUDIO_THUD_GAIN, now + 0.004);
      gain.gain.exponentialRampToValueAtTime(CONFIG.AUDIO_MIN_GAIN, now + dur);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + dur + 0.015);
    } catch (_) {
      // Ignore audio synthesis errors
    }
  },

  playPerfectDrop(comboStep) {
    if (!this.canPlay()) {
      return;
    }
    try {
      const now = this.ctx.currentTime;
      const dur = CONFIG.AUDIO_CHIME_DURATION;
      const step = Math.min(Math.max(0, comboStep - 1), CONFIG.AUDIO_CHIME_MAX_STEPS);
      const freq = CONFIG.AUDIO_CHIME_BASE_HZ * Math.pow(2, step / 12);

      const osc = this.ctx.createOscillator();
      const harmonic = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const harmonicGain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      harmonic.type = 'sine';
      harmonic.frequency.setValueAtTime(freq * 2, now);

      gain.gain.setValueAtTime(CONFIG.AUDIO_MIN_GAIN, now);
      gain.gain.linearRampToValueAtTime(CONFIG.AUDIO_CHIME_GAIN, now + 0.005);
      gain.gain.exponentialRampToValueAtTime(CONFIG.AUDIO_MIN_GAIN, now + dur);

      harmonicGain.gain.setValueAtTime(CONFIG.AUDIO_MIN_GAIN, now);
      harmonicGain.gain.linearRampToValueAtTime(CONFIG.AUDIO_CHIME_HARMONIC_GAIN, now + 0.004);
      harmonicGain.gain.exponentialRampToValueAtTime(CONFIG.AUDIO_MIN_GAIN, now + dur * 0.65);

      osc.connect(gain);
      harmonic.connect(harmonicGain);
      gain.connect(this.masterGain);
      harmonicGain.connect(this.masterGain);

      osc.start(now);
      harmonic.start(now);
      osc.stop(now + dur + 0.015);
      harmonic.stop(now + dur * 0.7 + 0.015);
    } catch (_) {
      // Ignore audio synthesis errors
    }
  },

  playGameOver() {
    if (!this.canPlay()) {
      return;
    }
    try {
      const now = this.ctx.currentTime;
      const dur = CONFIG.AUDIO_GAMEOVER_DURATION;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(CONFIG.AUDIO_GAMEOVER_START_HZ, now);
      osc.frequency.exponentialRampToValueAtTime(CONFIG.AUDIO_GAMEOVER_END_HZ, now + dur);

      gain.gain.setValueAtTime(CONFIG.AUDIO_MIN_GAIN, now);
      gain.gain.linearRampToValueAtTime(CONFIG.AUDIO_GAMEOVER_GAIN, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(CONFIG.AUDIO_MIN_GAIN, now + dur);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + dur + 0.015);
    } catch (_) {
      // Ignore audio synthesis errors
    }
  },

  playNewBest() {
    if (!this.canPlay()) {
      return;
    }
    try {
      const baseNow = this.ctx.currentTime;
      const notes = CONFIG.AUDIO_NEW_BEST_NOTES;
      const dur = CONFIG.AUDIO_NEW_BEST_DURATION;

      for (let i = 0; i < notes.length; i++) {
        const start = baseNow + i * CONFIG.AUDIO_NEW_BEST_STEP;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(notes[i], start);

        gain.gain.setValueAtTime(CONFIG.AUDIO_MIN_GAIN, start);
        gain.gain.linearRampToValueAtTime(CONFIG.AUDIO_NEW_BEST_GAIN, start + 0.006);
        gain.gain.exponentialRampToValueAtTime(CONFIG.AUDIO_MIN_GAIN, start + dur);

        osc.connect(gain);
        gain.connect(this.masterGain);

        osc.start(start);
        osc.stop(start + dur + 0.015);
      }
    } catch (_) {
      // Ignore audio synthesis errors
    }
  }
};

// ==========================================================================
// YT (YOUTUBE PLAYABLES SDK)
// ==========================================================================

const YT = {
  firstFrameSent: false,
  gameReadySent: false,
  dataLoaded: false,
  pendingSave: false,

  isAvailable() {
    return typeof ytgame !== 'undefined' && ytgame !== null;
  },

  init(onPauseCb, onResumeCb, onAudioChangeCb) {
    if (!this.isAvailable()) {
      this.dataLoaded = true;
      return;
    }

    try {
      const sys = ytgame.system;
      if (sys) {
        // Only apply isAudioEnabled() when running inside YouTube Playables (or test mocks);
        // the public game_api/v1 stub reports false/undefined outside YouTube.
        if (ytgame.IN_PLAYABLES_ENV !== false && typeof sys.isAudioEnabled === 'function') {
          const enabled = sys.isAudioEnabled();
          if (typeof enabled === 'boolean') {
            onAudioChangeCb(enabled);
          }
        }
        if (typeof sys.onAudioEnabledChange === 'function') {
          sys.onAudioEnabledChange(function (enabled) {
            try {
              if (typeof enabled === 'boolean') {
                onAudioChangeCb(enabled);
              }
            } catch (_) {
              // Ignore audio sync callback error
            }
          });
        }
        if (typeof sys.onPause === 'function') {
          sys.onPause(function () {
            try {
              onPauseCb();
            } catch (_) {
              // Ignore pause callback error
            }
          });
        }
        if (typeof sys.onResume === 'function') {
          sys.onResume(function () {
            try {
              onResumeCb();
            } catch (_) {
              // Ignore resume callback error
            }
          });
        }
      }
    } catch (_) {
      // Safe fallback when YouTube system APIs are unavailable
    }
  },

  firstFrameReady() {
    if (this.firstFrameSent) {
      return;
    }
    this.firstFrameSent = true;
    try {
      if (this.isAvailable() && ytgame.game && typeof ytgame.game.firstFrameReady === 'function') {
        ytgame.game.firstFrameReady();
      }
    } catch (_) {
      // Ignore SDK lifecycle errors
    }
  },

  gameReady() {
    if (this.gameReadySent) {
      return;
    }
    if (!this.firstFrameSent) {
      this.firstFrameReady();
    }
    this.gameReadySent = true;
    try {
      if (this.isAvailable() && ytgame.game && typeof ytgame.game.gameReady === 'function') {
        ytgame.game.gameReady();
      }
    } catch (_) {
      // Ignore SDK lifecycle errors
    }
  },

  loadData(onLoaded) {
    if (!this.isAvailable() || !ytgame.game || typeof ytgame.game.loadData !== 'function') {
      this.dataLoaded = true;
      return;
    }

    try {
      const p = ytgame.game.loadData();
      if (p && typeof p.then === 'function') {
        p.then(function (raw) {
          YT.dataLoaded = true;
          try {
            onLoaded(raw);
          } catch (_) {
            // Ignore malformed cloud save hydration error
          }
          if (YT.pendingSave) {
            YT.pendingSave = false;
            YT.saveData(state.bestScore, state.bestTowerBlocks, state.topRuns);
          }
        }).catch(function () {
          YT.dataLoaded = true;
          if (YT.pendingSave) {
            YT.pendingSave = false;
            YT.saveData(state.bestScore, state.bestTowerBlocks, state.topRuns);
          }
        });
      } else {
        this.dataLoaded = true;
      }
    } catch (_) {
      this.dataLoaded = true;
    }
  },

  saveData(bestScore, bestTowerBlocks, topRuns) {
    if (!this.isAvailable() || !ytgame.game || typeof ytgame.game.saveData !== 'function') {
      return;
    }
    if (!this.dataLoaded) {
      this.pendingSave = true;
      return;
    }

    try {
      const runsToSave = Array.isArray(topRuns) ? topRuns : state.topRuns;
      const serializedRuns = [];
      for (let i = 0; i < runsToSave.length; i++) {
        serializedRuns.push({
          score: Math.max(0, Math.floor(runsToSave[i].score)),
          date: String(runsToSave[i].date || '')
        });
      }
      const payload = JSON.stringify({
        bestScore: Math.max(0, Math.floor(bestScore)),
        bestTowerBlocks: Math.max(0, Math.floor(bestTowerBlocks)),
        topRuns: serializedRuns
      });
      const p = ytgame.game.saveData(payload);
      if (p && typeof p.catch === 'function') {
        p.catch(noop);
      }
    } catch (_) {
      // Ignore cloud save errors
    }
  },

  sendScore(score) {
    if (!this.isAvailable() || !ytgame.engagement || typeof ytgame.engagement.sendScore !== 'function') {
      return;
    }

    try {
      const intScore = Number.isFinite(score) ? Math.max(0, Math.floor(score)) : 0;
      const p = ytgame.engagement.sendScore({ value: intScore });
      if (p && typeof p.catch === 'function') {
        p.catch(noop);
      }
    } catch (_) {
      // Ignore score submission errors
    }
  },

  async requestRewardedAd(placementId) {
    const id = placementId || CONFIG.REVIVE_PLACEMENT_ID;
    const hasSdkAds = this.isAvailable() &&
      ytgame.IN_PLAYABLES_ENV !== false &&
      ytgame.ads &&
      typeof ytgame.ads.requestRewardedAd === 'function';

    if (hasSdkAds) {
      try {
        const result = await ytgame.ads.requestRewardedAd(id);
        return result !== false;
      } catch (_) {
        return false;
      }
    }

    // Local browser mock when running outside YouTube Playables (IN_PLAYABLES_ENV === false or no ytgame)
    return new Promise(function (resolve) {
      setTimeout(function () {
        resolve(true);
      }, CONFIG.REVIVE_MOCK_AD_MS);
    });
  },

  async requestInterstitialAd(placementId) {
    const id = placementId || CONFIG.INTERSTITIAL_PLACEMENT_ID;
    const hasSdkInterstitial = this.isAvailable() &&
      ytgame.IN_PLAYABLES_ENV !== false &&
      ytgame.ads &&
      typeof ytgame.ads.requestInterstitialAd === 'function';

    if (!hasSdkInterstitial) {
      return false;
    }

    try {
      await ytgame.ads.requestInterstitialAd(id);
      return true;
    } catch (_) {
      return false;
    }
  }
};

// ==========================================================================
// INPUT
// ==========================================================================

const INPUT = {
  tapPending: false,
  initialized: false,
  pointerX: 0,
  pointerY: 0
};

function updatePointerLogicalCoords(e) {
  if (!canvas || typeof e.clientX !== 'number' || typeof e.clientY !== 'number') {
    return false;
  }
  if (typeof canvas.getBoundingClientRect !== 'function') {
    return false;
  }
  const rect = canvas.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) {
    return false;
  }
  INPUT.pointerX = ((e.clientX - rect.left) / rect.width) * CONFIG.LOGICAL_WIDTH;
  INPUT.pointerY = ((e.clientY - rect.top) / rect.height) * CONFIG.LOGICAL_HEIGHT;
  return true;
}

function isMuteButtonHit(e) {
  if (!updatePointerLogicalCoords(e)) {
    return false;
  }
  return INPUT.pointerX >= CONFIG.MUTE_BTN_HIT_X &&
         INPUT.pointerX <= CONFIG.MUTE_BTN_HIT_X + CONFIG.MUTE_BTN_HIT_SIZE &&
         INPUT.pointerY >= CONFIG.MUTE_BTN_HIT_Y &&
         INPUT.pointerY <= CONFIG.MUTE_BTN_HIT_Y + CONFIG.MUTE_BTN_HIT_SIZE;
}

function isHomeButtonHit(e) {
  if (!updatePointerLogicalCoords(e)) {
    return false;
  }
  return INPUT.pointerX >= CONFIG.HOME_BTN_HIT_X &&
         INPUT.pointerX <= CONFIG.HOME_BTN_HIT_X + CONFIG.HOME_BTN_HIT_SIZE &&
         INPUT.pointerY >= CONFIG.HOME_BTN_HIT_Y &&
         INPUT.pointerY <= CONFIG.HOME_BTN_HIT_Y + CONFIG.HOME_BTN_HIT_SIZE;
}

function isRectHit(lx, ly, x, y, w, h) {
  return lx >= x && lx <= x + w && ly >= y && ly <= y + h;
}

function getGoRetryBtnY() {
  return state.hasRevivedThisRun ? CONFIG.GO_RETRY_ONLY_BTN_Y : CONFIG.GO_RETRY_BTN_Y;
}

function getGoMenuBtnY() {
  return state.hasRevivedThisRun ? CONFIG.GO_MENU_ONLY_BTN_Y : CONFIG.GO_MENU_BTN_Y;
}

function getGoLbBtnY() {
  return state.hasRevivedThisRun ? CONFIG.GO_LB_ONLY_BTN_Y : CONFIG.GO_LB_BTN_Y;
}

function hitTestScreenButton(lx, ly, nowMs) {
  if (state.isRequestingAd) {
    return '';
  }

  if (state.mode === GAME_MODE.MENU) {
    if (isRectHit(lx, ly, CONFIG.BTN_X, CONFIG.MENU_PLAY_BTN_Y, CONFIG.BTN_WIDTH, CONFIG.MENU_PLAY_BTN_H)) {
      return 'play';
    }
    if (isRectHit(lx, ly, CONFIG.BTN_X, CONFIG.MENU_LB_BTN_Y, CONFIG.BTN_WIDTH, CONFIG.MENU_LB_BTN_H)) {
      return 'leaderboard';
    }
    if (isRectHit(lx, ly, CONFIG.BTN_X, CONFIG.MENU_SOUND_BTN_Y, CONFIG.BTN_WIDTH, CONFIG.MENU_SOUND_BTN_H)) {
      return 'sound';
    }
    return '';
  }

  if (state.mode === GAME_MODE.LEADERBOARD) {
    if (isRectHit(lx, ly, CONFIG.BTN_X, CONFIG.LB_BACK_BTN_Y, CONFIG.BTN_WIDTH, CONFIG.LB_BACK_BTN_H)) {
      return 'lb_back';
    }
    return '';
  }

  if (state.mode === GAME_MODE.GAME_OVER) {
    if (nowMs - state.gameOverTimestamp < CONFIG.GAME_OVER_LOCKOUT_MS) {
      return '';
    }
    if (!state.hasRevivedThisRun &&
        isRectHit(lx, ly, CONFIG.BTN_X, CONFIG.GO_REVIVE_BTN_Y, CONFIG.BTN_WIDTH, CONFIG.GO_REVIVE_BTN_H)) {
      return 'go_revive';
    }
    if (isRectHit(lx, ly, CONFIG.BTN_X, getGoRetryBtnY(), CONFIG.BTN_WIDTH, CONFIG.GO_RETRY_BTN_H)) {
      return 'go_retry';
    }
    if (isRectHit(lx, ly, CONFIG.BTN_X, getGoMenuBtnY(), CONFIG.BTN_WIDTH, CONFIG.GO_MENU_BTN_H)) {
      return 'go_menu';
    }
    if (isRectHit(lx, ly, CONFIG.BTN_X, getGoLbBtnY(), CONFIG.BTN_WIDTH, CONFIG.GO_LB_BTN_H)) {
      return 'go_leaderboard';
    }
  }

  return '';
}

function executeButtonAction(btnId) {
  if (state.isRequestingAd) {
    return;
  }
  if (btnId === 'play') {
    startGame();
  } else if (btnId === 'go_retry') {
    handleRetryWithInterstitial();
  } else if (btnId === 'go_revive') {
    requestReviveWithAd();
  } else if (btnId === 'leaderboard' || btnId === 'go_leaderboard') {
    state.pressedBtnId = '';
    state.mode = GAME_MODE.LEADERBOARD;
  } else if (btnId === 'sound') {
    AUDIO.toggleMute();
  } else if (btnId === 'lb_back' || btnId === 'go_menu') {
    resetTowerToBase();
    state.mode = GAME_MODE.MENU;
  }
}

function queueTap() {
  if (state.isPaused) {
    return;
  }
  AUDIO.unlock();
  INPUT.tapPending = true;
}

function onPointerDown(e) {
  if (e.pointerType === 'mouse' && e.button !== 0) {
    return;
  }
  e.preventDefault();
  if (state.isPaused || state.isRequestingAd) {
    return;
  }
  if (isMuteButtonHit(e)) {
    AUDIO.toggleMute();
    return;
  }

  if (state.mode === GAME_MODE.PLAYING) {
    if (isHomeButtonHit(e)) {
      exitToMenu();
      return;
    }
    queueTap();
    return;
  }

  if (updatePointerLogicalCoords(e)) {
    const btnId = hitTestScreenButton(INPUT.pointerX, INPUT.pointerY, performance.now());
    if (btnId !== '') {
      AUDIO.unlock();
      state.pressedBtnId = btnId;
    }
  }
}

function onPointerUp(e) {
  if (state.pressedBtnId === '') {
    return;
  }
  const releasedId = state.pressedBtnId;
  state.pressedBtnId = '';

  if (state.isPaused || state.isRequestingAd || state.mode === GAME_MODE.PLAYING) {
    return;
  }

  if (updatePointerLogicalCoords(e)) {
    const hitId = hitTestScreenButton(INPUT.pointerX, INPUT.pointerY, performance.now());
    if (hitId === releasedId) {
      executeButtonAction(releasedId);
    }
  } else {
    executeButtonAction(releasedId);
  }
}

function onPointerCancel() {
  state.pressedBtnId = '';
}

function onUnlockGesture() {
  if (!state.isPaused) {
    AUDIO.unlock();
  }
}

function onKeyDown(e) {
  const isSpace = (e.code === 'Space' || e.key === ' ');
  const isEnter = (e.code === 'Enter' || e.key === 'Enter');

  if (isSpace || isEnter) {
    if (e.repeat) {
      return;
    }
    e.preventDefault();
    if (state.isPaused || state.isRequestingAd) {
      return;
    }
    if (state.mode === GAME_MODE.MENU) {
      AUDIO.unlock();
      executeButtonAction('play');
      return;
    }
    if (state.mode === GAME_MODE.PLAYING && isSpace) {
      queueTap();
      return;
    }
    if (state.mode === GAME_MODE.GAME_OVER) {
      if (performance.now() - state.gameOverTimestamp >= CONFIG.GAME_OVER_LOCKOUT_MS) {
        AUDIO.unlock();
        executeButtonAction('go_retry');
      }
    }
  } else if ((e.code === 'Escape' || e.key === 'Escape' || e.code === 'Backspace' || e.key === 'Backspace') && !e.repeat) {
    if (state.mode === GAME_MODE.LEADERBOARD) {
      e.preventDefault();
      executeButtonAction('lb_back');
    }
  } else if ((e.code === 'KeyM' || e.key === 'm' || e.key === 'M') && !e.repeat) {
    if (!state.isRequestingAd) {
      AUDIO.toggleMute();
    }
  }
}

function initInput() {
  if (INPUT.initialized) {
    return;
  }
  INPUT.initialized = true;
  window.addEventListener('pointerdown', onPointerDown, { passive: false });
  window.addEventListener('pointerup', onPointerUp, { passive: true });
  window.addEventListener('pointercancel', onPointerCancel, { passive: true });
  window.addEventListener('touchend', onUnlockGesture, { passive: true });
  window.addEventListener('click', onUnlockGesture, { passive: true });
  window.addEventListener('keydown', onKeyDown, { passive: false });
}

// ==========================================================================
// STATE
// ==========================================================================

const PALETTE_MAIN = new Array(CONFIG.PALETTE_SIZE);
const PALETTE_TOP = new Array(CONFIG.PALETTE_SIZE);
const PALETTE_BOTTOM = new Array(CONFIG.PALETTE_SIZE);

for (let i = 0; i < CONFIG.PALETTE_SIZE; i++) {
  const hue = (CONFIG.PALETTE_START_HUE + i * CONFIG.PALETTE_HUE_STEP) % 360;
  PALETTE_MAIN[i] = 'hsl(' + hue + ', ' + CONFIG.PALETTE_SATURATION + '%, ' + CONFIG.PALETTE_MAIN_LIGHT + '%)';
  PALETTE_TOP[i] = 'hsl(' + hue + ', ' + CONFIG.PALETTE_SATURATION + '%, ' + CONFIG.PALETTE_TOP_LIGHT + '%)';
  PALETTE_BOTTOM[i] = 'hsl(' + hue + ', ' + CONFIG.PALETTE_SATURATION + '%, ' + CONFIG.PALETTE_BOTTOM_LIGHT + '%)';
}

const PERFECT_COMBO_TEXTS = new Array(CONFIG.PERFECT_TEXT_CACHE_LIMIT + 1);
PERFECT_COMBO_TEXTS[0] = '';
PERFECT_COMBO_TEXTS[1] = CONFIG.TEXT_PERFECT_SINGLE;
for (let i = 2; i <= CONFIG.PERFECT_TEXT_CACHE_LIMIT; i++) {
  PERFECT_COMBO_TEXTS[i] = 'PERFECT x' + i;
}

const RANK_LABELS = new Array(CONFIG.LEADERBOARD_MAX_ENTRIES);
for (let i = 0; i < CONFIG.LEADERBOARD_MAX_ENTRIES; i++) {
  RANK_LABELS[i] = '#' + (i + 1);
}

const state = {
  mode: GAME_MODE.MENU,
  pressedBtnId: '',
  isPaused: false,
  hasRevivedThisRun: false,
  isRequestingAd: false,
  adUnavailableUntilMs: 0,
  totalSessionRuns: 0,
  runsSinceLastAd: 0,
  lastAdTimestamp: 0,
  currentRunEntry: null,
  rafId: 0,
  score: 0,
  bestScore: 0,
  bestTowerBlocks: 0,
  topRuns: [],
  runStartBestScore: 0,
  runStartBestBlocks: 0,
  targetBestLineY: 0,
  hasBestTargetLine: false,
  bestLinePassedThisRun: false,
  isNewBest: false,
  newBestTriggeredThisRun: false,
  newBestAudioPlayed: false,
  newBestBannerElapsed: CONFIG.NEW_BEST_BANNER_DURATION,
  combo: 0,
  manualPerfectStreak: 0,
  surgeRemaining: 0,
  surgeTimer: 0,
  blocksPlaced: 0,
  speedVariation: 1.0,
  gameOverTimestamp: 0,
  elapsedTime: 0,
  justSpawnedActive: false,
  onboardingDismissed: false,
  onboardingAlpha: 1.0,

  // Screen shake & brief slow-motion
  shakeElapsed: CONFIG.SHAKE_DURATION,
  shakeDuration: CONFIG.SHAKE_DURATION,
  shakeIntensity: CONFIG.SHAKE_INTENSITY,
  shakeOffsetX: 0,
  shakeOffsetY: 0,
  slowMoElapsed: CONFIG.SLOWMO_DURATION,
  timeScale: 1.0,

  // Smooth altitude background palette interpolation
  bgPalettePos: 0,

  // Pre-cached HUD strings (updated only on discrete events, never per frame)
  scoreText: '0',
  comboText: '',
  bestText: 'BEST 0',
  menuBestText: CONFIG.MENU_BEST_PREFIX + '0',
  gameOverScoreText: CONFIG.GAMEOVER_SCORE_PREFIX + '0',
  gameOverBestText: CONFIG.GAMEOVER_BEST_PREFIX + '0',
  targetBestTagText: 'BEST 0',
  targetBestTagWidth: 64,

  // Ring buffer of placed tower blocks
  towerPool: new Array(CONFIG.TOWER_POOL_SIZE),
  towerHead: 0,
  towerCount: 0,

  // Active sliding block + pre-allocated motion trail history
  activeBlock: {
    active: false,
    x: 0,
    y: 0,
    width: CONFIG.BASE_WIDTH,
    height: CONFIG.BLOCK_HEIGHT,
    dir: 1,
    speed: CONFIG.WARMUP_START_SPEED,
    colorIndex: 0
  },
  trailX: new Array(CONFIG.ACTIVE_TRAIL_COUNT),
  trailY: new Array(CONFIG.ACTIVE_TRAIL_COUNT),
  trailW: new Array(CONFIG.ACTIVE_TRAIL_COUNT),
  trailCount: 0,

  // Pre-allocated parallax background layers
  cloudPool: new Array(CONFIG.PARALLAX_CLOUD_COUNT),
  starPool: new Array(CONFIG.PARALLAX_STAR_COUNT),

  // PARTICLES: Pre-allocated ambient atmospheric grain pool
  ambientPool: new Array(CONFIG.AMBIENT_POOL_SIZE),
  lastAmbientCameraY: 0,

  // Pre-allocated pool for falling sliced/missed debris pieces
  fallingPool: new Array(CONFIG.FALLING_POOL_SIZE),
  fallingCursor: 0,

  // Pre-allocated pool for expanding white outline flashes
  effectPool: new Array(CONFIG.EFFECT_POOL_SIZE),
  effectCursor: 0,

  // Pre-allocated pool for particle bursts (max 60 particles)
  particlePool: new Array(CONFIG.PARTICLE_POOL_SIZE),
  particleCursor: 0,

  // Pre-allocated pool for floating callout text
  floatTextPool: new Array(CONFIG.FLOAT_TEXT_POOL_SIZE),
  floatTextCursor: 0
};

function initPools() {
  for (let i = 0; i < CONFIG.TOWER_POOL_SIZE; i++) {
    state.towerPool[i] = {
      x: 0,
      y: 0,
      width: 0,
      height: CONFIG.BLOCK_HEIGHT,
      colorIndex: 0,
      squashElapsed: CONFIG.LAND_SQUASH_DURATION,
      surgeElapsed: CONFIG.SURGE_POP_DURATION
    };
  }

  for (let i = 0; i < CONFIG.ACTIVE_TRAIL_COUNT; i++) {
    state.trailX[i] = 0;
    state.trailY[i] = 0;
    state.trailW[i] = 0;
  }

  for (let i = 0; i < CONFIG.PARALLAX_CLOUD_COUNT; i++) {
    state.cloudPool[i] = {
      x: (i / CONFIG.PARALLAX_CLOUD_COUNT) * CONFIG.LOGICAL_WIDTH,
      y: 340 + (i % 3) * 58 + (i * 17) % 24,
      width: 72 + (i % 3) * 26,
      height: 18 + (i % 2) * 8,
      speed: CONFIG.PARALLAX_CLOUD_MIN_SPEED +
        (i / CONFIG.PARALLAX_CLOUD_COUNT) * (CONFIG.PARALLAX_CLOUD_MAX_SPEED - CONFIG.PARALLAX_CLOUD_MIN_SPEED)
    };
  }

  for (let i = 0; i < CONFIG.PARALLAX_STAR_COUNT; i++) {
    // Deterministic well-distributed star/mote layout
    const rx = ((i * 73 + 19) % 357) + 1.5;
    const ry = ((i * 137 + 41) % 636) + 2;
    const isMote = (i % 4 === 0);
    state.starPool[i] = {
      x: rx,
      y: ry,
      size: CONFIG.PARALLAX_STAR_MIN_SIZE +
        ((i * 29) % 10) / 10 * (CONFIG.PARALLAX_STAR_MAX_SIZE - CONFIG.PARALLAX_STAR_MIN_SIZE),
      phase: (i * 1.37) % (Math.PI * 2),
      twinkleSpeed: CONFIG.PARALLAX_STAR_MIN_SPEED +
        ((i * 17) % 10) / 10 * (CONFIG.PARALLAX_STAR_MAX_SPEED - CONFIG.PARALLAX_STAR_MIN_SPEED),
      driftPhase: (i * 0.83) % (Math.PI * 2),
      isMote: isMote
    };
  }

  for (let i = 0; i < CONFIG.AMBIENT_POOL_SIZE; i++) {
    state.ambientPool[i] = {
      x: Math.random() * CONFIG.LOGICAL_WIDTH,
      y: Math.random() * CONFIG.LOGICAL_HEIGHT,
      size: CONFIG.AMBIENT_MIN_SIZE +
        Math.random() * (CONFIG.AMBIENT_MAX_SIZE - CONFIG.AMBIENT_MIN_SIZE),
      alpha: CONFIG.AMBIENT_MIN_ALPHA +
        Math.random() * (CONFIG.AMBIENT_MAX_ALPHA - CONFIG.AMBIENT_MIN_ALPHA),
      speedNorm: Math.random(),
      swayAmp: CONFIG.AMBIENT_MIN_SWAY_AMP +
        Math.random() * (CONFIG.AMBIENT_MAX_SWAY_AMP - CONFIG.AMBIENT_MIN_SWAY_AMP),
      swayFreq: CONFIG.AMBIENT_MIN_SWAY_FREQ +
        Math.random() * (CONFIG.AMBIENT_MAX_SWAY_FREQ - CONFIG.AMBIENT_MIN_SWAY_FREQ),
      swayPhase: Math.random() * Math.PI * 2,
      tintSlot: i % 3,
      blendThreshold: (i % 11) / 11
    };
  }

  for (let i = 0; i < CONFIG.FALLING_POOL_SIZE; i++) {
    state.fallingPool[i] = {
      active: false,
      x: 0,
      y: 0,
      width: 0,
      height: CONFIG.BLOCK_HEIGHT,
      vx: 0,
      vy: 0,
      rotation: 0,
      vr: 0,
      alpha: 0,
      colorIndex: 0
    };
  }

  for (let i = 0; i < CONFIG.EFFECT_POOL_SIZE; i++) {
    state.effectPool[i] = {
      active: false,
      x: 0,
      y: 0,
      width: 0,
      height: CONFIG.BLOCK_HEIGHT,
      elapsed: 0,
      duration: CONFIG.EFFECT_DURATION,
      color: CONFIG.EFFECT_PERFECT_COLOR
    };
  }

  for (let i = 0; i < CONFIG.PARTICLE_POOL_SIZE; i++) {
    state.particlePool[i] = {
      active: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      size: 3,
      elapsed: 0,
      duration: CONFIG.PARTICLE_DURATION,
      color: CONFIG.PARTICLE_SPARK_COLOR
    };
  }

  for (let i = 0; i < CONFIG.FLOAT_TEXT_POOL_SIZE; i++) {
    state.floatTextPool[i] = {
      active: false,
      x: 0,
      y: 0,
      elapsed: 0,
      duration: CONFIG.FLOAT_TEXT_DURATION,
      text: '',
      color: CONFIG.TEXT_PRIMARY_COLOR
    };
  }
}

// ==========================================================================
// GAME LOGIC
// ==========================================================================

function getTopTowerBlock() {
  return state.towerPool[state.towerHead];
}

function pushTowerBlock(x, y, width, colorIndex, withSquash, withSurgePop) {
  const nextHead = (state.towerHead + 1) % CONFIG.TOWER_POOL_SIZE;
  const slot = state.towerPool[nextHead];
  slot.x = x;
  slot.y = y;
  slot.width = width;
  slot.height = CONFIG.BLOCK_HEIGHT;
  slot.colorIndex = colorIndex;
  slot.squashElapsed = withSquash ? 0 : CONFIG.LAND_SQUASH_DURATION;
  slot.surgeElapsed = withSurgePop ? 0 : CONFIG.SURGE_POP_DURATION;
  state.towerHead = nextHead;
  state.towerCount += 1;
}

function clearTransientPools() {
  for (let i = 0; i < CONFIG.FALLING_POOL_SIZE; i++) {
    state.fallingPool[i].active = false;
  }
  for (let i = 0; i < CONFIG.EFFECT_POOL_SIZE; i++) {
    state.effectPool[i].active = false;
  }
  for (let i = 0; i < CONFIG.PARTICLE_POOL_SIZE; i++) {
    state.particlePool[i].active = false;
  }
  for (let i = 0; i < CONFIG.FLOAT_TEXT_POOL_SIZE; i++) {
    state.floatTextPool[i].active = false;
  }
}

function updateBestTagCache(scoreValue) {
  state.targetBestTagText = CONFIG.LABEL_BEST_LINE + ' ' + scoreValue;
  state.targetBestTagWidth = Math.max(
    CONFIG.BEST_PILL_TEXT_PAD,
    state.targetBestTagText.length * 7 + CONFIG.BEST_PILL_PAD_X * 2
  );
}

function resetTowerToBase() {
  clearTransientPools();

  const baseX = (CONFIG.LOGICAL_WIDTH - CONFIG.BASE_WIDTH) * 0.5;
  const baseY = CONFIG.LOGICAL_HEIGHT - CONFIG.BASE_BOTTOM_MARGIN - CONFIG.BLOCK_HEIGHT;

  state.towerHead = 0;
  state.towerCount = 1;
  const base = state.towerPool[0];
  base.x = baseX;
  base.y = baseY;
  base.width = CONFIG.BASE_WIDTH;
  base.height = CONFIG.BLOCK_HEIGHT;
  base.colorIndex = 0;
  base.squashElapsed = CONFIG.LAND_SQUASH_DURATION;
  base.surgeElapsed = CONFIG.SURGE_POP_DURATION;

  state.score = 0;
  state.hasRevivedThisRun = false;
  state.isRequestingAd = false;
  state.adUnavailableUntilMs = 0;
  state.currentRunEntry = null;
  state.runStartBestScore = state.bestScore;
  state.runStartBestBlocks = state.bestTowerBlocks;
  state.hasBestTargetLine = state.runStartBestBlocks > 0;
  state.bestLinePassedThisRun = false;
  state.targetBestLineY = baseY - state.runStartBestBlocks * CONFIG.BLOCK_HEIGHT;
  updateBestTagCache(state.runStartBestScore);

  state.isNewBest = false;
  state.newBestTriggeredThisRun = false;
  state.newBestAudioPlayed = false;
  state.newBestBannerElapsed = CONFIG.NEW_BEST_BANNER_DURATION;
  state.combo = 0;
  state.manualPerfectStreak = 0;
  state.surgeRemaining = 0;
  state.surgeTimer = 0;
  state.blocksPlaced = 0;
  state.speedVariation = 1.0;
  state.bgPalettePos = 0;
  state.shakeElapsed = CONFIG.SHAKE_DURATION;
  state.shakeDuration = CONFIG.SHAKE_DURATION;
  state.shakeIntensity = CONFIG.SHAKE_INTENSITY;
  state.shakeOffsetX = 0;
  state.shakeOffsetY = 0;
  state.slowMoElapsed = CONFIG.SLOWMO_DURATION;
  state.timeScale = 1.0;

  state.scoreText = '0';
  state.comboText = '';
  state.activeBlock.active = false;
  state.trailCount = 0;
  state.justSpawnedActive = false;

  resetCameraToBase();
  state.lastAmbientCameraY = camera.y;
}

function computeSpeedForBlock(blockIndex) {
  let baseSpeed;

  if (blockIndex <= CONFIG.WARMUP_BLOCKS) {
    const t = CONFIG.WARMUP_BLOCKS > 1
      ? (blockIndex - 1) / (CONFIG.WARMUP_BLOCKS - 1)
      : 1;
    baseSpeed = CONFIG.WARMUP_START_SPEED + t * (CONFIG.START_SPEED - CONFIG.WARMUP_START_SPEED);
  } else {
    baseSpeed = Math.min(
      CONFIG.MAX_SPEED,
      CONFIG.START_SPEED + (blockIndex - CONFIG.WARMUP_BLOCKS) * CONFIG.SPEED_INCREMENT
    );
  }

  if (blockIndex >= CONFIG.SPEED_VARIATION_INTERVAL &&
      blockIndex % CONFIG.SPEED_VARIATION_INTERVAL === 0) {
    const tier = Math.floor(blockIndex / CONFIG.SPEED_VARIATION_INTERVAL);
    const sign = (tier % 2 === 1) ? 1 : -1;
    const magnitude = CONFIG.SPEED_VARIATION_MIN +
      Math.random() * (CONFIG.SPEED_VARIATION_MAX - CONFIG.SPEED_VARIATION_MIN);
    state.speedVariation = 1 + sign * magnitude;
  }

  const maxAllowed = CONFIG.MAX_SPEED * (1 + CONFIG.SPEED_VARIATION_MAX);
  return Math.min(maxAllowed, baseSpeed * state.speedVariation);
}

function spawnNextActiveBlock() {
  const top = getTopTowerBlock();
  const nextIndex = state.blocksPlaced + 1;
  const fromLeft = (nextIndex % 2 === 1);
  const blockWidth = top.width;

  const active = state.activeBlock;
  active.active = true;
  active.width = blockWidth;
  active.height = CONFIG.BLOCK_HEIGHT;
  active.x = fromLeft ? 0 : (CONFIG.LOGICAL_WIDTH - blockWidth);
  active.y = top.y - CONFIG.BLOCK_HEIGHT;
  active.dir = fromLeft ? 1 : -1;
  active.speed = computeSpeedForBlock(nextIndex);
  active.colorIndex = nextIndex % CONFIG.PALETTE_SIZE;

  state.trailCount = 0;
  state.justSpawnedActive = true;
}

function spawnFallingPiece(x, y, width, colorIndex, pushDir, vxMag, vyInit, spinMag) {
  if (width <= 0) {
    return;
  }
  const slot = state.fallingPool[state.fallingCursor];
  state.fallingCursor = (state.fallingCursor + 1) % CONFIG.FALLING_POOL_SIZE;

  slot.active = true;
  slot.x = x;
  slot.y = y;
  slot.width = width;
  slot.height = CONFIG.BLOCK_HEIGHT;
  slot.vx = pushDir * vxMag;
  slot.vy = vyInit;
  slot.rotation = 0;
  slot.vr = pushDir * spinMag;
  slot.alpha = 1.0;
  slot.colorIndex = colorIndex;
}

function spawnEffect(x, y, width, color) {
  const slot = state.effectPool[state.effectCursor];
  state.effectCursor = (state.effectCursor + 1) % CONFIG.EFFECT_POOL_SIZE;

  slot.active = true;
  slot.x = x;
  slot.y = y;
  slot.width = width;
  slot.height = CONFIG.BLOCK_HEIGHT;
  slot.elapsed = 0;
  slot.duration = CONFIG.EFFECT_DURATION;
  slot.color = color;
}

function spawnParticleBurst(x, y, width, height, colorIndex, count, useWidenTint) {
  const sparkColor = useWidenTint ? CONFIG.PARTICLE_WIDEN_COLOR : CONFIG.PARTICLE_SPARK_COLOR;
  const blockColor = PALETTE_TOP[colorIndex];

  for (let i = 0; i < count; i++) {
    const slot = state.particlePool[state.particleCursor];
    state.particleCursor = (state.particleCursor + 1) % CONFIG.PARTICLE_POOL_SIZE;

    const fromLeftEdge = (i % 3 === 0);
    const fromRightEdge = (i % 3 === 1);
    let px;
    let angle;

    if (fromLeftEdge) {
      px = x;
      angle = Math.PI * (0.75 + Math.random() * 0.5);
    } else if (fromRightEdge) {
      px = x + width;
      angle = -Math.PI * 0.25 + Math.random() * Math.PI * 0.5;
    } else {
      px = x + Math.random() * width;
      angle = -Math.PI * (0.15 + Math.random() * 0.7);
    }

    const speed = CONFIG.PARTICLE_MIN_SPEED +
      Math.random() * (CONFIG.PARTICLE_MAX_SPEED - CONFIG.PARTICLE_MIN_SPEED);

    slot.active = true;
    slot.x = px;
    slot.y = y + Math.random() * height * 0.6;
    slot.vx = Math.cos(angle) * speed;
    slot.vy = Math.sin(angle) * speed;
    slot.size = CONFIG.PARTICLE_MIN_SIZE +
      Math.random() * (CONFIG.PARTICLE_MAX_SIZE - CONFIG.PARTICLE_MIN_SIZE);
    slot.elapsed = 0;
    slot.duration = CONFIG.PARTICLE_DURATION * (0.8 + Math.random() * 0.4);
    slot.color = (i % 2 === 0) ? sparkColor : blockColor;
  }
}

function spawnBestLineCelebration(worldY) {
  const count = CONFIG.PARTICLE_BEST_LINE_COUNT;
  for (let i = 0; i < count; i++) {
    const slot = state.particlePool[state.particleCursor];
    state.particleCursor = (state.particleCursor + 1) % CONFIG.PARTICLE_POOL_SIZE;

    const xFrac = (i + 0.5) / count;
    const angle = -Math.PI * (0.1 + Math.random() * 0.8);
    const speed = CONFIG.PARTICLE_MIN_SPEED +
      Math.random() * (CONFIG.PARTICLE_MAX_SPEED - CONFIG.PARTICLE_MIN_SPEED);

    slot.active = true;
    slot.x = 12 + xFrac * (CONFIG.LOGICAL_WIDTH - 24);
    slot.y = worldY;
    slot.vx = Math.cos(angle) * speed * 0.85;
    slot.vy = Math.sin(angle) * speed * 1.15;
    slot.size = CONFIG.PARTICLE_MIN_SIZE +
      Math.random() * (CONFIG.PARTICLE_MAX_SIZE - CONFIG.PARTICLE_MIN_SIZE);
    slot.elapsed = 0;
    slot.duration = CONFIG.PARTICLE_DURATION * (0.9 + Math.random() * 0.45);
    if (i % 3 === 0) {
      slot.color = CONFIG.PARTICLE_BEST_GOLD_COLOR;
    } else if (i % 3 === 1) {
      slot.color = CONFIG.PARTICLE_WIDEN_COLOR;
    } else {
      slot.color = CONFIG.PARTICLE_SPARK_COLOR;
    }
  }
}

function spawnFloatText(x, y, text, color) {
  const slot = state.floatTextPool[state.floatTextCursor];
  state.floatTextCursor = (state.floatTextCursor + 1) % CONFIG.FLOAT_TEXT_POOL_SIZE;

  slot.active = true;
  slot.x = x;
  slot.y = y;
  slot.elapsed = 0;
  slot.duration = CONFIG.FLOAT_TEXT_DURATION;
  slot.text = text;
  slot.color = color;
}

function getPerfectComboText(combo) {
  if (combo <= CONFIG.PERFECT_TEXT_CACHE_LIMIT) {
    return PERFECT_COMBO_TEXTS[combo];
  }
  return 'PERFECT x' + combo;
}

function formatShortDate(dateObj) {
  const month = CONFIG.MONTH_NAMES[dateObj.getMonth()] || 'Jan';
  return month + ' ' + dateObj.getDate();
}

function recordRunInLeaderboard(scoreValue) {
  const cleanScore = Math.max(0, Math.floor(scoreValue));
  const dateStr = formatShortDate(new Date());

  if (state.currentRunEntry) {
    state.currentRunEntry.score = cleanScore;
    state.currentRunEntry.date = dateStr;
    state.currentRunEntry.scoreText = String(cleanScore);
  } else {
    state.currentRunEntry = {
      score: cleanScore,
      date: dateStr,
      scoreText: String(cleanScore)
    };
    state.topRuns.push(state.currentRunEntry);
  }

  state.topRuns.sort(function (a, b) {
    return b.score - a.score;
  });
  if (state.topRuns.length > CONFIG.LEADERBOARD_MAX_ENTRIES) {
    state.topRuns.length = CONFIG.LEADERBOARD_MAX_ENTRIES;
  }
}

function syncBestCachedStrings() {
  state.bestText = 'BEST ' + state.bestScore;
  state.menuBestText = CONFIG.MENU_BEST_PREFIX + state.bestScore;
  state.gameOverBestText = CONFIG.GAMEOVER_BEST_PREFIX + state.bestScore;
}

function hydrateLoadedData(raw) {
  if (!raw) {
    return;
  }

  let parsed = raw;
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (!trimmed) {
      return;
    }
    try {
      parsed = JSON.parse(trimmed);
    } catch (_) {
      return;
    }
  }

  let loadedScore = 0;
  let loadedBlocks = 0;
  if (typeof parsed === 'number') {
    loadedScore = Number.isFinite(parsed) ? Math.max(0, parsed) : 0;
  } else if (parsed && typeof parsed === 'object') {
    const rawScore = Number(parsed.bestScore);
    const rawBlocks = Number(parsed.bestTowerBlocks);
    loadedScore = Number.isFinite(rawScore) ? Math.max(0, rawScore) : 0;
    loadedBlocks = Number.isFinite(rawBlocks) ? Math.max(0, rawBlocks) : 0;
    if (Array.isArray(parsed.topRuns)) {
      for (let i = 0; i < parsed.topRuns.length; i++) {
        const item = parsed.topRuns[i];
        if (!item || typeof item !== 'object') {
          continue;
        }
        const runScore = Number(item.score);
        if (!Number.isFinite(runScore) || runScore < 0) {
          continue;
        }
        const intRunScore = Math.floor(runScore);
        state.topRuns.push({
          score: intRunScore,
          date: typeof item.date === 'string' ? item.date : '',
          scoreText: String(intRunScore)
        });
      }
      state.topRuns.sort(function (a, b) {
        return b.score - a.score;
      });
      if (state.topRuns.length > CONFIG.LEADERBOARD_MAX_ENTRIES) {
        state.topRuns.length = CONFIG.LEADERBOARD_MAX_ENTRIES;
      }
      if (state.topRuns.length > 0 && state.topRuns[0].score > loadedScore) {
        loadedScore = state.topRuns[0].score;
      }
    }
  }

  if (Number.isFinite(loadedScore) && loadedScore > state.bestScore) {
    state.bestScore = Math.floor(loadedScore);
    syncBestCachedStrings();
  } else if (state.bestScore > loadedScore) {
    YT.pendingSave = true;
  }

  if (state.bestScore > 0 || state.topRuns.length > 0) {
    state.onboardingDismissed = true;
    if (state.elapsedTime < 0.05) {
      state.onboardingAlpha = 0;
    }
  }

  if (Number.isFinite(loadedBlocks) && loadedBlocks > state.bestTowerBlocks) {
    state.bestTowerBlocks = Math.floor(loadedBlocks);
  }

  if (state.blocksPlaced === 0) {
    const baseY = CONFIG.LOGICAL_HEIGHT - CONFIG.BASE_BOTTOM_MARGIN - CONFIG.BLOCK_HEIGHT;
    state.runStartBestScore = state.bestScore;
    state.runStartBestBlocks = state.bestTowerBlocks;
    state.hasBestTargetLine = state.runStartBestBlocks > 0;
    state.targetBestLineY = baseY - state.runStartBestBlocks * CONFIG.BLOCK_HEIGHT;
    updateBestTagCache(state.runStartBestScore);
  }
}

function triggerShake(duration, intensity) {
  state.shakeElapsed = 0;
  state.shakeDuration = duration;
  state.shakeIntensity = intensity;
}

function updateRecordsAfterDrop() {
  let bestScoreChanged = false;
  let bestBlocksChanged = false;

  if (state.hasBestTargetLine &&
      !state.bestLinePassedThisRun &&
      state.blocksPlaced >= state.runStartBestBlocks) {
    state.bestLinePassedThisRun = true;
    spawnBestLineCelebration(state.targetBestLineY);
    if (!state.newBestAudioPlayed) {
      state.newBestAudioPlayed = true;
      AUDIO.playNewBest();
    }
  }

  if (state.blocksPlaced > state.bestTowerBlocks) {
    state.bestTowerBlocks = state.blocksPlaced;
    bestBlocksChanged = true;
  }
  if (state.score > state.bestScore) {
    state.bestScore = state.score;
    syncBestCachedStrings();
    bestScoreChanged = true;
    if (state.runStartBestScore > 0 && !state.newBestTriggeredThisRun) {
      state.newBestTriggeredThisRun = true;
      state.isNewBest = true;
      state.newBestBannerElapsed = 0;
      if (!state.newBestAudioPlayed) {
        state.newBestAudioPlayed = true;
        AUDIO.playNewBest();
      }
    }
  }

  if (bestScoreChanged || bestBlocksChanged) {
    YT.saveData(state.bestScore, state.bestTowerBlocks, state.topRuns);
  }
  if (bestScoreChanged) {
    YT.sendScore(state.bestScore);
  }
}

function exitToMenu() {
  resetTowerToBase();
  state.pressedBtnId = '';
  INPUT.tapPending = false;
  state.mode = GAME_MODE.MENU;
}

function startGame() {
  resetTowerToBase();
  state.pressedBtnId = '';
  state.mode = GAME_MODE.PLAYING;
  spawnNextActiveBlock();
}

function reviveCurrentRun() {
  state.hasRevivedThisRun = true;
  state.adUnavailableUntilMs = 0;
  state.pressedBtnId = '';
  INPUT.tapPending = false;

  const top = getTopTowerBlock();
  if (top.width < CONFIG.reviveMinWidth) {
    const newWidth = Math.min(CONFIG.BASE_WIDTH, CONFIG.reviveMinWidth);
    const gain = newWidth - top.width;
    top.width = newWidth;
    top.x -= gain * 0.5;
    if (top.x < 0) {
      top.x = 0;
    } else if (top.x + top.width > CONFIG.LOGICAL_WIDTH) {
      top.x = CONFIG.LOGICAL_WIDTH - top.width;
    }
  }

  state.slowMoElapsed = CONFIG.SLOWMO_DURATION;
  state.timeScale = 1.0;
  state.shakeElapsed = state.shakeDuration;
  state.shakeOffsetX = 0;
  state.shakeOffsetY = 0;
  state.combo = 0;
  state.manualPerfectStreak = 0;
  state.comboText = '';

  state.mode = GAME_MODE.PLAYING;
  spawnNextActiveBlock();

  spawnEffect(top.x, top.y, top.width, CONFIG.REVIVE_EFFECT_COLOR);
  spawnParticleBurst(
    top.x,
    top.y,
    top.width,
    CONFIG.BLOCK_HEIGHT,
    top.colorIndex,
    CONFIG.REVIVE_PARTICLE_COUNT,
    false
  );
  spawnFloatText(
    top.x + top.width * 0.5,
    top.y - 12,
    CONFIG.TEXT_REVIVED,
    CONFIG.TEXT_GOLD_COLOR
  );
  AUDIO.playPerfectDrop(1);
}

function requestReviveWithAd() {
  if (state.mode !== GAME_MODE.GAME_OVER || state.hasRevivedThisRun || state.isRequestingAd) {
    return;
  }

  state.isRequestingAd = true;
  state.pressedBtnId = '';
  state.adUnavailableUntilMs = 0;
  INPUT.tapPending = false;
  AUDIO.suspend();

  YT.requestRewardedAd(CONFIG.REVIVE_PLACEMENT_ID).then(function (rewarded) {
    state.isRequestingAd = false;
    AUDIO.resumeIfEnabled();
    if (rewarded && state.mode === GAME_MODE.GAME_OVER && !state.hasRevivedThisRun) {
      state.lastAdTimestamp = Date.now();
      state.runsSinceLastAd = 0;
      reviveCurrentRun();
    } else if (state.mode === GAME_MODE.GAME_OVER) {
      state.adUnavailableUntilMs = performance.now() + CONFIG.REVIVE_UNAVAILABLE_MS;
    }
  }).catch(function () {
    state.isRequestingAd = false;
    AUDIO.resumeIfEnabled();
    if (state.mode === GAME_MODE.GAME_OVER) {
      state.adUnavailableUntilMs = performance.now() + CONFIG.REVIVE_UNAVAILABLE_MS;
    }
  });
}

function handleRetryWithInterstitial() {
  if (state.isRequestingAd) {
    return;
  }

  state.runsSinceLastAd += 1;
  state.totalSessionRuns += 1;

  const nowEpoch = Date.now();
  const isEligible = state.totalSessionRuns > CONFIG.interstitialGraceRuns &&
    state.runsSinceLastAd >= CONFIG.interstitialMinRuns &&
    (nowEpoch - state.lastAdTimestamp) >= CONFIG.interstitialCooldownMs;

  if (!isEligible) {
    startGame();
    return;
  }

  state.isRequestingAd = true;
  state.pressedBtnId = '';
  INPUT.tapPending = false;
  AUDIO.suspend();

  function finishRetryAfterAd() {
    state.runsSinceLastAd = 0;
    state.lastAdTimestamp = Date.now();
    state.isRequestingAd = false;
    AUDIO.resumeIfEnabled();
    startGame();
  }

  YT.requestInterstitialAd(CONFIG.INTERSTITIAL_PLACEMENT_ID)
    .then(finishRetryAfterAd)
    .catch(finishRetryAfterAd);
}

function triggerGameOver(nowMs) {
  state.mode = GAME_MODE.GAME_OVER;
  state.pressedBtnId = '';
  state.activeBlock.active = false;
  state.surgeRemaining = 0;
  state.surgeTimer = 0;
  state.trailCount = 0;
  state.gameOverTimestamp = nowMs;
  state.combo = 0;
  state.manualPerfectStreak = 0;
  state.comboText = '';

  triggerShake(CONFIG.SHAKE_DURATION, CONFIG.SHAKE_INTENSITY);
  state.slowMoElapsed = 0;
  state.timeScale = CONFIG.SLOWMO_SCALE;

  if (state.score > state.bestScore) {
    state.bestScore = state.score;
    state.isNewBest = true;
  }
  if (state.blocksPlaced > state.bestTowerBlocks) {
    state.bestTowerBlocks = state.blocksPlaced;
  }

  recordRunInLeaderboard(state.score);
  syncBestCachedStrings();
  state.gameOverScoreText = CONFIG.GAMEOVER_SCORE_PREFIX + state.score;

  YT.saveData(state.bestScore, state.bestTowerBlocks, state.topRuns);
  YT.sendScore(state.score);
  AUDIO.playGameOver();
}

function applyPerfectDropPlacement(baseX, baseWidth, y, colorIndex, isSurge) {
  let placedX = baseX;
  let placedWidth = baseWidth;

  state.combo += 1;
  state.score += CONFIG.PERFECT_SCORE;

  let widened = false;
  if (state.combo % CONFIG.COMBO_WIDEN_INTERVAL === 0 && placedWidth < CONFIG.BASE_WIDTH) {
    const targetWidth = Math.min(CONFIG.BASE_WIDTH, placedWidth + CONFIG.COMBO_WIDEN_AMOUNT);
    const gain = targetWidth - placedWidth;
    placedWidth = targetWidth;
    placedX -= gain * 0.5;
    if (placedX < 0) {
      placedX = 0;
    } else if (placedX + placedWidth > CONFIG.LOGICAL_WIDTH) {
      placedX = CONFIG.LOGICAL_WIDTH - placedWidth;
    }
    widened = true;
  }

  pushTowerBlock(placedX, y, placedWidth, colorIndex, true, isSurge);
  state.blocksPlaced += 1;
  state.scoreText = String(state.score);
  state.comboText = state.combo >= 2 ? ('STREAK x' + state.combo) : '';
  updateRecordsAfterDrop();

  spawnEffect(placedX, y, placedWidth, CONFIG.EFFECT_PERFECT_COLOR);
  const burstCount = CONFIG.PARTICLE_BURST_COUNT + (widened ? CONFIG.PARTICLE_WIDEN_EXTRA : 0);
  spawnParticleBurst(placedX, y, placedWidth, CONFIG.BLOCK_HEIGHT, colorIndex, burstCount, widened);

  const centerX = placedX + placedWidth * 0.5;
  if (!isSurge) {
    spawnFloatText(
      centerX,
      y - 10,
      getPerfectComboText(state.combo),
      CONFIG.TEXT_GOLD_COLOR
    );
  } else {
    triggerShake(CONFIG.SURGE_SHAKE_DURATION, CONFIG.SURGE_SHAKE_INTENSITY);
  }
  if (widened) {
    spawnFloatText(centerX, y + 8, CONFIG.TEXT_WIDEN, CONFIG.TEXT_ACCENT_COLOR);
  }

  AUDIO.playPerfectDrop(state.combo);
  updateCameraTarget();
}

function executeSurgeBlockStep() {
  if (state.surgeRemaining <= 0 || state.mode !== GAME_MODE.PLAYING) {
    state.surgeRemaining = 0;
    return;
  }

  const top = getTopTowerBlock();
  const nextIndex = state.blocksPlaced + 1;
  const colorIndex = nextIndex % CONFIG.PALETTE_SIZE;
  const nextY = top.y - CONFIG.BLOCK_HEIGHT;

  applyPerfectDropPlacement(top.x, top.width, nextY, colorIndex, true);
  state.surgeRemaining -= 1;

  if (state.surgeRemaining > 0) {
    state.surgeTimer = CONFIG.SURGE_STEP_INTERVAL;
  } else {
    spawnNextActiveBlock();
  }
}

function placeActiveBlock(nowMs) {
  const active = state.activeBlock;
  if (!active.active || state.surgeRemaining > 0) {
    return;
  }

  if (!state.onboardingDismissed) {
    state.onboardingDismissed = true;
  }

  const top = getTopTowerBlock();
  const offset = active.x - top.x;
  const absOffset = Math.abs(offset);

  if (absOffset <= CONFIG.PERFECT_TOLERANCE) {
    applyPerfectDropPlacement(top.x, top.width, active.y, active.colorIndex, false);
    state.manualPerfectStreak += 1;

    if (state.manualPerfectStreak >= CONFIG.SURGE_TRIGGER_COMBO) {
      state.manualPerfectStreak = 0;
      state.surgeRemaining = CONFIG.SURGE_AUTO_BLOCKS;
      state.surgeTimer = CONFIG.SURGE_FIRST_DELAY;
      state.activeBlock.active = false;
      state.trailCount = 0;
      const latestTop = getTopTowerBlock();
      spawnFloatText(
        latestTop.x + latestTop.width * 0.5,
        latestTop.y - 28,
        CONFIG.TEXT_SURGE,
        CONFIG.TEXT_ACCENT_COLOR
      );
      return;
    }

    spawnNextActiveBlock();
    return;
  }

  const overlapLeft = Math.max(active.x, top.x);
  const overlapRight = Math.min(active.x + active.width, top.x + top.width);
  const overlapWidth = overlapRight - overlapLeft;

  if (overlapWidth <= 0) {
    const missDir = (active.x + active.width * 0.5) < (top.x + top.width * 0.5) ? -1 : 1;
    spawnFallingPiece(
      active.x,
      active.y,
      active.width,
      active.colorIndex,
      missDir,
      CONFIG.GAME_OVER_MISS_DRIFT,
      CONFIG.GAME_OVER_MISS_VY,
      CONFIG.GAME_OVER_MISS_SPIN
    );
    triggerGameOver(nowMs);
    return;
  }

  if (active.x < top.x) {
    const overhangWidth = top.x - active.x;
    spawnFallingPiece(
      active.x,
      active.y,
      overhangWidth,
      active.colorIndex,
      -1,
      CONFIG.FALL_DRIFT_SPEED,
      CONFIG.FALL_INITIAL_VY,
      CONFIG.FALL_ROTATE_SPEED
    );
  } else if (active.x + active.width > top.x + top.width) {
    const overhangX = top.x + top.width;
    const overhangWidth = (active.x + active.width) - overhangX;
    spawnFallingPiece(
      overhangX,
      active.y,
      overhangWidth,
      active.colorIndex,
      1,
      CONFIG.FALL_DRIFT_SPEED,
      CONFIG.FALL_INITIAL_VY,
      CONFIG.FALL_ROTATE_SPEED
    );
  }

  pushTowerBlock(overlapLeft, active.y, overlapWidth, active.colorIndex, true, false);
  state.blocksPlaced += 1;
  state.combo = 0;
  state.manualPerfectStreak = 0;
  state.comboText = '';
  state.score += CONFIG.NORMAL_SCORE;
  state.scoreText = String(state.score);
  updateRecordsAfterDrop();

  AUDIO.playNormalDrop();
  updateCameraTarget();
  spawnNextActiveBlock();
}

function handleTap(nowMs) {
  if (state.mode === GAME_MODE.PLAYING) {
    placeActiveBlock(nowMs);
  }
}

function recordActiveTrailSample(x, y, width) {
  for (let i = CONFIG.ACTIVE_TRAIL_COUNT - 1; i > 0; i--) {
    state.trailX[i] = state.trailX[i - 1];
    state.trailY[i] = state.trailY[i - 1];
    state.trailW[i] = state.trailW[i - 1];
  }
  state.trailX[0] = x;
  state.trailY[0] = y;
  state.trailW[0] = width;
  if (state.trailCount < CONFIG.ACTIVE_TRAIL_COUNT) {
    state.trailCount += 1;
  }
}

function updateActiveBlock(dt) {
  const active = state.activeBlock;
  if (!active.active || dt <= 0) {
    return;
  }
  if (state.justSpawnedActive) {
    state.justSpawnedActive = false;
    return;
  }

  recordActiveTrailSample(active.x, active.y, active.width);

  const maxX = CONFIG.LOGICAL_WIDTH - active.width;
  if (maxX <= 0) {
    active.x = 0;
    return;
  }

  active.x += active.dir * active.speed * dt;

  if (active.x >= maxX) {
    active.x = maxX - (active.x - maxX);
    if (active.x < 0) {
      active.x = 0;
    }
    active.dir = -1;
  } else if (active.x <= 0) {
    active.x = active.x === 0 ? 0 : -active.x;
    if (active.x > maxX) {
      active.x = maxX;
    }
    active.dir = 1;
  }
}

function updateParallaxClouds(dt) {
  const margin = 40;
  for (let i = 0; i < CONFIG.PARALLAX_CLOUD_COUNT; i++) {
    const cloud = state.cloudPool[i];
    cloud.x += cloud.speed * dt;
    if (cloud.x > CONFIG.LOGICAL_WIDTH + margin) {
      cloud.x = -cloud.width - margin;
    }
  }
}

function updateTowerSquash(dt) {
  const visibleCount = Math.min(state.towerCount, CONFIG.TOWER_POOL_SIZE);
  let idx = state.towerHead;
  const checkCount = Math.min(visibleCount, 10);
  for (let i = 0; i < checkCount; i++) {
    const block = state.towerPool[idx];
    if (block.squashElapsed < CONFIG.LAND_SQUASH_DURATION) {
      block.squashElapsed = Math.min(CONFIG.LAND_SQUASH_DURATION, block.squashElapsed + dt);
    }
    if (block.surgeElapsed < CONFIG.SURGE_POP_DURATION) {
      block.surgeElapsed = Math.min(CONFIG.SURGE_POP_DURATION, block.surgeElapsed + dt);
    }
    idx = (idx - 1 + CONFIG.TOWER_POOL_SIZE) % CONFIG.TOWER_POOL_SIZE;
  }
}

function updateFallingPieces(dt) {
  for (let i = 0; i < CONFIG.FALLING_POOL_SIZE; i++) {
    const p = state.fallingPool[i];
    if (!p.active) {
      continue;
    }
    p.vy += CONFIG.FALL_GRAVITY * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.rotation += p.vr * dt;
    p.alpha -= CONFIG.FALL_FADE_RATE * dt;
    if (p.alpha <= 0 || p.y - camera.y > CONFIG.LOGICAL_HEIGHT + 120) {
      p.active = false;
    }
  }
}

function updateEffects(dt) {
  for (let i = 0; i < CONFIG.EFFECT_POOL_SIZE; i++) {
    const fx = state.effectPool[i];
    if (!fx.active) {
      continue;
    }
    fx.elapsed += dt;
    if (fx.elapsed >= fx.duration) {
      fx.active = false;
    }
  }
}

function updateParticles(dt) {
  const drag = Math.exp(-CONFIG.PARTICLE_DRAG * dt);
  for (let i = 0; i < CONFIG.PARTICLE_POOL_SIZE; i++) {
    const pt = state.particlePool[i];
    if (!pt.active) {
      continue;
    }
    pt.elapsed += dt;
    if (pt.elapsed >= pt.duration) {
      pt.active = false;
      continue;
    }
    pt.vx *= drag;
    pt.vy = pt.vy * drag + CONFIG.PARTICLE_GRAVITY * dt;
    pt.x += pt.vx * dt;
    pt.y += pt.vy * dt;
  }
}

function updateFloatTexts(dt) {
  for (let i = 0; i < CONFIG.FLOAT_TEXT_POOL_SIZE; i++) {
    const ft = state.floatTextPool[i];
    if (!ft.active) {
      continue;
    }
    ft.elapsed += dt;
    ft.y -= CONFIG.FLOAT_TEXT_RISE_SPEED * dt;
    if (ft.elapsed >= ft.duration) {
      ft.active = false;
    }
  }
}

function getAmbientScoreProgress() {
  return Math.min(1, Math.max(0, state.score / CONFIG.AMBIENT_MAX_SCORE));
}

function getAmbientActiveCount() {
  const progress = getAmbientScoreProgress();
  return Math.round(
    CONFIG.AMBIENT_BASE_COUNT +
    progress * (CONFIG.AMBIENT_POOL_SIZE - CONFIG.AMBIENT_BASE_COUNT)
  );
}

function updateAmbientParticles(dt) {
  const progress = getAmbientScoreProgress();
  const minSpeed = CONFIG.AMBIENT_MIN_SPEED_LOW +
    progress * (CONFIG.AMBIENT_MIN_SPEED_HIGH - CONFIG.AMBIENT_MIN_SPEED_LOW);
  const maxSpeed = CONFIG.AMBIENT_MAX_SPEED_LOW +
    progress * (CONFIG.AMBIENT_MAX_SPEED_HIGH - CONFIG.AMBIENT_MAX_SPEED_LOW);

  const cameraDeltaY = camera.y - state.lastAmbientCameraY;
  state.lastAmbientCameraY = camera.y;
  const parallaxDy = -cameraDeltaY * CONFIG.AMBIENT_PARALLAX_FACTOR;

  const activeCount = getAmbientActiveCount();
  for (let i = 0; i < activeCount; i++) {
    const p = state.ambientPool[i];
    const riseSpeed = minSpeed + p.speedNorm * (maxSpeed - minSpeed);
    p.y += -(riseSpeed * dt) + parallaxDy;

    if (p.y < -p.size) {
      p.y = CONFIG.LOGICAL_HEIGHT + p.size + Math.random() * 8;
      p.x = Math.random() * CONFIG.LOGICAL_WIDTH;
    } else if (p.y > CONFIG.LOGICAL_HEIGHT + 16) {
      p.y = -p.size;
      p.x = Math.random() * CONFIG.LOGICAL_WIDTH;
    }
  }
}

function updateShakeAndSlowMo(realDt) {
  if (state.shakeElapsed < state.shakeDuration) {
    state.shakeElapsed += realDt;
    if (state.shakeElapsed >= state.shakeDuration) {
      state.shakeElapsed = state.shakeDuration;
      state.shakeOffsetX = 0;
      state.shakeOffsetY = 0;
    } else {
      const remaining = 1 - (state.shakeElapsed / state.shakeDuration);
      const mag = state.shakeIntensity * remaining * remaining;
      state.shakeOffsetX = (Math.random() * 2 - 1) * mag;
      state.shakeOffsetY = (Math.random() * 2 - 1) * mag;
    }
  }

  if (state.slowMoElapsed < CONFIG.SLOWMO_DURATION) {
    state.slowMoElapsed += realDt;
    if (state.slowMoElapsed >= CONFIG.SLOWMO_DURATION) {
      state.slowMoElapsed = CONFIG.SLOWMO_DURATION;
      state.timeScale = 1.0;
    } else {
      const t = state.slowMoElapsed / CONFIG.SLOWMO_DURATION;
      const ease = t * t;
      state.timeScale = CONFIG.SLOWMO_SCALE + (1.0 - CONFIG.SLOWMO_SCALE) * ease;
    }
  } else {
    state.timeScale = 1.0;
  }
}

function updateGame(realDt, nowMs) {
  state.elapsedTime += realDt;

  if (INPUT.tapPending) {
    INPUT.tapPending = false;
    handleTap(nowMs);
  }

  updateShakeAndSlowMo(realDt);
  const simDt = realDt * state.timeScale;

  if (state.mode === GAME_MODE.PLAYING) {
    if (state.surgeRemaining > 0) {
      state.surgeTimer -= simDt;
      if (state.surgeTimer <= 0) {
        executeSurgeBlockStep();
      }
    } else {
      updateActiveBlock(simDt);
    }
  }

  // Altitude zone progression: climb through zones 0..5, then gently cycle cosmic zones 3..5
  const rawZonePos = state.blocksPlaced / CONFIG.BG_PALETTE_INTERVAL;
  const maxZone = CONFIG.BG_ZONES.length - 1;
  const targetBgPos = rawZonePos <= maxZone
    ? rawZonePos
    : 3 + ((rawZonePos - 3) % (CONFIG.BG_ZONES.length - 3));
  const bgAlpha = 1 - Math.exp(-CONFIG.BG_LERP_SPEED * realDt);
  state.bgPalettePos += (targetBgPos - state.bgPalettePos) * bgAlpha;

  if (state.newBestBannerElapsed < CONFIG.NEW_BEST_BANNER_DURATION) {
    state.newBestBannerElapsed = Math.min(
      CONFIG.NEW_BEST_BANNER_DURATION,
      state.newBestBannerElapsed + realDt
    );
  }

  if ((state.onboardingDismissed || state.bestScore > 0) && state.onboardingAlpha > 0) {
    state.onboardingAlpha = Math.max(
      0,
      state.onboardingAlpha - realDt / CONFIG.ONBOARDING_FADE_DURATION
    );
  }

  updateParallaxClouds(simDt);
  updateTowerSquash(simDt);
  updateFallingPieces(simDt);
  updateEffects(simDt);
  updateParticles(simDt);
  updateFloatTexts(simDt);
}

// ==========================================================================
// CAMERA
// ==========================================================================

const camera = {
  y: 0,
  targetY: 0
};

function resetCameraToBase() {
  camera.y = 0;
  camera.targetY = 0;
}

function updateCameraTarget() {
  const top = getTopTowerBlock();
  const desiredScreenY = CONFIG.LOGICAL_HEIGHT * CONFIG.CAMERA_TARGET_Y_RATIO;
  camera.targetY = Math.min(0, top.y - desiredScreenY);
}

function updateCamera(dt) {
  const alpha = 1 - Math.exp(-CONFIG.CAMERA_LERP_SPEED * dt);
  camera.y += (camera.targetY - camera.y) * alpha;
  if (Math.abs(camera.targetY - camera.y) < 0.05) {
    camera.y = camera.targetY;
  }
}

// ==========================================================================
// RENDER
// ==========================================================================

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d', { alpha: false });

const renderCache = {
  scaleX: 1,
  scaleY: 1,
  lastDpr: 0,
  bgGradients: new Array(CONFIG.BG_ZONES.length)
};

function handleResize() {
  const docEl = document.documentElement;
  const vw = (docEl && docEl.clientWidth) || window.innerWidth || CONFIG.LOGICAL_WIDTH;
  const vh = (docEl && docEl.clientHeight) || window.innerHeight || CONFIG.LOGICAL_HEIGHT;
  const dpr = Math.min(window.devicePixelRatio || 1, CONFIG.MAX_DPR);

  const fitScale = Math.min(vw / CONFIG.LOGICAL_WIDTH, vh / CONFIG.LOGICAL_HEIGHT);
  let cssWidth = Math.max(1, Math.round(CONFIG.LOGICAL_WIDTH * fitScale));
  let cssHeight = Math.max(1, Math.round(CONFIG.LOGICAL_HEIGHT * fitScale));
  if (cssWidth > vw) {
    cssWidth = vw;
  }
  if (cssHeight > vh) {
    cssHeight = vh;
  }

  canvas.style.width = cssWidth + 'px';
  canvas.style.height = cssHeight + 'px';

  canvas.width = Math.max(1, Math.round(cssWidth * dpr));
  canvas.height = Math.max(1, Math.round(cssHeight * dpr));

  renderCache.scaleX = canvas.width / CONFIG.LOGICAL_WIDTH;
  renderCache.scaleY = canvas.height / CONFIG.LOGICAL_HEIGHT;
  renderCache.lastDpr = dpr;

  if (state.isPaused && YT.firstFrameSent) {
    render(performance.now());
  }
}

function initRender() {
  handleResize();
  window.addEventListener('resize', handleResize);

  for (let i = 0; i < CONFIG.BG_ZONES.length; i++) {
    const stops = CONFIG.BG_ZONES[i];
    const grad = ctx.createLinearGradient(0, 0, 0, CONFIG.LOGICAL_HEIGHT);
    grad.addColorStop(0.0, stops[0]);
    grad.addColorStop(0.38, stops[1]);
    grad.addColorStop(0.72, stops[2]);
    grad.addColorStop(1.0, stops[3]);
    renderCache.bgGradients[i] = grad;
  }
}

function traceRoundedRect(x, y, width, height, radius) {
  const r = Math.max(0, Math.min(radius, width * 0.5, height * 0.5));
  ctx.beginPath();
  if (r <= 0.05) {
    ctx.rect(x, y, width, height);
    return;
  }
  const right = x + width;
  const bottom = y + height;
  ctx.moveTo(x + r, y);
  ctx.lineTo(right - r, y);
  ctx.quadraticCurveTo(right, y, right, y + r);
  ctx.lineTo(right, bottom - r);
  ctx.quadraticCurveTo(right, bottom, right - r, bottom);
  ctx.lineTo(x + r, bottom);
  ctx.quadraticCurveTo(x, bottom, x, bottom - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawRoundedBlock(x, screenY, width, height, colorIndex, drawShadow) {
  if (width <= 0 || height <= 0) {
    return;
  }

  const r = Math.min(CONFIG.BLOCK_RADIUS, width * 0.5, height * 0.5);

  if (drawShadow) {
    ctx.fillStyle = CONFIG.BLOCK_SHADOW_COLOR;
    traceRoundedRect(x, screenY + CONFIG.BLOCK_SHADOW_OFFSET_Y, width, height, r);
    ctx.fill();
  }

  ctx.save();
  traceRoundedRect(x, screenY, width, height, r);
  ctx.clip();

  ctx.fillStyle = PALETTE_MAIN[colorIndex];
  ctx.fillRect(x, screenY, width, height);

  const bevel = Math.min(CONFIG.BLOCK_BEVEL_HEIGHT, height * 0.25);
  ctx.fillStyle = PALETTE_TOP[colorIndex];
  ctx.fillRect(x, screenY, width, bevel);

  // Subtle top-edge glossy inner highlight bevel
  ctx.fillStyle = CONFIG.BLOCK_INNER_HIGHLIGHT_COLOR;
  ctx.fillRect(x, screenY + 0.5, width, CONFIG.BLOCK_INNER_HIGHLIGHT_HEIGHT);

  ctx.fillStyle = PALETTE_BOTTOM[colorIndex];
  ctx.fillRect(x, screenY + height - bevel, width, bevel);

  ctx.restore();

  if (width > 4) {
    ctx.strokeStyle = CONFIG.BLOCK_RIM_COLOR;
    ctx.lineWidth = 1;
    traceRoundedRect(x + 0.5, screenY + 0.5, Math.max(0, width - 1), Math.max(0, height - 1), r);
    ctx.stroke();
  }
}

function renderDynamicBackground() {
  const total = CONFIG.BG_ZONES.length;
  const clampedPos = Math.max(0, state.bgPalettePos);
  const idxA = Math.floor(clampedPos) % total;
  const idxB = idxA < total - 1 ? idxA + 1 : 3;
  const blend = clampedPos - Math.floor(clampedPos);

  ctx.globalAlpha = 1;
  ctx.fillStyle = renderCache.bgGradients[idxA];
  ctx.fillRect(0, 0, CONFIG.LOGICAL_WIDTH, CONFIG.LOGICAL_HEIGHT);

  if (blend > 0.002) {
    ctx.globalAlpha = blend;
    ctx.fillStyle = renderCache.bgGradients[idxB];
    ctx.fillRect(0, 0, CONFIG.LOGICAL_WIDTH, CONFIG.LOGICAL_HEIGHT);
    ctx.globalAlpha = 1;
  }
}

function renderParallaxStars() {
  const h = CONFIG.LOGICAL_HEIGHT;
  const w = CONFIG.LOGICAL_WIDTH;
  const scrollOffset = -camera.y * CONFIG.PARALLAX_STAR_SCROLL;
  // Fade stars/motes in gently from warm sunset horizon into twilight/cosmic sky
  const altitudeFactor = Math.min(1, 0.28 + state.bgPalettePos * 0.36);

  for (let i = 0; i < CONFIG.PARALLAX_STAR_COUNT; i++) {
    const st = state.starPool[i];
    const twinkle = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(state.elapsedTime * st.twinkleSpeed + st.phase));
    const sy = ((st.y + scrollOffset) % h + h) % h;
    let sx = st.x;
    if (st.isMote) {
      sx = ((sx + Math.sin(state.elapsedTime * 0.55 + st.driftPhase) * CONFIG.PARALLAX_MOTE_DRIFT_SPEED) % w + w) % w;
    }

    ctx.globalAlpha = twinkle * altitudeFactor;
    ctx.fillStyle = st.isMote ? CONFIG.PARALLAX_MOTE_COLOR : CONFIG.PARALLAX_STAR_COLOR;
    ctx.beginPath();
    ctx.arc(sx, sy, st.size * 0.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function renderParallaxHorizonAndClouds() {
  const hillShift = -camera.y * CONFIG.PARALLAX_HILL_SCROLL;
  if (hillShift < 260) {
    // Far geometric ridge
    ctx.fillStyle = CONFIG.PARALLAX_HILL_FAR_COLOR;
    ctx.beginPath();
    ctx.moveTo(0, CONFIG.LOGICAL_HEIGHT + 20);
    ctx.lineTo(0, 520 + hillShift);
    ctx.quadraticCurveTo(95, 474 + hillShift, 195, 514 + hillShift);
    ctx.quadraticCurveTo(285, 548 + hillShift, CONFIG.LOGICAL_WIDTH, 492 + hillShift);
    ctx.lineTo(CONFIG.LOGICAL_WIDTH, CONFIG.LOGICAL_HEIGHT + 20);
    ctx.closePath();
    ctx.fill();

    // Near geometric hill silhouette
    ctx.fillStyle = CONFIG.PARALLAX_HILL_NEAR_COLOR;
    ctx.beginPath();
    ctx.moveTo(0, CONFIG.LOGICAL_HEIGHT + 20);
    ctx.lineTo(0, 560 + hillShift * 1.15);
    ctx.quadraticCurveTo(110, 530 + hillShift * 1.15, 220, 565 + hillShift * 1.15);
    ctx.quadraticCurveTo(300, 588 + hillShift * 1.15, CONFIG.LOGICAL_WIDTH, 544 + hillShift * 1.15);
    ctx.lineTo(CONFIG.LOGICAL_WIDTH, CONFIG.LOGICAL_HEIGHT + 20);
    ctx.closePath();
    ctx.fill();
  }

  const cloudShift = -camera.y * CONFIG.PARALLAX_CLOUD_SCROLL;
  ctx.fillStyle = CONFIG.PARALLAX_CLOUD_COLOR;
  for (let i = 0; i < CONFIG.PARALLAX_CLOUD_COUNT; i++) {
    const c = state.cloudPool[i];
    const cy = c.y + cloudShift;
    if (cy < -40 || cy > CONFIG.LOGICAL_HEIGHT + 40) {
      continue;
    }
    traceRoundedRect(c.x, cy, c.width, c.height, c.height * 0.5);
    ctx.fill();
  }
}

function renderBackgroundGridAndGuides() {
  const spacing = CONFIG.BG_GRID_SPACING;
  const firstWorldY = Math.floor(camera.y / spacing) * spacing;
  const endWorldY = camera.y + CONFIG.LOGICAL_HEIGHT;

  ctx.fillStyle = CONFIG.BG_GRID_COLOR;
  for (let wy = firstWorldY; wy <= endWorldY; wy += spacing) {
    const sy = wy - camera.y;
    ctx.fillRect(0, sy, CONFIG.LOGICAL_WIDTH, 1);
  }

  // Faint vertical alignment guides matching base block's left and right edges
  const baseLeftX = (CONFIG.LOGICAL_WIDTH - CONFIG.BASE_WIDTH) * 0.5;
  const baseRightX = baseLeftX + CONFIG.BASE_WIDTH;
  ctx.fillStyle = CONFIG.GUIDE_LINE_COLOR;
  ctx.fillRect(baseLeftX, 0, CONFIG.GUIDE_LINE_WIDTH, CONFIG.LOGICAL_HEIGHT);
  ctx.fillRect(baseRightX - CONFIG.GUIDE_LINE_WIDTH, 0, CONFIG.GUIDE_LINE_WIDTH, CONFIG.LOGICAL_HEIGHT);
}

function renderBasePlinth() {
  const plinthWorldY = CONFIG.LOGICAL_HEIGHT - CONFIG.BASE_BOTTOM_MARGIN;
  const plinthScreenY = plinthWorldY - camera.y;
  if (plinthScreenY >= CONFIG.LOGICAL_HEIGHT) {
    return;
  }

  ctx.fillStyle = CONFIG.PLINTH_COLOR;
  ctx.fillRect(0, plinthScreenY, CONFIG.LOGICAL_WIDTH, CONFIG.BASE_BOTTOM_MARGIN);
  ctx.fillStyle = CONFIG.PLINTH_HIGHLIGHT_COLOR;
  ctx.fillRect(0, plinthScreenY, CONFIG.LOGICAL_WIDTH, 2);
}

function renderBestTargetLine() {
  if (!state.hasBestTargetLine) {
    return;
  }

  const screenY = state.targetBestLineY - camera.y;
  if (screenY < -28 || screenY > CONFIG.LOGICAL_HEIGHT + 28) {
    return;
  }

  const passed = state.blocksPlaced >= state.runStartBestBlocks;
  const lineColor = passed ? CONFIG.BEST_LINE_PASSED_COLOR : CONFIG.BEST_LINE_COLOR;
  const glowColor = passed ? CONFIG.BEST_LINE_PASSED_GLOW_COLOR : CONFIG.BEST_LINE_GLOW_COLOR;

  // Outer laser glow stroke
  ctx.setLineDash(CONFIG.BEST_LINE_DASH);
  ctx.strokeStyle = glowColor;
  ctx.lineWidth = CONFIG.BEST_LINE_GLOW_WIDTH;
  ctx.beginPath();
  ctx.moveTo(0, screenY);
  ctx.lineTo(CONFIG.LOGICAL_WIDTH, screenY);
  ctx.stroke();

  // Sharp laser core stroke
  ctx.strokeStyle = lineColor;
  ctx.lineWidth = CONFIG.BEST_LINE_WIDTH;
  ctx.beginPath();
  ctx.moveTo(0, screenY);
  ctx.lineTo(CONFIG.LOGICAL_WIDTH, screenY);
  ctx.stroke();
  ctx.setLineDash(CONFIG.EMPTY_DASH);

  // Clean rounded pill tag ("BEST <score>") anchored on the right side
  const pillW = state.targetBestTagWidth;
  const pillH = CONFIG.BEST_PILL_HEIGHT;
  const pillX = CONFIG.LOGICAL_WIDTH - CONFIG.BEST_PILL_RIGHT_MARGIN - pillW;
  const pillY = screenY - pillH * 0.5;

  ctx.fillStyle = CONFIG.BEST_PILL_BG_COLOR;
  traceRoundedRect(pillX, pillY, pillW, pillH, CONFIG.BEST_PILL_RADIUS);
  ctx.fill();

  ctx.strokeStyle = lineColor;
  ctx.lineWidth = 1.25;
  traceRoundedRect(pillX, pillY, pillW, pillH, CONFIG.BEST_PILL_RADIUS);
  ctx.stroke();

  ctx.font = CONFIG.FONT_BEST_LINE;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = lineColor;
  ctx.fillText(state.targetBestTagText, pillX + pillW * 0.5, screenY + 0.5);
}

function renderComboAura() {
  if (state.mode !== GAME_MODE.PLAYING || state.combo < CONFIG.COMBO_AURA_THRESHOLD) {
    return;
  }

  const top = getTopTowerBlock();
  const screenY = top.y - camera.y;
  const streakFrac = Math.min(
    1,
    (state.combo - CONFIG.COMBO_AURA_THRESHOLD + 1) / CONFIG.COMBO_AURA_MAX_STEPS
  );
  const pulse = 0.5 + 0.5 * Math.sin(state.elapsedTime * CONFIG.COMBO_AURA_PULSE_SPEED);
  const pad = CONFIG.COMBO_AURA_BASE_PAD +
    (CONFIG.COMBO_AURA_EXTRA_PAD * streakFrac) * (0.65 + 0.35 * pulse);

  // Outer golden aura
  ctx.globalAlpha = (0.14 + 0.16 * streakFrac) * (0.7 + 0.3 * pulse);
  ctx.strokeStyle = CONFIG.COMBO_AURA_OUTER_COLOR;
  ctx.lineWidth = 3 + 2 * streakFrac;
  traceRoundedRect(
    top.x - pad,
    screenY - pad * 0.7,
    top.width + pad * 2,
    top.height + pad * 1.4,
    CONFIG.BLOCK_RADIUS + pad * 0.6
  );
  ctx.stroke();

  // Inner warm white aura
  const innerPad = pad * 0.45;
  ctx.globalAlpha = (0.22 + 0.24 * streakFrac) * (0.75 + 0.25 * pulse);
  ctx.strokeStyle = CONFIG.COMBO_AURA_INNER_COLOR;
  ctx.lineWidth = 1.6;
  traceRoundedRect(
    top.x - innerPad,
    screenY - innerPad * 0.7,
    top.width + innerPad * 2,
    top.height + innerPad * 1.4,
    CONFIG.BLOCK_RADIUS + innerPad * 0.6
  );
  ctx.stroke();

  ctx.globalAlpha = 1;
}

function renderTower() {
  const visibleCount = Math.min(state.towerCount, CONFIG.TOWER_POOL_SIZE);
  let idx = (state.towerHead - visibleCount + 1 + CONFIG.TOWER_POOL_SIZE) % CONFIG.TOWER_POOL_SIZE;

  for (let i = 0; i < visibleCount; i++) {
    const block = state.towerPool[idx];
    const screenY = block.y - camera.y;
    if (screenY + block.height >= -6 && screenY <= CONFIG.LOGICAL_HEIGHT + 6) {
      let drawH = block.height;
      let drawY = screenY;
      let blockAlpha = 1;

      if (block.squashElapsed < CONFIG.LAND_SQUASH_DURATION) {
        const t = block.squashElapsed / CONFIG.LAND_SQUASH_DURATION;
        const ease = 1 - (1 - t) * (1 - t);
        const scaleY = CONFIG.LAND_SQUASH_START + (1 - CONFIG.LAND_SQUASH_START) * ease;
        drawH = block.height * scaleY;
        drawY = screenY + (block.height - drawH);
      }

      if (block.surgeElapsed < CONFIG.SURGE_POP_DURATION) {
        const st = block.surgeElapsed / CONFIG.SURGE_POP_DURATION;
        const sEase = 1 - (1 - st) * (1 - st);
        drawY -= (1 - sEase) * CONFIG.SURGE_DROP_OFFSET_Y;
        blockAlpha = 0.35 + 0.65 * sEase;
      }

      if (blockAlpha < 1) {
        ctx.globalAlpha = blockAlpha;
      }
      drawRoundedBlock(block.x, drawY, block.width, drawH, block.colorIndex, true);
      if (blockAlpha < 1) {
        ctx.globalAlpha = 1;
      }
    }
    idx = (idx + 1) % CONFIG.TOWER_POOL_SIZE;
  }

  renderComboAura();
}

function renderActiveBlock() {
  const active = state.activeBlock;
  if (!active.active) {
    return;
  }

  const screenY = active.y - camera.y;
  const r = Math.min(CONFIG.BLOCK_RADIUS, active.width * 0.5, active.height * 0.5);

  // Faint horizontal motion trail
  for (let i = state.trailCount - 1; i >= 0; i--) {
    const frac = 1 - (i + 1) / (CONFIG.ACTIVE_TRAIL_COUNT + 1);
    const ty = state.trailY[i] - camera.y;
    ctx.globalAlpha = CONFIG.ACTIVE_TRAIL_MAX_ALPHA * frac * frac;
    ctx.fillStyle = PALETTE_MAIN[active.colorIndex];
    traceRoundedRect(state.trailX[i], ty, state.trailW[i], active.height, r);
    ctx.fill();
  }

  // Soft outer glow around active block
  const outerPad = CONFIG.ACTIVE_GLOW_OUTER_PAD;
  ctx.globalAlpha = CONFIG.ACTIVE_GLOW_OUTER_ALPHA;
  ctx.fillStyle = PALETTE_TOP[active.colorIndex];
  traceRoundedRect(
    active.x - outerPad,
    screenY - outerPad * 0.65,
    active.width + outerPad * 2,
    active.height + outerPad * 1.3,
    r + outerPad * 0.5
  );
  ctx.fill();

  const innerPad = CONFIG.ACTIVE_GLOW_INNER_PAD;
  ctx.globalAlpha = CONFIG.ACTIVE_GLOW_INNER_ALPHA;
  traceRoundedRect(
    active.x - innerPad,
    screenY - innerPad * 0.65,
    active.width + innerPad * 2,
    active.height + innerPad * 1.3,
    r + innerPad * 0.5
  );
  ctx.fill();
  ctx.globalAlpha = 1;

  drawRoundedBlock(active.x, screenY, active.width, active.height, active.colorIndex, true);

  ctx.strokeStyle = CONFIG.ACTIVE_OUTLINE_COLOR;
  ctx.lineWidth = 1;
  traceRoundedRect(
    active.x + 0.5,
    screenY + 0.5,
    Math.max(0, active.width - 1),
    active.height - 1,
    r
  );
  ctx.stroke();
}

function renderFallingPieces() {
  for (let i = 0; i < CONFIG.FALLING_POOL_SIZE; i++) {
    const p = state.fallingPool[i];
    if (!p.active) {
      continue;
    }

    const screenY = p.y - camera.y;
    const cx = p.x + p.width * 0.5;
    const cy = screenY + p.height * 0.5;

    ctx.save();
    ctx.globalAlpha = Math.max(0, p.alpha);
    ctx.translate(cx, cy);
    ctx.rotate(p.rotation);
    drawRoundedBlock(-p.width * 0.5, -p.height * 0.5, p.width, p.height, p.colorIndex, false);
    ctx.restore();
  }
}

function renderEffects() {
  for (let i = 0; i < CONFIG.EFFECT_POOL_SIZE; i++) {
    const fx = state.effectPool[i];
    if (!fx.active) {
      continue;
    }

    const t = fx.elapsed / fx.duration;
    const easeOut = 1 - (1 - t) * (1 - t);
    const padX = CONFIG.EFFECT_EXPAND_X * easeOut;
    const padY = CONFIG.EFFECT_EXPAND_Y * easeOut;
    const screenY = fx.y - camera.y;
    const w = fx.width + padX;
    const h = fx.height + padY;
    const r = Math.min(CONFIG.BLOCK_RADIUS + 2, w * 0.5, h * 0.5);

    ctx.save();
    ctx.globalAlpha = (1 - t) * 0.92;
    ctx.strokeStyle = fx.color;
    ctx.lineWidth = 2;
    traceRoundedRect(fx.x - padX * 0.5, screenY - padY * 0.5, w, h, r);
    ctx.stroke();
    ctx.restore();
  }
}

function renderParticles() {
  for (let i = 0; i < CONFIG.PARTICLE_POOL_SIZE; i++) {
    const pt = state.particlePool[i];
    if (!pt.active) {
      continue;
    }

    const t = pt.elapsed / pt.duration;
    const screenY = pt.y - camera.y;
    const size = pt.size * (1 - t * 0.6);
    const half = size * 0.5;

    ctx.globalAlpha = (1 - t) * 0.95;
    ctx.fillStyle = pt.color;
    ctx.fillRect(pt.x - half, screenY - half, size, size);
  }
  ctx.globalAlpha = 1;
}

function renderFloatTexts() {
  ctx.font = CONFIG.FONT_FLOAT;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  for (let i = 0; i < CONFIG.FLOAT_TEXT_POOL_SIZE; i++) {
    const ft = state.floatTextPool[i];
    if (!ft.active) {
      continue;
    }

    const t = ft.elapsed / ft.duration;
    const screenY = ft.y - camera.y;

    ctx.globalAlpha = 1 - t * t;
    ctx.fillStyle = CONFIG.TEXT_SHADOW_COLOR;
    ctx.fillText(ft.text, ft.x, screenY + 1.5);
    ctx.fillStyle = ft.color;
    ctx.fillText(ft.text, ft.x, screenY);
  }
  ctx.globalAlpha = 1;
}

function getPulseAlpha() {
  const wave = 0.5 + 0.5 * Math.sin(state.elapsedTime * CONFIG.PULSE_SPEED);
  return CONFIG.PULSE_MIN_ALPHA + wave * (CONFIG.PULSE_MAX_ALPHA - CONFIG.PULSE_MIN_ALPHA);
}

function drawFrostedCard(x, y, width, height, alpha) {
  const r = CONFIG.CARD_RADIUS;

  ctx.globalAlpha = alpha;
  ctx.fillStyle = CONFIG.CARD_SHADOW_COLOR;
  traceRoundedRect(x, y + CONFIG.CARD_SHADOW_OFFSET_Y, width, height, r);
  ctx.fill();

  ctx.save();
  traceRoundedRect(x, y, width, height, r);
  ctx.clip();

  ctx.fillStyle = CONFIG.CARD_BG_COLOR;
  ctx.fillRect(x, y, width, height);

  // Subtle top-edge inner glass rim (avoids hard horizontal cut line across text)
  ctx.fillStyle = CONFIG.CARD_SHEEN_COLOR;
  ctx.fillRect(x, y, width, 2.5);

  ctx.restore();

  ctx.strokeStyle = CONFIG.CARD_BORDER_COLOR;
  ctx.lineWidth = 1.25;
  traceRoundedRect(x + 0.5, y + 0.5, width - 1, height - 1, r);
  ctx.stroke();
}

function drawScreenButton(btnId, x, y, width, height, label, isPrimary, alpha, pulseWave, isPill) {
  const isPressed = (state.pressedBtnId === btnId);
  const pulseScale = (isPrimary && !isPressed) ? (1.0 + 0.02 * pulseWave) : 1.0;
  const pressScale = isPressed ? CONFIG.BTN_PRESS_SCALE : 1.0;
  const scale = pulseScale * pressScale;

  const w = width * scale;
  const h = height * scale;
  const cx = x + width * 0.5;
  const cy = y + height * 0.5;
  const bx = cx - w * 0.5;
  const by = cy - h * 0.5;
  const r = isPill ? (h * 0.5) : (CONFIG.BTN_RADIUS * scale);

  // Subtle shadow
  ctx.globalAlpha = alpha;
  ctx.fillStyle = CONFIG.BTN_SHADOW_COLOR;
  traceRoundedRect(bx, by + CONFIG.BTN_SHADOW_OFFSET_Y, w, h, r);
  ctx.fill();

  if (isPrimary) {
    const glowPad = 2.5 + 2.5 * pulseWave;
    ctx.globalAlpha = alpha * (0.35 + 0.35 * pulseWave);
    ctx.fillStyle = CONFIG.BTN_PRIMARY_GLOW_COLOR;
    traceRoundedRect(bx - glowPad, by - glowPad, w + glowPad * 2, h + glowPad * 2, r + glowPad);
    ctx.fill();

    ctx.globalAlpha = alpha;
    ctx.save();
    traceRoundedRect(bx, by, w, h, r);
    ctx.clip();

    ctx.fillStyle = CONFIG.BTN_PRIMARY_FILL_COLOR;
    ctx.fillRect(bx, by, w, h);

    ctx.fillStyle = CONFIG.BTN_PRIMARY_HIGHLIGHT_COLOR;
    ctx.fillRect(bx, by, w, h * 0.42);
    ctx.restore();

    ctx.font = CONFIG.FONT_PROMPT;
    ctx.fillStyle = CONFIG.BTN_PRIMARY_TEXT_COLOR;
  } else {
    ctx.globalAlpha = alpha;
    ctx.fillStyle = CONFIG.BTN_SECONDARY_FILL_COLOR;
    traceRoundedRect(bx, by, w, h, r);
    ctx.fill();

    ctx.strokeStyle = CONFIG.BTN_SECONDARY_BORDER_COLOR;
    ctx.lineWidth = 1.25;
    traceRoundedRect(bx + 0.5, by + 0.5, Math.max(0, w - 1), Math.max(0, h - 1), r);
    ctx.stroke();

    ctx.font = CONFIG.FONT_BTN_SECONDARY;
    ctx.fillStyle = CONFIG.BTN_SECONDARY_TEXT_COLOR;
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, cx, cy + 0.5);
  ctx.globalAlpha = 1;
}

function drawRevivePillButton(x, y, width, height, label, showPlayIcon, alpha, pulseWave) {
  const isPressed = (state.pressedBtnId === 'go_revive');
  const pulseScale = !isPressed ? (1.0 + 0.02 * pulseWave) : 1.0;
  const pressScale = isPressed ? CONFIG.BTN_PRESS_SCALE : 1.0;
  const scale = pulseScale * pressScale;

  const w = width * scale;
  const h = height * scale;
  const cx = x + width * 0.5;
  const cy = y + height * 0.5;
  const bx = cx - w * 0.5;
  const by = cy - h * 0.5;
  const r = h * 0.5;

  // Shadow
  ctx.globalAlpha = alpha;
  ctx.fillStyle = CONFIG.BTN_SHADOW_COLOR;
  traceRoundedRect(bx, by + CONFIG.BTN_SHADOW_OFFSET_Y, w, h, r);
  ctx.fill();

  // Warm gold outer glow
  const glowPad = 2.5 + 2.5 * pulseWave;
  ctx.globalAlpha = alpha * (0.35 + 0.35 * pulseWave);
  ctx.fillStyle = CONFIG.REVIVE_BTN_GLOW_COLOR;
  traceRoundedRect(bx - glowPad, by - glowPad, w + glowPad * 2, h + glowPad * 2, r + glowPad);
  ctx.fill();

  // Gold/amber pill fill + glossy highlight
  ctx.globalAlpha = alpha;
  ctx.save();
  traceRoundedRect(bx, by, w, h, r);
  ctx.clip();

  ctx.fillStyle = CONFIG.REVIVE_BTN_FILL_COLOR;
  ctx.fillRect(bx, by, w, h);

  ctx.fillStyle = CONFIG.REVIVE_BTN_HIGHLIGHT_COLOR;
  ctx.fillRect(bx, by, w, h * 0.42);
  ctx.restore();

  ctx.strokeStyle = CONFIG.REVIVE_BTN_BORDER_COLOR;
  ctx.lineWidth = 1.25;
  traceRoundedRect(bx + 0.5, by + 0.5, Math.max(0, w - 1), Math.max(0, h - 1), r);
  ctx.stroke();

  ctx.font = CONFIG.FONT_REVIVE_BTN;
  ctx.fillStyle = CONFIG.REVIVE_BTN_TEXT_COLOR;
  ctx.textBaseline = 'middle';

  if (showPlayIcon) {
    // Play-triangle icon positioned cleanly to the left of the label
    const iconSize = 10 * scale;
    const iconX = cx - 86 * scale;
    ctx.beginPath();
    ctx.moveTo(iconX - iconSize * 0.45, cy - iconSize * 0.55);
    ctx.lineTo(iconX + iconSize * 0.65, cy);
    ctx.lineTo(iconX - iconSize * 0.45, cy + iconSize * 0.55);
    ctx.closePath();
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.fillText(label, cx + 8 * scale, cy + 0.5);
  } else {
    ctx.textAlign = 'center';
    ctx.fillText(label, cx, cy + 0.5);
  }

  ctx.globalAlpha = 1;
}

function renderMuteButton() {
  const cx = CONFIG.MUTE_BTN_CENTER_X;
  const cy = CONFIG.MUTE_BTN_CENTER_Y;
  const r = CONFIG.MUTE_BTN_RADIUS;

  ctx.globalAlpha = 1;
  ctx.fillStyle = CONFIG.MUTE_BTN_BG_COLOR;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = CONFIG.MUTE_BTN_BORDER_COLOR;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(cx, cy, r - 0.5, 0, Math.PI * 2);
  ctx.stroke();

  const iconColor = AUDIO.isMuted ? CONFIG.MUTE_BTN_MUTED_COLOR : CONFIG.MUTE_BTN_ICON_COLOR;
  ctx.fillStyle = iconColor;
  ctx.strokeStyle = iconColor;

  // Minimal vector speaker cone
  ctx.beginPath();
  ctx.moveTo(cx - 7, cy - 3);
  ctx.lineTo(cx - 3.5, cy - 3);
  ctx.lineTo(cx + 1, cy - 6.5);
  ctx.lineTo(cx + 1, cy + 6.5);
  ctx.lineTo(cx - 3.5, cy + 3);
  ctx.lineTo(cx - 7, cy + 3);
  ctx.closePath();
  ctx.fill();

  ctx.lineCap = 'round';
  ctx.lineWidth = 1.6;
  if (AUDIO.isMuted) {
    // Crisp mute X mark
    ctx.beginPath();
    ctx.moveTo(cx + 3.5, cy - 3);
    ctx.lineTo(cx + 8.5, cy + 3);
    ctx.moveTo(cx + 8.5, cy - 3);
    ctx.lineTo(cx + 3.5, cy + 3);
    ctx.stroke();
  } else {
    // Two gentle sound wave arcs
    ctx.beginPath();
    ctx.arc(cx + 1.5, cy, 4.2, -0.75, 0.75);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + 1.5, cy, 7.2, -0.75, 0.75);
    ctx.stroke();
  }
}

function renderHomeButton() {
  const cx = CONFIG.HOME_BTN_CENTER_X;
  const cy = CONFIG.HOME_BTN_CENTER_Y;
  const r = CONFIG.HOME_BTN_RADIUS;

  ctx.globalAlpha = 1;
  ctx.fillStyle = CONFIG.MUTE_BTN_BG_COLOR;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = CONFIG.MUTE_BTN_BORDER_COLOR;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(cx, cy, r - 0.5, 0, Math.PI * 2);
  ctx.stroke();

  // Minimal vector house icon (roof + body)
  ctx.fillStyle = CONFIG.HOME_BTN_ICON_COLOR;
  ctx.beginPath();
  ctx.moveTo(cx, cy - 7.5);
  ctx.lineTo(cx + 7.5, cy - 0.5);
  ctx.lineTo(cx + 5.2, cy - 0.5);
  ctx.lineTo(cx + 5.2, cy + 6.5);
  ctx.lineTo(cx + 1.6, cy + 6.5);
  ctx.lineTo(cx + 1.6, cy + 2.2);
  ctx.lineTo(cx - 1.6, cy + 2.2);
  ctx.lineTo(cx - 1.6, cy + 6.5);
  ctx.lineTo(cx - 5.2, cy + 6.5);
  ctx.lineTo(cx - 5.2, cy - 0.5);
  ctx.lineTo(cx - 7.5, cy - 0.5);
  ctx.closePath();
  ctx.fill();
}

function renderMenuUI() {
  const cx = CONFIG.LOGICAL_WIDTH * 0.5;
  const bobY = Math.sin(state.elapsedTime * CONFIG.MENU_TITLE_BOB_SPEED) * CONFIG.MENU_TITLE_BOB_AMPLITUDE;

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Floating title in top third (no dark background panel)
  ctx.font = CONFIG.FONT_TITLE;
  ctx.fillStyle = CONFIG.TEXT_SHADOW_COLOR;
  ctx.fillText(CONFIG.TITLE_TOP, cx, CONFIG.MENU_TITLE_TOP_Y + bobY + 2);
  ctx.fillStyle = CONFIG.TEXT_PRIMARY_COLOR;
  ctx.fillText(CONFIG.TITLE_TOP, cx, CONFIG.MENU_TITLE_TOP_Y + bobY);

  ctx.fillStyle = CONFIG.TEXT_SHADOW_COLOR;
  ctx.fillText(CONFIG.TITLE_BOTTOM, cx, CONFIG.MENU_TITLE_BOTTOM_Y + bobY + 2);
  ctx.fillStyle = CONFIG.TEXT_ACCENT_COLOR;
  ctx.fillText(CONFIG.TITLE_BOTTOM, cx, CONFIG.MENU_TITLE_BOTTOM_Y + bobY);

  // Small pill showing "BEST: <score>" (0 if none yet)
  const pillW = CONFIG.MENU_BEST_PILL_W;
  const pillH = CONFIG.MENU_BEST_PILL_H;
  const pillX = cx - pillW * 0.5;
  const pillY = CONFIG.MENU_BEST_PILL_Y - pillH * 0.5 + bobY * 0.35;

  ctx.fillStyle = CONFIG.MENU_BEST_PILL_BG_COLOR;
  traceRoundedRect(pillX, pillY, pillW, pillH, CONFIG.MENU_BEST_PILL_RADIUS);
  ctx.fill();

  ctx.strokeStyle = CONFIG.MENU_BEST_PILL_BORDER_COLOR;
  ctx.lineWidth = 1.25;
  traceRoundedRect(pillX + 0.5, pillY + 0.5, pillW - 1, pillH - 1, CONFIG.MENU_BEST_PILL_RADIUS);
  ctx.stroke();

  ctx.font = CONFIG.FONT_SUB;
  ctx.fillStyle = CONFIG.TEXT_GOLD_COLOR;
  ctx.fillText(state.menuBestText, cx, pillY + pillH * 0.5 + 0.5);

  const playPulse = 0.5 + 0.5 * Math.sin(state.elapsedTime * CONFIG.PULSE_SPEED);
  drawScreenButton(
    'play',
    CONFIG.BTN_X,
    CONFIG.MENU_PLAY_BTN_Y,
    CONFIG.BTN_WIDTH,
    CONFIG.MENU_PLAY_BTN_H,
    CONFIG.BTN_LABEL_PLAY,
    true,
    1.0,
    playPulse
  );

  drawScreenButton(
    'leaderboard',
    CONFIG.BTN_X,
    CONFIG.MENU_LB_BTN_Y,
    CONFIG.BTN_WIDTH,
    CONFIG.MENU_LB_BTN_H,
    CONFIG.BTN_LABEL_LEADERBOARD,
    false,
    1.0,
    0
  );

  const soundLabel = AUDIO.isMuted ? CONFIG.BTN_LABEL_SOUND_OFF : CONFIG.BTN_LABEL_SOUND_ON;
  drawScreenButton(
    'sound',
    CONFIG.BTN_X,
    CONFIG.MENU_SOUND_BTN_Y,
    CONFIG.BTN_WIDTH,
    CONFIG.MENU_SOUND_BTN_H,
    soundLabel,
    false,
    1.0,
    0
  );
}

function renderLeaderboardUI() {
  const cx = CONFIG.LOGICAL_WIDTH * 0.5;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  ctx.font = CONFIG.FONT_HEADING;
  ctx.fillStyle = CONFIG.TEXT_SHADOW_COLOR;
  ctx.fillText(CONFIG.TITLE_LEADERBOARD, cx, CONFIG.LB_TITLE_Y + 2);
  ctx.fillStyle = CONFIG.TEXT_PRIMARY_COLOR;
  ctx.fillText(CONFIG.TITLE_LEADERBOARD, cx, CONFIG.LB_TITLE_Y);

  drawFrostedCard(
    CONFIG.LB_CARD_X,
    CONFIG.LB_CARD_Y,
    CONFIG.LB_CARD_W,
    CONFIG.LB_CARD_H,
    1.0
  );

  const count = state.topRuns.length;
  if (count === 0) {
    ctx.font = CONFIG.FONT_SUB;
    ctx.fillStyle = CONFIG.TEXT_MUTED_COLOR;
    ctx.fillText(CONFIG.EMPTY_LEADERBOARD, cx, CONFIG.LB_EMPTY_Y);
  } else {
    const rowX = CONFIG.LB_ROW_X;
    const rowW = CONFIG.LB_ROW_W;
    const rowH = CONFIG.LB_ROW_HEIGHT;
    const rowStep = rowH + CONFIG.LB_ROW_GAP;

    for (let i = 0; i < count; i++) {
      const entry = state.topRuns[i];
      const ry = CONFIG.LB_ROW_START_Y + i * rowStep;
      const midY = ry + rowH * 0.5 + 0.5;
      const isTop = (i === 0);

      ctx.fillStyle = isTop ? CONFIG.LB_ROW_FIRST_BG_COLOR : CONFIG.LB_ROW_BG_COLOR;
      traceRoundedRect(rowX, ry, rowW, rowH, CONFIG.LB_ROW_RADIUS);
      ctx.fill();

      if (isTop) {
        ctx.strokeStyle = CONFIG.LB_ROW_FIRST_BORDER_COLOR;
        ctx.lineWidth = 1.2;
        traceRoundedRect(rowX + 0.5, ry + 0.5, rowW - 1, rowH - 1, CONFIG.LB_ROW_RADIUS);
        ctx.stroke();
      }

      ctx.font = CONFIG.FONT_ROW;
      ctx.textAlign = 'left';
      ctx.fillStyle = isTop ? CONFIG.TEXT_GOLD_COLOR : CONFIG.TEXT_MUTED_COLOR;
      ctx.fillText(RANK_LABELS[i], rowX + 14, midY);

      ctx.textAlign = 'center';
      ctx.fillStyle = isTop ? CONFIG.TEXT_GOLD_COLOR : CONFIG.TEXT_PRIMARY_COLOR;
      ctx.fillText(entry.scoreText, cx - 8, midY);

      ctx.textAlign = 'right';
      ctx.font = CONFIG.FONT_SUB;
      ctx.fillStyle = isTop ? CONFIG.TEXT_GOLD_COLOR : CONFIG.TEXT_MUTED_COLOR;
      ctx.fillText(entry.date, rowX + rowW - 14, midY);
    }
  }

  drawScreenButton(
    'lb_back',
    CONFIG.BTN_X,
    CONFIG.LB_BACK_BTN_Y,
    CONFIG.BTN_WIDTH,
    CONFIG.LB_BACK_BTN_H,
    CONFIG.BTN_LABEL_BACK,
    false,
    1.0,
    0
  );
}

function renderPlayingUI() {
  const cx = CONFIG.LOGICAL_WIDTH * 0.5;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  ctx.font = CONFIG.FONT_SCORE;
  ctx.fillStyle = CONFIG.TEXT_SHADOW_COLOR;
  ctx.fillText(state.scoreText, cx, CONFIG.HUD_PLAYING_SCORE_Y + 2);
  ctx.fillStyle = CONFIG.TEXT_PRIMARY_COLOR;
  ctx.fillText(state.scoreText, cx, CONFIG.HUD_PLAYING_SCORE_Y);

  if (state.combo >= 2) {
    ctx.font = CONFIG.FONT_SUB;
    ctx.fillStyle = CONFIG.TEXT_ACCENT_COLOR;
    ctx.fillText(state.comboText, cx, CONFIG.HUD_PLAYING_COMBO_Y);
  }

  if (state.newBestBannerElapsed < CONFIG.NEW_BEST_BANNER_DURATION) {
    const t = state.newBestBannerElapsed / CONFIG.NEW_BEST_BANNER_DURATION;
    let alpha = 1.0;
    if (t < 0.15) {
      alpha = t / 0.15;
    } else if (t > 0.65) {
      alpha = 1 - (t - 0.65) / 0.35;
    }
    ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
    ctx.font = CONFIG.FONT_BANNER;
    ctx.fillStyle = CONFIG.TEXT_GOLD_COLOR;
    ctx.fillText(CONFIG.LABEL_NEW_BEST, cx, CONFIG.HUD_PLAYING_NEW_BEST_Y);
    ctx.globalAlpha = 1;
  }
}

function renderGameOverUI(nowMs) {
  const sinceGameOverMs = nowMs - state.gameOverTimestamp;
  if (sinceGameOverMs < CONFIG.GAME_OVER_FADE_DELAY_MS) {
    return;
  }

  const fadeProgress = Math.min(
    1,
    (sinceGameOverMs - CONFIG.GAME_OVER_FADE_DELAY_MS) / CONFIG.GAME_OVER_FADE_DURATION_MS
  );
  const fadeAlpha = 1 - (1 - fadeProgress) * (1 - fadeProgress);

  ctx.globalAlpha = fadeAlpha;
  ctx.fillStyle = CONFIG.OVERLAY_COLOR;
  ctx.fillRect(0, 0, CONFIG.LOGICAL_WIDTH, CONFIG.LOGICAL_HEIGHT);

  const showRevive = !state.hasRevivedThisRun;
  const cardH = showRevive ? CONFIG.GAMEOVER_CARD_H_WITH_REVIVE : CONFIG.GAMEOVER_CARD_H_NO_REVIVE;

  drawFrostedCard(
    CONFIG.GAMEOVER_CARD_X,
    CONFIG.GAMEOVER_CARD_Y,
    CONFIG.GAMEOVER_CARD_W,
    cardH,
    fadeAlpha
  );

  const cx = CONFIG.LOGICAL_WIDTH * 0.5;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  ctx.globalAlpha = fadeAlpha;
  ctx.font = CONFIG.FONT_HEADING;
  ctx.fillStyle = CONFIG.TEXT_PRIMARY_COLOR;
  ctx.fillText(CONFIG.PROMPT_GAME_OVER, cx, CONFIG.HUD_GAMEOVER_TITLE_Y);

  ctx.font = CONFIG.FONT_HEADING;
  ctx.fillStyle = CONFIG.TEXT_ACCENT_COLOR;
  ctx.fillText(state.gameOverScoreText, cx, CONFIG.HUD_GAMEOVER_SCORE_Y);

  ctx.font = CONFIG.FONT_BTN_SECONDARY;
  ctx.fillStyle = CONFIG.TEXT_MUTED_COLOR;
  ctx.fillText(state.gameOverBestText, cx, CONFIG.HUD_GAMEOVER_BEST_Y);

  if (state.isNewBest) {
    ctx.font = CONFIG.FONT_BANNER;
    ctx.fillStyle = CONFIG.TEXT_GOLD_COLOR;
    ctx.fillText(CONFIG.LABEL_NEW_BEST, cx, CONFIG.HUD_GAMEOVER_NEW_BEST_Y);
  }

  ctx.fillStyle = CONFIG.HUD_GAMEOVER_DIVIDER_COLOR;
  ctx.fillRect(
    CONFIG.GAMEOVER_CARD_X + 24,
    CONFIG.HUD_GAMEOVER_DIVIDER_Y,
    CONFIG.GAMEOVER_CARD_W - 48,
    1
  );

  const readyToClick = (sinceGameOverMs >= CONFIG.GAME_OVER_LOCKOUT_MS) && !state.isRequestingAd;
  const breath = readyToClick
    ? (0.5 + 0.5 * Math.sin(state.elapsedTime * CONFIG.PULSE_SPEED))
    : 0;
  const btnAlpha = fadeAlpha * (readyToClick ? 1.0 : CONFIG.HUD_RETRY_DIM_ALPHA);

  if (showRevive) {
    let reviveLabel = CONFIG.BTN_LABEL_REVIVE;
    let showPlayIcon = true;
    let reviveAlpha = btnAlpha;

    if (state.isRequestingAd) {
      reviveLabel = CONFIG.BTN_LABEL_REVIVE_LOADING;
      showPlayIcon = false;
      reviveAlpha = fadeAlpha * 0.85;
    } else if (nowMs < state.adUnavailableUntilMs) {
      reviveLabel = CONFIG.BTN_LABEL_AD_UNAVAILABLE;
      showPlayIcon = false;
    }

    drawRevivePillButton(
      CONFIG.BTN_X,
      CONFIG.GO_REVIVE_BTN_Y,
      CONFIG.BTN_WIDTH,
      CONFIG.GO_REVIVE_BTN_H,
      reviveLabel,
      showPlayIcon,
      reviveAlpha,
      breath
    );
  }

  drawScreenButton(
    'go_retry',
    CONFIG.BTN_X,
    getGoRetryBtnY(),
    CONFIG.BTN_WIDTH,
    CONFIG.GO_RETRY_BTN_H,
    CONFIG.BTN_LABEL_RETRY,
    true,
    btnAlpha,
    breath,
    true
  );

  drawScreenButton(
    'go_menu',
    CONFIG.BTN_X,
    getGoMenuBtnY(),
    CONFIG.BTN_WIDTH,
    CONFIG.GO_MENU_BTN_H,
    CONFIG.BTN_LABEL_MENU,
    false,
    btnAlpha,
    0,
    false
  );

  drawScreenButton(
    'go_leaderboard',
    CONFIG.BTN_X,
    getGoLbBtnY(),
    CONFIG.BTN_WIDTH,
    CONFIG.GO_LB_BTN_H,
    CONFIG.BTN_LABEL_LEADERBOARD,
    false,
    btnAlpha,
    0,
    false
  );

  ctx.globalAlpha = 1;
}

function renderAmbientParticles() {
  const activeCount = getAmbientActiveCount();
  const total = CONFIG.AMBIENT_ZONE_COLORS.length;
  const clampedPos = Math.max(0, state.bgPalettePos);
  const idxA = Math.floor(clampedPos) % total;
  const idxB = idxA < total - 1 ? idxA + 1 : 3;
  const blend = clampedPos - Math.floor(clampedPos);
  const colorsA = CONFIG.AMBIENT_ZONE_COLORS[idxA];
  const colorsB = CONFIG.AMBIENT_ZONE_COLORS[idxB];

  for (let i = 0; i < activeCount; i++) {
    const p = state.ambientPool[i];
    const palette = (p.blendThreshold < blend) ? colorsB : colorsA;
    const drawX = p.x + Math.sin(state.elapsedTime * p.swayFreq + p.swayPhase) * p.swayAmp;

    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = palette[p.tintSlot];
    ctx.fillRect(drawX, p.y, p.size, p.size);
  }
  ctx.globalAlpha = 1;
}

function renderOnboardingHand() {
  const masterAlpha = state.onboardingAlpha;
  if (masterAlpha <= 0.005) {
    return;
  }

  const isMenu = state.mode === GAME_MODE.MENU;
  const targetX = isMenu ? CONFIG.ONBOARDING_MENU_X : CONFIG.ONBOARDING_PLAY_X;
  const targetY = isMenu ? CONFIG.ONBOARDING_MENU_Y : CONFIG.ONBOARDING_PLAY_Y;

  const cycle = CONFIG.ONBOARDING_CYCLE_DURATION;
  const phase = (state.elapsedTime % cycle) / cycle;
  const tapFrac = CONFIG.ONBOARDING_TAP_FRAC;

  // Smooth press pulse: hover -> dip to 0.9 scale at tapFrac -> rebound
  let pressStrength = 0;
  if (phase < tapFrac) {
    const t = phase / tapFrac;
    pressStrength = 0.5 - 0.5 * Math.cos(t * Math.PI);
  } else {
    const t = (phase - tapFrac) / (1 - tapFrac);
    const recover = Math.min(1, t * 2.2);
    pressStrength = 0.5 + 0.5 * Math.cos(recover * Math.PI);
  }

  const handScale = 1 - (1 - CONFIG.ONBOARDING_TAP_SCALE) * pressStrength;
  const hoverOffset = (1 - pressStrength) * CONFIG.ONBOARDING_TAP_DIP;

  // Expanding translucent tap-ripple ring triggered at tapFrac
  if (phase >= tapFrac) {
    const rProg = (phase - tapFrac) / (1 - tapFrac);
    const easedR = 1 - (1 - rProg) * (1 - rProg);
    const radius = CONFIG.ONBOARDING_RIPPLE_MIN_R +
      (CONFIG.ONBOARDING_RIPPLE_MAX_R - CONFIG.ONBOARDING_RIPPLE_MIN_R) * easedR;
    const rippleAlpha = (1 - rProg) * (1 - rProg) * CONFIG.ONBOARDING_RIPPLE_ALPHA * masterAlpha;
    if (rippleAlpha > 0.005) {
      ctx.save();
      ctx.globalAlpha = rippleAlpha;
      ctx.strokeStyle = CONFIG.ONBOARDING_RIPPLE_COLOR;
      ctx.lineWidth = 2.4 - 1.0 * rProg;
      ctx.beginPath();
      ctx.arc(targetX, targetY, radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  // Minimalist white vector pointing hand with dark outline/shadow, fingertip at (0, 0)
  const s = handScale;
  ctx.save();
  ctx.globalAlpha = masterAlpha;
  ctx.translate(targetX, targetY + hoverOffset);
  ctx.rotate(CONFIG.ONBOARDING_HAND_ANGLE);

  ctx.beginPath();
  // Index fingertip at (0, 0)
  ctx.moveTo(-3.5 * s, 3.5 * s);
  ctx.quadraticCurveTo(-3.5 * s, 0, 0, 0);
  ctx.quadraticCurveTo(3.5 * s, 0, 3.5 * s, 3.5 * s);
  // Index shaft & curled fingers (middle, ring, pinky)
  ctx.lineTo(3.5 * s, 14.5 * s);
  ctx.quadraticCurveTo(6.2 * s, 13.5 * s, 8.2 * s, 15.5 * s);
  ctx.quadraticCurveTo(10.8 * s, 14.5 * s, 12.6 * s, 17 * s);
  ctx.quadraticCurveTo(15.2 * s, 16.5 * s, 16.2 * s, 19.5 * s);
  // Right palm & wrist
  ctx.lineTo(16.2 * s, 27 * s);
  ctx.quadraticCurveTo(16.2 * s, 32.5 * s, 11.5 * s, 34.5 * s);
  ctx.lineTo(-4.5 * s, 34.5 * s);
  // Left palm & thumb
  ctx.quadraticCurveTo(-8.5 * s, 31.5 * s, -10.5 * s, 25.5 * s);
  ctx.lineTo(-14.2 * s, 19.5 * s);
  ctx.quadraticCurveTo(-15.5 * s, 16.8 * s, -12.8 * s, 15.2 * s);
  ctx.quadraticCurveTo(-10.2 * s, 14.2 * s, -7.8 * s, 17 * s);
  ctx.lineTo(-3.5 * s, 20.5 * s);
  ctx.closePath();

  ctx.shadowColor = CONFIG.ONBOARDING_SHADOW_COLOR;
  ctx.shadowBlur = 10;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 3;
  ctx.fillStyle = CONFIG.ONBOARDING_FILL_COLOR;
  ctx.fill();

  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
  ctx.strokeStyle = CONFIG.ONBOARDING_OUTLINE_COLOR;
  ctx.lineWidth = CONFIG.ONBOARDING_OUTLINE_WIDTH;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.stroke();

  ctx.restore();
}

function render(nowMs) {
  ctx.setTransform(renderCache.scaleX, 0, 0, renderCache.scaleY, 0, 0);

  renderDynamicBackground();
  renderParallaxStars();
  renderParallaxHorizonAndClouds();
  renderAmbientParticles();

  if (state.shakeOffsetX !== 0 || state.shakeOffsetY !== 0) {
    ctx.translate(state.shakeOffsetX, state.shakeOffsetY);
  }

  renderBackgroundGridAndGuides();
  renderBasePlinth();
  renderBestTargetLine();
  renderTower();
  renderActiveBlock();
  renderFallingPieces();
  renderEffects();
  renderParticles();
  renderFloatTexts();

  // Reset shake transform before drawing screen-space HUD
  ctx.setTransform(renderCache.scaleX, 0, 0, renderCache.scaleY, 0, 0);

  if (state.mode === GAME_MODE.MENU) {
    renderMenuUI();
  } else if (state.mode === GAME_MODE.LEADERBOARD) {
    renderLeaderboardUI();
  } else if (state.mode === GAME_MODE.PLAYING) {
    renderPlayingUI();
    renderHomeButton();
  } else {
    renderGameOverUI(nowMs);
  }

  renderMuteButton();

  if (state.onboardingAlpha > 0.005 &&
      (state.mode === GAME_MODE.MENU || state.mode === GAME_MODE.PLAYING)) {
    renderOnboardingHand();
  }
}

// ==========================================================================
// MAIN LOOP
// ==========================================================================

let lastFrameTimeMs = 0;

function pauseGame() {
  if (state.isPaused) {
    return;
  }
  state.isPaused = true;
  INPUT.tapPending = false;
  if (state.rafId) {
    cancelAnimationFrame(state.rafId);
    state.rafId = 0;
  }
  AUDIO.suspend();
}

function resumeGame() {
  if (!state.isPaused) {
    return;
  }
  state.isPaused = false;
  INPUT.tapPending = false;
  lastFrameTimeMs = 0;
  AUDIO.resumeIfEnabled();
  if (!state.rafId) {
    state.rafId = requestAnimationFrame(tick);
  }
}

function onSystemAudioChange(audioEnabled) {
  AUDIO.setMuted(!audioEnabled);
}

function tick(rafTimestampMs) {
  state.rafId = 0;
  if (state.isPaused) {
    return;
  }

  const currentDpr = Math.min(window.devicePixelRatio || 1, CONFIG.MAX_DPR);
  if (currentDpr !== renderCache.lastDpr) {
    handleResize();
  }

  const nowMs = performance.now();
  if (lastFrameTimeMs === 0) {
    lastFrameTimeMs = rafTimestampMs;
  }
  const rawDt = (rafTimestampMs - lastFrameTimeMs) * 0.001;
  lastFrameTimeMs = rafTimestampMs;
  const dt = rawDt > 0 ? Math.min(rawDt, CONFIG.MAX_DT) : 0;

  updateGame(dt, nowMs);
  updateCamera(dt * state.timeScale);
  updateAmbientParticles(dt * state.timeScale);
  render(nowMs);

  if (!YT.firstFrameSent) {
    YT.firstFrameReady();
    if (state.mode === GAME_MODE.MENU) {
      YT.gameReady();
    }
  }

  if (!state.isPaused) {
    state.rafId = requestAnimationFrame(tick);
  }
}

function bootstrap() {
  initPools();
  resetTowerToBase();
  initInput();
  initRender();
  YT.init(pauseGame, resumeGame, onSystemAudioChange);
  YT.loadData(hydrateLoadedData);
  AUDIO.tryAutoStart();

  render(performance.now());
  YT.firstFrameReady();
  YT.gameReady();

  if (!state.isPaused) {
    state.rafId = requestAnimationFrame(tick);
  }
}

bootstrap();
