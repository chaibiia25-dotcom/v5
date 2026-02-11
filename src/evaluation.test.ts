import assert from "node:assert/strict";
import test from "node:test";

import { averageScore, scoreLabel } from "./evaluation.js";

test("averageScore calcule la moyenne des 4 dimensions", () => {
  const avg = averageScore({
    factuality: 8,
    relevance: 6,
    fluency: 9,
    uncertaintyHandling: 7
  });

  assert.equal(avg, 7.5);
});

test("scoreLabel classe correctement les niveaux", () => {
  assert.equal(scoreLabel(8.1), "Excellent");
  assert.equal(scoreLabel(6), "Correct");
  assert.equal(scoreLabel(3.2), "Risque");
});
