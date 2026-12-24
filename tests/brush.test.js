const test = require("node:test");
const assert = require("node:assert");
const { makeSpots, rubSpots, cleanShare, strokePoints } = require("../js/components/brush.js");

test("only spots on the tooth count", () => {
  const spots = makeSpots((x) => x < 200);
  assert.ok(spots.length > 100 && spots.every((spot) => spot.x < 200 && !spot.gone));
});

test("rubbing removes the spots under the brush once", () => {
  const spots = makeSpots(() => true);
  rubSpots(spots, 200, 200);
  const once = cleanShare(spots);
  assert.ok(once > 0 && once < 0.03);
  rubSpots(spots, 200, 200);
  assert.strictEqual(cleanShare(spots), once);
});

test("a fast stroke leaves no gaps", () => {
  const spots = makeSpots((x, y) => Math.abs(y - 200) < 10);
  for (const point of strokePoints({ x: 0, y: 200 }, { x: 400, y: 200 })) rubSpots(spots, point.x, point.y);
  assert.strictEqual(cleanShare(spots), 1);
});
