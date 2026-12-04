import React, { useState } from "react";
import { caesarCipher, parseCaesarShift } from "../ciphers/caesar.js";
import {
  DEFAULT_SUBSTITUTION_KEY,
  generateRandomKey,
  substitutionCipher,
  validateSubstitutionKey,
} from "../ciphers/monoalphabetic.js";

const CIPHERS = {
  caesar: {
    name: "Caesar Cipher",
    eyebrow: "CLASSICAL CIPHER · 01",
    description:
      "Each letter moves a fixed number of places through the alphabet. A shift of 3 turns A into D.",
    strength: "Simple to learn and fast to use",
    weakness: "Only 25 meaningful shifts; easy to brute-force",
    keySpace: "25 possible non-trivial keys",
  },
  substitution: {
    name: "Monoalphabetic Substitution",
    eyebrow: "CLASSICAL CIPHER · 02",
    description:
      "Each plaintext letter always maps to one chosen ciphertext letter using a shuffled alphabet.",
    strength: "A much larger key space than Caesar",
    weakness: "Letter-frequency patterns remain visible",
    keySpace: "26! possible alphabet permutations",
  },
};

function StatusMessage({ valid, children }) {
  return (
    <span className={`validation ${valid ? "validation--valid" : "validation--invalid"}`} role="status">
      <span className="validation__dot" aria-hidden="true" />
      {children}
    </span>
  );
}

