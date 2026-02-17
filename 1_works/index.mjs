import { createRequire } from "module";
const require = createRequire(import.meta.url);

const { add, subtract } = require("./math.js");
import { multiply, divide } from "./math.mjs";

console.log(add(10, 5));
console.log(subtract(10, 5));
console.log(multiply(10, 5));
console.log(divide(10, 5));
