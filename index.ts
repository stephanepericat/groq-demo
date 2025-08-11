import { parse, evaluate } from "groq-js";
import fs from "fs-extra";
// import { NdJson } from "json-nd";
import ndjson from "ndjson";

let input = '*[_type == "news"]{title}';

// Returns an ESTree-inspired syntax tree
let tree = parse(input);

// let data = fs.readFileSync("./data/data.ndjson").toString();
// let dataset = NdJson.parse(data);
// console.log(dataset);

let dataset: any[] = [];

fs.createReadStream("./data/data.ndjson")
  .pipe(ndjson.parse())
  .on("data", (obj) => {
    dataset.push(obj);
  })
  .on("end", async () => {
    // console.log("Loaded data...", dataset);

    // Evaluate a tree against a dataset
    let value = await evaluate(tree, { dataset });

    // Gather everything into one JavaScript object
    let result = await value.get();

    console.log(result);
  });
