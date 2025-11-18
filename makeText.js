/** Command-line tool to generate Markov text. */

const fs = require("fs");
const axios = require("axios");
const process = require("process");
const { MarkovMachine } = require("./markov");


/** Create machine from text and print generated output */
function runGenerator(text) {
  let mm = new MarkovMachine(text);
  console.log(mm.makeText());
}


/** Read from a file */
function getTextFromFile(path) {
  fs.readFile(path, "utf8", (err, data) => {
    if (err) {
      console.error(`Error: Cannot read file ${path}`);
      process.exit(1);
    }
    runGenerator(data);
  });
}


/** Read from a URL */
async function getTextFromURL(url) {
  try {
    let response = await axios.get(url);
    runGenerator(response.data);
  } catch (err) {
    console.error(`Error: Cannot fetch URL ${url}`);
    process.exit(1);
  }
}


/** Decide based on command-line args */
let [method, path] = process.argv.slice(2);

if (method === "file") {
  getTextFromFile(path);
} else if (method === "url") {
  getTextFromURL(path);
} else {
  console.error("Usage: node makeText.js [file|url] [path]");
  process.exit(1);
}