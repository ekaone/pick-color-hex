"use strict";

var assert = require("assert");
var color = require(".");

console.log("Testing red color...");
assert.deepEqual(color.red.hex, "#FF0000");
assert.deepEqual(color.red.rgb, [255, 0, 0]);
console.log("✓ Red color tests passed");

console.log("Testing violetred4 color...");
assert.deepEqual(color.violetred4.hex, "#8B2252");
assert.deepEqual(color.violetred4.rgb, [139, 34, 82]);
console.log("✓ Violetred4 color tests passed");

console.log("\n✓ All tests passed!");
