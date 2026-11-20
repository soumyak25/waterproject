// =============================================================================
// OrderScene.js — a customer walks up to the counter and places an order.
//
// Job of this scene: decide what the customer wants and save it in
// GameState.currentOrder so BuildScene can read it.
//
// 👀 New to scenes? Read the big comment at the top of TitleScene.js first.
// =============================================================================

class OrderScene extends Phaser.Scene {
  constructor() {
    super({ key: "OrderScene" });
  }

  create() {
    const centerX = this.scale.width / 2;

    // Every new customer starts with a clean slate (see src/state.js).
    GameState.resetForNewCustomer();

    createTitle(this, "OrderScene");

    // ---- Placeholder counter and customer ---------------------------------
    // A brown rectangle for the counter, across the bottom of the screen.
    this.add.rectangle(centerX, 460, this.scale.width, 80, 0x8b5a2b);

    // A gray rectangle standing in for the customer (a sprite later!).
    // We save it in a variable so you can move/change it later if needed.
    const customer = this.add.rectangle(centerX, 330, 90, 140, 0x95a5a6);

    // Text that will show the order. Right now it just says "coming soon".
    this.add
      .text(centerX, 160, "(Customer's order will appear here)", {
        fontFamily: "Arial",
        fontSize: "24px",
        color: "#ffffff",
      })
      .setOrigin(0.5);

    // TODO (Milestone 1): set GameState.currentOrder to a hard-coded order,
    //   e.g. { name: "Pip", ingredients: ["vanilla", "sprinkles"] },
    //   and show it with this.add.text(...).
    // TODO (Milestone 2): pick a RANDOM order instead.

    // ---- Go to the next scene ---------------------------------------------
    createButton(this, centerX, 550, "Take order →", () => {
      this.scene.start("BuildScene");
    });
  }
}