export default function CipherWorkspace() {
  const [cipherType, setCipherType] = useState("caesar");
  const [shiftValue, setShiftValue] = useState("3");
  const [substitutionKey, setSubstitutionKey] = useState(DEFAULT_SUBSTITUTION_KEY);
  const [clearText, setClearText] = useState("");
  const [cipherText, setCipherText] = useState("");
  const [lastAction, setLastAction] = useState(null);
  const [notice, setNotice] = useState("");

  const cipher = CIPHERS[cipherType];
  const shift = parseCaesarShift(shiftValue);
  const substitution = validateSubstitutionKey(substitutionKey);
  const keyValidation = cipherType === "caesar" ? shift : substitution;
  const inputValue = lastAction === "decrypt" ? cipherText : clearText;
  const outputValue = lastAction === "decrypt" ? clearText : cipherText;

  function runCipher(direction) {
    const result =
      cipherType === "caesar"
        ? caesarCipher(
            direction === "encrypt" ? clearText : cipherText,
            shift.normalizedShift,
            direction,
          )
        : substitutionCipher(
            direction === "encrypt" ? clearText : cipherText,
            substitution.normalizedKey,
            direction,
          );

    if (direction === "encrypt") setCipherText(result);
    else setClearText(result);
    setLastAction(direction);
    setNotice("");
  }

  function swapSides() {
    setClearText(cipherText);
    setCipherText(clearText);
    setLastAction(null);
    setNotice("Plain text and ciphertext values swapped.");
  }

  function clearWorkspace() {
    setClearText("");
    setCipherText("");
    setLastAction(null);
    setNotice("Workspace cleared.");
  }

  async function copyOutput() {
    if (!outputValue) {
      setNotice("There is no output to copy yet.");
      return;
    }
    try {
      await navigator.clipboard.writeText(outputValue);
      setNotice("Output copied to clipboard.");
    } catch {
      setNotice("Clipboard access is unavailable. Select and copy the output manually.");
    }
  }

  function handleGenerateKey() {
    try {
      setSubstitutionKey(generateRandomKey());
      setNotice("A new random substitution key was generated.");
    } catch {
      setNotice("Secure random key generation is unavailable in this browser context.");
    }
  }

  function updateCipherType(nextType) {
    setCipherType(nextType);
    setNotice("");
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Cipher Lab home">
          <span className="brand__mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none">
              <path d="M16 3.5 26 7v7.4c0 6.3-4.1 11.6-10 14.1-5.9-2.5-10-7.8-10-14.1V7l10-3.5Z" />
              <path d="m11.5 16 3 3 6-7" />
            </svg>
          </span>
          <span className="brand__name">cipher<span>lab</span></span>
        </a>
        <div className="topbar__meta">
          <span className="status-pill"><span /> Educational project</span>
          <span className="topbar__course">COMPUTER SECURITY · YEAR 4</span>
        </div>
      </header>

      <section className="intro">
        <div className="intro__copy">
          <p className="eyebrow"><span className="eyebrow__line" /> CLASSICAL CRYPTOGRAPHY LAB</p>
          <h1>Explore the art of <span>the secret message.</span></h1>
          <p className="intro__description">
            Encrypt and decrypt text with two foundational substitution ciphers.
            Experiment with keys, compare outputs, and see where classical cryptography falls short.
          </p>
        </div>
        <div className="intro__badge" aria-hidden="true">
          <div className="orbit orbit--outer" />
          <div className="orbit orbit--inner" />
          <span className="orbit__symbol">⌘</span>
          <span className="orbit__label">CIPHER / 01</span>
        </div>
      </section>

      <section className="workspace-card" aria-labelledby="workspace-title">
        <div className="workspace-card__head">
          <div>
            <p className="section-kicker">INTERACTIVE WORKSPACE</p>
            <h2 id="workspace-title">Choose your cipher</h2>
          </div>
          <div className="cipher-selector" role="group" aria-label="Select cipher">
            <button
              type="button"
              className={`cipher-selector__option ${cipherType === "caesar" ? "is-active" : ""}`}
              aria-pressed={cipherType === "caesar"}
              onClick={() => updateCipherType("caesar")}
            >
              <span className="selector-icon">C</span> Caesar
            </button>
            <button
              type="button"
              className={`cipher-selector__option ${cipherType === "substitution" ? "is-active" : ""}`}
              aria-pressed={cipherType === "substitution"}
              onClick={() => updateCipherType("substitution")}
            >
              <span className="selector-icon selector-icon--mono">A↔Z</span> Monoalphabetic
            </button>
          </div>
        </div>

        <div className="cipher-info">
          <div className="cipher-info__main">
            <div className="cipher-info__title">
              <span className="cipher-info__icon" aria-hidden="true">{cipherType === "caesar" ? "↻" : "⇄"}</span>
              <div>
                <p className="section-kicker">{cipher.eyebrow}</p>
                <h3>{cipher.name}</h3>
              </div>
            </div>
            <p className="cipher-info__description">{cipher.description}</p>
          </div>
          <div className="cipher-info__facts">
            <div className="fact">
              <span className="fact__label">KEY SPACE</span>
              <strong>{cipher.keySpace}</strong>
            </div>
            <div className="fact">
              <span className="fact__label">STRENGTH</span>
              <strong className="fact__good">{cipher.strength}</strong>
            </div>
            <div className="fact">
              <span className="fact__label">WEAKNESS</span>
              <strong className="fact__caution">{cipher.weakness}</strong>
            </div>
          </div>
        </div>

        <div className="key-row">
          {cipherType === "caesar" ? (
            <div className="key-control">
              <label htmlFor="caesar-shift">Shift key <span className="optional">(integer)</span></label>
              <div className="key-control__input-wrap">
                <input
                  id="caesar-shift"
                  className="key-input key-input--short"
                  type="text"
                  inputMode="numeric"
                  value={shiftValue}
                  aria-invalid={!shift.valid}
                  aria-describedby="caesar-validation"
                  onChange={(event) => setShiftValue(event.target.value)}
                />
                <span className="key-input__suffix">MOD 26</span>
              </div>
              <div id="caesar-validation">
                <StatusMessage valid={shift.valid}>{shift.message}</StatusMessage>
              </div>
            </div>
          ) : (
            <div className="key-control key-control--wide">
              <label htmlFor="substitution-key">Substitution alphabet <span className="optional">(A–Z)</span></label>
              <div className="key-control__input-wrap">
                <input
                  id="substitution-key"
                  className="key-input key-input--alphabet"
                  type="text"
                  value={substitutionKey}
                  maxLength={32}
                  spellCheck="false"
                  autoCapitalize="characters"
                  aria-invalid={!substitution.valid}
                  aria-describedby="substitution-validation"
                  onChange={(event) => setSubstitutionKey(event.target.value)}
                />
                <button className="generate-button" type="button" onClick={handleGenerateKey}>
                  <span aria-hidden="true">⤨</span> Generate random key
                </button>
              </div>
              <div id="substitution-validation">
                <StatusMessage valid={substitution.valid}>{substitution.message}</StatusMessage>
              </div>
            </div>
          )}
        </div>

        <div className="text-workspace">
          <label className="text-panel" htmlFor="clear-text">
            <span className="text-panel__head">
              <span className="text-panel__label"><span className="panel-dot panel-dot--clear" /> Plain text</span>
              <span className="text-panel__type">PLAIN LANGUAGE</span>
            </span>
            <textarea
              id="clear-text"
              value={clearText}
              onChange={(event) => setClearText(event.target.value)}
              placeholder="Type or paste your original message here..."
              spellCheck="false"
            />
            <span className="text-panel__footer">{clearText.length} characters</span>
          </label>

          <div className="workspace-arrow" aria-hidden="true">
            <span>⇄</span>
          </div>

          <label className="text-panel" htmlFor="cipher-text">
            <span className="text-panel__head">
              <span className="text-panel__label"><span className="panel-dot panel-dot--cipher" /> Ciphertext</span>
              <span className="text-panel__type">ENCRYPTED OUTPUT</span>
            </span>
            <textarea
              id="cipher-text"
              value={cipherText}
              onChange={(event) => setCipherText(event.target.value)}
              placeholder="Your encrypted or decrypted message will appear here..."
              spellCheck="false"
            />
            <span className="text-panel__footer">{cipherText.length} characters</span>
          </label>
        </div>

        <div className="action-bar">
          <div className="action-bar__primary">
            <button
              type="button"
              className="button button--primary"
              disabled={!keyValidation.valid}
              onClick={() => runCipher("encrypt")}
            >
              <span aria-hidden="true">↗</span> Encrypt
            </button>
            <button
              type="button"
              className="button button--secondary"
              disabled={!keyValidation.valid}
              onClick={() => runCipher("decrypt")}
            >
              <span aria-hidden="true">↙</span> Decrypt
            </button>
          </div>
          <div className="action-bar__utilities">
            <button type="button" className="button button--quiet" onClick={swapSides}>
              <span aria-hidden="true">⇄</span> Swap / Load into input
            </button>
            <button type="button" className="button button--quiet" onClick={clearWorkspace}>
              <span aria-hidden="true">⌫</span> Clear
            </button>
            <button type="button" className="button button--quiet button--copy" onClick={copyOutput}>
              <span aria-hidden="true">▢</span> Copy output
            </button>
          </div>
        </div>

        <div className="workspace-status" aria-live="polite">
          <span className="workspace-status__direction">
            <span className="live-dot" /> {lastAction ? `${lastAction} complete` : "Ready to encode"}
          </span>
          <span className="workspace-status__message">{notice || "Letters retain their case · punctuation, spaces & digits stay unchanged"}</span>
        </div>
      </section>

      <footer className="page-footer">
        <div className="security-note">
          <span className="security-note__icon" aria-hidden="true">!</span>
          <p><strong>For learning only.</strong> Classical ciphers are not secure for protecting real data. Use modern, vetted cryptographic tools for actual security.</p>
        </div>
        <span className="page-footer__credit">BUILT FOR CURIOSITY <span>✳</span></span>
      </footer>
    </main>
  );
}
