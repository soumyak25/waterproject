// =============================================================================
// main.js — creates the Phaser game and tells it which scenes exist.
//
// You will rarely need to edit this file. The fun stuff lives in src/scenes/.
// =============================================================================

// The game's size in pixels. Every scene uses these to position things,
// e.g. GAME_WIDTH / 2 is the horizontal center of the screen.
const GAME_WIDTH = 800;
const GAME_HEIGHT = 600;

// "config" is a big settings object that we hand to Phaser.
// Docs: https://docs.phaser.io/api-documentation/3.90.0/typedef/types-core#gameconfig
const config = {
  // Phaser.AUTO = "use WebGL if the browser supports it, otherwise Canvas".
  // You don't need to care which one — they look the same.
  type: Phaser.AUTO,

  width: GAME_WIDTH,
  height: GAME_HEIGHT,

  // The id of the <div> in index.html where the game should appear.
  parent: "game",

  // Background color shown behind everything (a hex color code).
  backgroundColor: "#1b3a5c",

  // Scale.FIT keeps the 800x600 shape but grows/shrinks to fit the window.
  // CENTER_BOTH puts it in the middle of the page.
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },

  // Physics engine. "arcade" is Phaser's simple, beginner-friendly physics.
  // SkateScene will use it for moving the penguin and bumping into sea lions.
  // Docs: https://docs.phaser.io/api-documentation/3.90.0/class/physics-arcade-arcadephysics
  physics: {
    default: "arcade",
    arcade: {
      gravity: { x: 0, y: 0 }, // top-down game: nothing falls "down"
      debug: false, // set to true to see outlines around physics objects!
    },
  },

  // Every scene (screen) in the game. The FIRST one in the list starts first.
  // The class names come from the files in src/scenes/.
  scene: [TitleScene, OrderScene, BuildScene, SkateScene, ResultsScene],
};

// This one line actually starts the game!
// Docs: https://docs.phaser.io/api-documentation/3.90.0/class/game
const game = new Phaser.Game(config);
