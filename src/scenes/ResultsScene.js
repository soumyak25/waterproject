// =============================================================================
// ResultsScene.js — shows how the player did with this customer.
//
// Job of this scene: add this round's tips to the total score, show both,
// then send the player back to OrderScene for the next customer.
//
// 👀 New to scenes? Read the big comment at the top of TitleScene.js first.
// =============================================================================

class ResultsScene extends Phaser.Scene {
  constructor() {
    super({ key: "ResultsScene" });
  }

  create() {
    const centerX = this.scale.width / 2;

    createTitle(this, "ResultsScene");

    // Count this customer as served and bank this round's tips.
    // `+=` means "add to what's already there".
    GameState.customersServed += 1;
    GameState.score += GameState.tipsThisRound;

    // A placeholder "receipt" card.
    this.add.rectangle(centerX, 280, 360, 260, 0xfdfdfd).setStrokeStyle(4, 0x2e86de);

    // Show the numbers from GameState. The backticks (`) make a "template
    // string": anything inside ${ } is replaced by its value.
    this.add
      .text(
        centerX,
        280,
        `Customers served: ${GameState.customersServed}\n` +
          `Tips this round: ${GameState.tipsThisRound}\n` +
          `Total score: ${GameState.score}`,
        {
          fontFamily: "Arial",
          fontSize: "24px",
          color: "#222222",
          align: "center",
          lineSpacing: 12,
        }
      )
      .setOrigin(0.5);

    // TODO (Milestone 1): make this screen look nicer / clearer.
    // TODO (Milestone 2): show a breakdown of tips (accuracy, speed, tricks).

    // ---- Back to the counter for the next customer ------------------------
    createButton(this, centerX, 520, "Next customer →", () => {
      this.scene.start("OrderScene");
    });
  }
}
