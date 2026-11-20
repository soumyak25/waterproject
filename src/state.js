// =============================================================================
// state.js — the game's shared "backpack" of data.
//
// Each scene is its own file, owned by different people. But scenes need to
// share information: OrderScene decides what the customer wants, BuildScene
// needs to know that, ResultsScene needs to know the score, and so on.
//
// Instead of scenes talking to each other directly, they all read and write
// this ONE object called GameState. Because it's created at the top level of
// a regular <script>, every other file can use it just by typing `GameState`.
//
//   Example (in any scene):
//     GameState.score += 10;                 // add points
//     console.log(GameState.currentOrder);   // see what the customer wants
//
// 💡 Want to add a new piece of shared data? Add it below with a comment
// explaining what it is, and reset it in resetForNewCustomer() if needed.
// =============================================================================

const GameState = {
  // ---- Stays the same across customers ------------------------------------

  // Total points earned this play session. Shown in ResultsScene.
  score: 0,

  // How many customers have been served so far.
  customersServed: 0,

  // ---- Reset every time a new customer arrives -----------------------------

  // What the current customer ordered. Set by OrderScene.
  //   name:        the customer's name, e.g. "Pip"
  //   ingredients: a list of ingredient names, e.g. ["vanilla", "sprinkles"]
  currentOrder: {
    name: "",
    ingredients: [],
  },

  // What the player actually put in the cup. Filled in by BuildScene.
  //   e.g. ["vanilla", "fish flakes"]
  cup: [],

  // Points earned for the CURRENT customer only (accuracy, speed, tricks…).
  // ResultsScene shows this, then adds it to `score`.
  tipsThisRound: 0,

  // Clears everything that belongs to one customer, ready for the next one.
  // OrderScene calls this at the start of each new order.
  resetForNewCustomer() {
    this.currentOrder = { name: "", ingredients: [] };
    this.cup = [];
    this.tipsThisRound = 0;
  },

  // Clears EVERYTHING (used when starting a brand new game from TitleScene).
  resetAll() {
    this.score = 0;
    this.customersServed = 0;
    this.resetForNewCustomer();
  },
};
