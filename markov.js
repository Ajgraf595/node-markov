/** Textual markov chain generator */

class MarkovMachine {

  /** build markov machine; read in text. */
  constructor(text) {
    // break text into words
    let words = text.split(/[ \r\n]+/);
    this.words = words.filter(w => w !== "");
    this.makeChains();
  }

  /** Create the chains map:
   * Each word maps to an array of possible next words.
   * The last word maps to [null].
   */
  makeChains() {
    let chains = new Map();

    for (let i = 0; i < this.words.length; i++) {
      let currentWord = this.words[i];
      let nextWord = this.words[i + 1] || null;

      if (!chains.has(currentWord)) {
        chains.set(currentWord, []);
      }
      chains.get(currentWord).push(nextWord);
    }

    this.chains = chains;
  }

  /** Pick a random element from an array */
  static pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  /** Generate random text up to numWords */
  makeText(numWords = 100) {
    let keys = Array.from(this.chains.keys());
    let current = MarkovMachine.pickRandom(keys);
    let output = [];

    while (output.length < numWords && current !== null) {
      output.push(current);
      let options = this.chains.get(current);
      current = MarkovMachine.pickRandom(options);
    }

    return output.join(" ");
  }
}

module.exports = { MarkovMachine };