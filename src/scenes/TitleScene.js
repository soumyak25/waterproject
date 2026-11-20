// =============================================================================
// TitleScene.js — the very first screen. Shows the game name and a Start button.
//
// HOW SCENES WORK (read this once, it applies to every scene file!)
// ------------------------------------------------------------------
// A "scene" is one screen of the game: title screen, order counter, kitchen…
// Each scene is a JavaScript "class" that EXTENDS (builds on top of)
// Phaser.Scene. Phaser calls these special methods for us automatically:
//
//   constructor()  → runs once, when the game boots. We just give the scene a name.
//   preload()      → runs before create(). Load images and sounds here.
//   create()       → runs once every time the scene starts. Draw things here.
//   update()       → runs ~60 times per second. Put movement / checks here.
//
// To go to another scene:  this.scene.start("SceneName");
//
// Docs:     https://docs.phaser.io/phaser/concepts/scenes
// API:      https://docs.phaser.io/api-documentation/3.90.0/class/scene
// =============================================================================

class TitleScene extends Phaser.Scene {
  constructor() {
    // super({ key: ... }) gives this scene its name. Other scenes use this
    // exact name in this.scene.start("TitleScene").
    super({ key: "TitleScene" });
  }

  // preload() is where you'd load images/sounds, e.g.:
  //   this.load.image("logo", "assets/images/logo.png");
  // Docs: https://docs.phaser.io/phaser/concepts/loader
  preload() {}

  create() {
    // Shortcuts for the center of the screen. this.scale.width is 800.
    const centerX = this.scale.width / 2;
    const centerY = this.scale.height / 2;

    // createTitle() lives in src/ui.js — it writes big text at the top.
    createTitle(this, "TitleScene");

    // The game's name, in the middle of the screen.
    // this.add.text(x, y, "words", { style }) draws text.
    this.add
      .text(centerX, centerY - 60, "Penguin's Polar Parlor", {
        fontFamily: "Arial",
        fontSize: "48px",
        fontStyle: "bold",
        color: "#bde6ff",
      })
      .setOrigin(0.5); // setOrigin(0.5) = center the text on (x, y)

    // A placeholder "penguin": a black rectangle with a white belly.
    // this.add.rectangle(x, y, width, height, color)
    this.add.rectangle(centerX, centerY + 60, 60, 80, 0x111111);
    this.add.rectangle(centerX, centerY + 70, 36, 56, 0xffffff);

    // createButton() lives in src/ui.js.
    // The last argument is an "arrow function" — code that runs on click.
    createButton(this, centerX, this.scale.height - 80, "Start", () => {
      GameState.resetAll(); // brand new game: score back to 0
      this.scene.start("OrderScene"); // switch to the next screen
    });

    // TODO (Milestone 3): show the high score saved in localStorage.
  }
}
