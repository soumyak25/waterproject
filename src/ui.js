// =============================================================================
// ui.js — small helper functions that every scene can use.
//
// Making a button in Phaser takes several lines, so we wrote it ONCE here.
// Any scene can now make a button with one line:
//
//     createButton(this, 400, 500, "Click me!", () => { ... });
//
// Read through this file — it's a good example of drawing shapes, adding
// text, and reacting to the mouse, which you'll do a lot!
// =============================================================================

/**
 * Draws a clickable button (a colored rectangle with text on top).
 *
 * @param {Phaser.Scene} scene   - the scene to draw in. Inside a scene, pass `this`.
 * @param {number} x             - horizontal position of the button's CENTER
 * @param {number} y             - vertical position of the button's CENTER
 * @param {string} label         - the words shown on the button
 * @param {function} onClick     - code to run when the button is clicked
 * @param {object} [options]     - optional extras: { width, height, color }
 * @returns {Phaser.GameObjects.Container} the button (so you can move/hide it later)
 */
function createButton(scene, x, y, label, onClick, options = {}) {
  const width = options.width || 220;
  const height = options.height || 56;
  const color = options.color || 0x2e86de; // colors in Phaser are written 0xRRGGBB
  const hoverColor = options.hoverColor || 0x54a0ff;

  // scene.add.rectangle(x, y, width, height, color) draws a filled rectangle.
  // By default x/y is the CENTER of the rectangle.
  // Docs: https://docs.phaser.io/api-documentation/3.90.0/class/gameobjects-gameobjectfactory#rectangle
  const background = scene.add.rectangle(0, 0, width, height, color);

  // setStrokeStyle(lineWidth, color) adds an outline.
  background.setStrokeStyle(3, 0xffffff);

  // scene.add.text(x, y, "words", style) draws text.
  // Docs: https://docs.phaser.io/api-documentation/3.90.0/class/gameobjects-gameobjectfactory#text
  const text = scene.add.text(0, 0, label, {
    fontFamily: "Arial",
    fontSize: "22px",
    color: "#ffffff",
  });
  // setOrigin(0.5) means "x/y refers to the CENTER of the text" instead of its
  // top-left corner. This makes centering text on the rectangle easy.
  text.setOrigin(0.5);

  // A Container groups several objects so they move together.
  // The rectangle and text above were placed at (0, 0) — that's RELATIVE to
  // the container, which itself sits at (x, y).
  // Docs: https://docs.phaser.io/api-documentation/3.90.0/class/gameobjects-container
  const button = scene.add.container(x, y, [background, text]);

  // setInteractive() tells Phaser "this object should listen for the mouse".
  // useHandCursor shows the 👆 pointer when hovering.
  // Docs: https://docs.phaser.io/api-documentation/3.90.0/class/gameobjects-gameobject#setinteractive
  background.setInteractive({ useHandCursor: true });

  // .on("eventName", function) runs the function whenever that event happens.
  // Input events list: https://docs.phaser.io/api-documentation/3.90.0/event/input-events
  background.on("pointerover", () => background.setFillStyle(hoverColor));
  background.on("pointerout", () => background.setFillStyle(color));
  background.on("pointerdown", onClick);

  return button;
}

/**
 * Draws a big title at the top-center of the screen.
 * Every scene calls this so we can see which scene we're in.
 *
 * @param {Phaser.Scene} scene - pass `this`
 * @param {string} title       - the words to show
 * @returns {Phaser.GameObjects.Text}
 */
function createTitle(scene, title) {
  // scene.scale.width is the game's width (800). Half of it is the center.
  const titleText = scene.add.text(scene.scale.width / 2, 40, title, {
    fontFamily: "Arial",
    fontSize: "40px",
    fontStyle: "bold",
    color: "#ffffff",
  });
  titleText.setOrigin(0.5);
  return titleText;
}
