export const DEFAULT_SUBSTITUTION_KEY = "QWERTYUIOPASDFGHJKLZXCVBNM";
const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export function validateSubstitutionKey(value) {
  const key = String(value);
  if (key.length !== 26) {
    return {
      valid: false,
      message: `Key must contain exactly 26 letters (${key.length}/26 entered).`,
    };
  }
  if (!/^[a-zA-Z]{26}$/.test(key)) {
    return { valid: false, message: "Use letters A–Z only; spaces and symbols are not allowed." };
  }

  const normalizedKey = key.toUpperCase();
  if (new Set(normalizedKey).size !== 26) {
    return { valid: false, message: "Every letter must appear exactly once." };
  }

  return { valid: true, normalizedKey, message: "Valid key · 26 unique letters" };
}

export function substitutionCipher(text, key, direction = "encrypt") {
  const normalizedKey = key.toUpperCase();
  const lookup =
    direction === "decrypt"
      ? Object.fromEntries([...normalizedKey].map((letter, index) => [letter, ALPHABET[index]]))
      : Object.fromEntries([...ALPHABET].map((letter, index) => [letter, normalizedKey[index]]));

  return [...text]
    .map((character) => {
      const code = character.charCodeAt(0);
      const isUppercase = code >= 65 && code <= 90;
      const isLowercase = code >= 97 && code <= 122;
      if (!isUppercase && !isLowercase) return character;

      const uppercase = isUppercase ? character : character.toUpperCase();
      const replacement = lookup[uppercase];
      return isUppercase ? replacement : replacement.toLowerCase();
    })
    .join("");
}

export function generateRandomKey() {
  const letters = [...ALPHABET];
  const randomValues = new Uint32Array(1);

  for (let index = letters.length - 1; index > 0; index -= 1) {
    const range = index + 1;
    const limit = Math.floor(0x100000000 / range) * range;
    let randomValue;
    do {
      globalThis.crypto.getRandomValues(randomValues);
      randomValue = randomValues[0];
    } while (randomValue >= limit);

    const swapIndex = randomValue % range;
    [letters[index], letters[swapIndex]] = [letters[swapIndex], letters[index]];
  }

  return letters.join("");
}
