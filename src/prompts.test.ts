import assert from "node:assert/strict";
import test from "node:test";

import { resolveSystemPrompt } from "./prompts.js";

test("resolveSystemPrompt retourne un prompt arabe lisible", () => {
  const arPrompt = resolveSystemPrompt("ar");

  assert.match(arPrompt, /مساعد صوتي/);
});

test("resolveSystemPrompt couvre français et anglais", () => {
  assert.match(resolveSystemPrompt("fr"), /assistant vocal professionnel/);
  assert.match(resolveSystemPrompt("en"), /professional/);
});
