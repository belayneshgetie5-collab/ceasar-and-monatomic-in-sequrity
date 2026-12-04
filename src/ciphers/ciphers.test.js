import test from "node:test";
import assert from "node:assert/strict";
import { caesarCipher, parseCaesarShift } from "./caesar.js";
import {
  DEFAULT_SUBSTITUTION_KEY,
  substitutionCipher,
  validateSubstitutionKey,
} from "./monoalphabetic.js";

test("Caesar cipher preserves case and non-letters and reverses with negative shifts", () => {
  const plainText = "Hello, World! 123";
  const encrypted = caesarCipher(plainText, 3);

  assert.equal(encrypted, "Khoor, Zruog! 123");
  assert.equal(caesarCipher(encrypted, 3, "decrypt"), plainText);
  assert.equal(caesarCipher(plainText, -3), "Ebiil, Tloia! 123");
});

test("Caesar shift parsing accepts signed integers and rejects invalid input", () => {
  assert.equal(parseCaesarShift("-29").normalizedShift, 23);
  assert.equal(parseCaesarShift("+29").normalizedShift, 3);
  assert.equal(parseCaesarShift("3.5").valid, false);
  assert.equal(parseCaesarShift("not a number").valid, false);
});

test("substitution key validation is case-insensitive and requires a permutation", () => {
  assert.equal(validateSubstitutionKey(DEFAULT_SUBSTITUTION_KEY).valid, true);
  assert.equal(validateSubstitutionKey(DEFAULT_SUBSTITUTION_KEY.toLowerCase()).valid, true);
  assert.equal(validateSubstitutionKey("ABCDEFGHIJKLMNOPQRSTUVWXY").valid, false);
  assert.equal(validateSubstitutionKey("ABCDEFGHIJKLMNOPQRSTUVWXYA").valid, false);
  assert.equal(validateSubstitutionKey("ABCDEFGHIJKLMNOPQRSTUVWXY!").valid, false);
});

test("monoalphabetic substitution round-trips text and preserves non-letters", () => {
  const plainText = "Meet me at 9, by the old oak! Äı";
  const encrypted = substitutionCipher(plainText, DEFAULT_SUBSTITUTION_KEY);

  assert.equal(substitutionCipher(encrypted, DEFAULT_SUBSTITUTION_KEY, "decrypt"), plainText);
  assert.equal(encrypted.slice(-2), "Äı");
  assert.equal(encrypted.replace(/[A-Za-z]/g, ""), plainText.replace(/[A-Za-z]/g, ""));
});
