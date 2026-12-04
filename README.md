# Cipher Lab

Cipher Lab is an interactive, responsive React application for a fourth-year Computer Security project. It demonstrates encryption and decryption with the Caesar cipher and the monoalphabetic substitution cipher.

> **Educational use only:** These classical ciphers are not suitable for protecting real data. They are vulnerable to brute-force and statistical attacks. Use modern, vetted cryptographic libraries and protocols for real security.

## Features

- Switch between Caesar and monoalphabetic substitution ciphers.
- Encrypt clear-text and decrypt ciphertext while retaining letter case.
- Preserve spaces, punctuation, digits, and other non-letter characters.
- Validate signed Caesar shift keys and normalize them modulo 26.
- Validate substitution keys for exactly 26 unique letters, ignoring case.
- Generate a shuffled substitution alphabet using the browser's secure random number generator.
- Swap workspace content, clear both panels, and copy the most recent output.
- Responsive layout with accessible form labels and inline validation feedback.

## Algorithms

### Caesar cipher

For each English letter, the cipher shifts its alphabet position by an integer key modulo 26. Decryption applies the inverse shift. A Caesar cipher has only 25 non-trivial shifts, so trying every key is straightforward. It is not secure against brute force.

### Monoalphabetic substitution cipher

The key is a permutation of the 26 English letters. Each plaintext letter maps to the corresponding key letter, and decryption uses the inverse mapping. There are `26!` possible keys, but letter frequencies and repeated patterns remain visible, making this cipher vulnerable to frequency analysis. A large key space alone does not make a cipher secure.

Both implementations transform only A–Z letters. They preserve uppercase/lowercase and leave all other characters unchanged.

## Project structure

```text
cipher-lab/
├── index.html
├── package.json
├── .gitignore
├── README.md
└── src/
    ├── App.jsx
    ├── App.css
    ├── main.jsx
    ├── ciphers/
    │   ├── caesar.js
    │   ├── monoalphabetic.js
    │   └── ciphers.test.js
    └── components/
        └── CipherWorkspace.jsx
```

## Run locally

Requires Node.js 18 or newer and npm.

```powershell
npm.cmd install
npm.cmd run dev
```

Open the local URL printed by Vite. To create and preview a production build:

```powershell
npm.cmd run build
npm.cmd run preview
```

Run the cipher unit tests with:

```powershell
npm.cmd test
```

## Publish to GitHub

Create an empty repository on GitHub (do not initialize it with a README, license, or `.gitignore`). In PowerShell, from this project folder, replace `YOUR-USERNAME` and `YOUR-REPOSITORY` with your GitHub values:

```powershell
git init
git add .
git commit -m "Initial Cipher Lab project"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

If Git already has a remote configured, inspect it with `git remote -v` and update it with `git remote set-url origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git` instead of adding a second `origin`.
