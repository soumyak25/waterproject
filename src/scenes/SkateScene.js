// =============================================================================
// SkateScene.js — the penguin skates across the ice to deliver the order.
//
// Job of this scene: move the penguin, dodge sea lions, do tricks for tips,
// and reach the customer. This is the most "action game" part of the project.
//
// This scene has an update() method, which the other scenes don't. Phaser
// calls update() about 60 times per second — that's where movement goes.
//
// 👀 New to scenes? Read the big comment at the top of TitleScene.js first.
// =============================================================================

class SkateScene extends Phaser.Scene {
  constructor() {
    super({ key: "SkateScene" });
  }

  create() {
    const centerX = this.scale.width / 2;

    // ---- The ice rink -------------------------------------------------------
    // A big pale-blue rectangle covering the play area = the ice.
    this.add.rectangle(centerX, 320, this.scale.width - 40, 440, 0xe8f8ff);

    // Drawn AFTER the ice so it shows on top (later = drawn on top).
    createTitle(this, "SkateScene");

    // ---- Placeholder penguin ------------------------------------------------
    // We store it as this.penguin (not just `const penguin`) so that update()
    // can use it too. Anything saved on `this` is shared by all the methods.
    this.penguin = this.add.rectangle(100, 320, 40, 50, 0x111111);

    // ---- Placeholder customer (the goal) ------------------------------------
    this.customer = this.add.rectangle(this.scale.width - 100, 320, 50, 70, 0x95a5a6);
    this.add
      .text(this.scale.width - 100, 260, "Customer", {
        fontFamily: "Arial",
        fontSize: "16px",
        color: "#333333",
      })
      .setOrigin(0.5);

    // TODO (Milestone 1): give the penguin a physics body so it can move:
    //   this.physics.add.existing(this.penguin);
    //   and read the arrow keys with this.input.keyboard.createCursorKeys().
    // TODO (Milestone 1): when the penguin reaches the customer, go to ResultsScene.
    // TODO (Milestone 2): sea lions that pop out of the ice.
    // TODO (Milestone 3): tricks for bonus tips.

    // ---- TEMPORARY skip button ----------------------------------------------
    // Lets us test the full game loop before movement exists.
    // Delete this once the penguin can actually reach the customer!
    createButton(this, centerX, 565, "Arrived! (temp) →", () => {
      this.scene.start("ResultsScene");
    }, { height: 44 });
  }

  // update(time, delta) runs every frame (~60 times a second).
  //   time  = milliseconds since the game started
  //   delta = milliseconds since the LAST frame (useful for smooth movement)
  update(time, delta) {
    // TODO (Milestone 1): check the arrow keys here and move this.penguin.
  }
}
