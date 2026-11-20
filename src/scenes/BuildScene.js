// =============================================================================
// BuildScene.js — the kitchen! The player builds the frozen dessert.
//
// Job of this scene: let the player add ingredients to a cup, store them in
// GameState.cup, and (later) check the cup against GameState.currentOrder.
//
// 👀 New to scenes? Read the big comment at the top of TitleScene.js first.
// =============================================================================

class BuildScene extends Phaser.Scene {
  constructor() {
    super({ key: "BuildScene" });
  }

  create() {
    const centerX = this.scale.width / 2;

    createTitle(this, "BuildScene");

    // Remind the player what was ordered. GameState.currentOrder is set by
    // OrderScene. .join(", ") turns ["a", "b"] into the string "a, b".
    const orderList = GameState.currentOrder.ingredients.join(", ") || "(no order yet)";
    this.add
      .text(centerX, 100, "Order: " + orderList, {
        fontFamily: "Arial",
        fontSize: "20px",
        color: "#ffffff",
      })
      .setOrigin(0.5);

    // ---- Placeholder cup ----------------------------------------------------
    // A light-blue rectangle with a white outline = the cup.
    const cup = this.add.rectangle(centerX, 320, 140, 180, 0xdff6ff);
    cup.setStrokeStyle(4, 0xffffff);

    // ---- Placeholder ingredient shelf ---------------------------------------
    // A dark rectangle on the left where ingredient buttons will go.
    this.add.rectangle(120, 320, 180, 360, 0x22313f);
    this.add
      .text(120, 320, "Ingredient\nbuttons\ngo here", {
        fontFamily: "Arial",
        fontSize: "18px",
        color: "#aaaaaa",
        align: "center",
      })
      .setOrigin(0.5);

    // TODO (Milestone 1): make ingredient buttons with createButton(...).
    //   Clicking one should push the ingredient into GameState.cup
    //   and update some text that shows what's in the cup.
    // TODO (Milestone 1): compare GameState.cup to the order: correct or not?

    // ---- Go to the next scene ---------------------------------------------
    createButton(this, centerX, 550, "Deliver it! →", () => {
      this.scene.start("SkateScene");
    });
  }
}
