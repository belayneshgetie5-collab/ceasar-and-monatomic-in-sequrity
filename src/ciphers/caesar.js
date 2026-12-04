const ALPHABET_SIZE = 26;

export function parseCaesarShift(value) {
  const trimmed = String(value).trim();
  if (!/^[+-]?\d+$/.test(trimmed)) {
    return { valid: false, message: "Enter a whole-number shift." };
  }

  const shift = Number(trimmed);
  if (!Number.isSafeInteger(shift)) {
    return { valid: false, message: "Enter a shift within the safe integer range." };
  }

  return {
    valid: true,
    normalizedShift: ((shift % ALPHABET_SIZE) + ALPHABET_SIZE) % ALPHABET_SIZE,
    message: `Valid shift · normalized to ${((shift % ALPHABET_SIZE) + ALPHABET_SIZE) % ALPHABET_SIZE}`,
  };
}

export function caesarCipher(text, shift, direction = "encrypt") {
  const normalizedShift = ((shift % ALPHABET_SIZE) + ALPHABET_SIZE) % ALPHABET_SIZE;
  const actualShift = direction === "decrypt" ? -normalizedShift : normalizedShift;

  return [...text]
    .map((character) => {
      const code = character.charCodeAt(0);
      const isUppercase = code >= 65 && code <= 90;
      const isLowercase = code >= 97 && code <= 122;
      if (!isUppercase && !isLowercase) return character;

      const base = isUppercase ? 65 : 97;
      return String.fromCharCode(((code - base + actualShift + ALPHABET_SIZE) % ALPHABET_SIZE) + base);
    })
    .join("");
}
