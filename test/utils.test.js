const assert = require("assert");
const { calcTargetDimensions, savingsPercent, outputFilename } = require("../utils.js");

assert.deepStrictEqual(calcTargetDimensions(4000, 2000, 1920, 0), { width: 1920, height: 960 });
assert.deepStrictEqual(calcTargetDimensions(1000, 2000, 1920, 1000), { width: 500, height: 1000 });
assert.deepStrictEqual(calcTargetDimensions(800, 600, 1920, 1080), { width: 800, height: 600 });

assert.strictEqual(savingsPercent(1000, 250), 75);
assert.strictEqual(savingsPercent(1000, 1200), -20);
assert.strictEqual(savingsPercent(0, 100), 0);

assert.strictEqual(outputFilename("foto.HEIC.jpg", "image/webp"), "foto.HEIC.webp");
assert.strictEqual(outputFilename("logo.png", "image/jpeg"), "logo.jpg");

console.log("Image toolkit testleri geçti ✓");
