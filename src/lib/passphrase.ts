/**
 * VaultKey passphrase generation.
 *
 * Randomness comes ONLY from crypto.getRandomValues() via secureRandomInt.
 * Math.random() is never used. Passphrases are never stored or transmitted.
 */

import { PasswordGenerationError, isCryptoAvailable, secureRandomInt } from "./password";
import { WORDLIST, WORDLIST_SIZE } from "./wordlist";

export const MIN_WORDS = 3;
export const MAX_WORDS = 12;

export type SeparatorKey = "dash" | "dot" | "underscore" | "space" | "none";

export const SEPARATORS: Array<{ key: SeparatorKey; label: string; value: string }> = [
  { key: "dash", label: "-", value: "-" },
  { key: "dot", label: ".", value: "." },
  { key: "underscore", label: "_", value: "_" },
  { key: "space", label: "␣", value: " " },
  { key: "none", label: "none", value: "" },
];

export type Capitalization = "lower" | "title" | "upper";

export interface PassphraseOptions {
  words: number;
  separator: SeparatorKey;
  capitalization: Capitalization;
  includeNumber: boolean;
  includeSymbol: boolean;
}

export const DEFAULT_PASSPHRASE_OPTIONS: PassphraseOptions = {
  words: 5,
  separator: "dash",
  capitalization: "title",
  includeNumber: true,
  includeSymbol: false,
};

const PASSPHRASE_SYMBOLS = "!@#$%&*?+=";

function separatorValue(key: SeparatorKey): string {
  return SEPARATORS.find((item) => item.key === key)?.value ?? "-";
}

function applyCase(word: string, mode: Capitalization): string {
  if (mode === "upper") return word.toUpperCase();
  if (mode === "title") return word.charAt(0).toUpperCase() + word.slice(1);
  return word;
}

export function validatePassphraseOptions(options: PassphraseOptions): {
  valid: boolean;
  message: string | null;
} {
  if (!Number.isFinite(options.words) || options.words < MIN_WORDS || options.words > MAX_WORDS) {
    return { valid: false, message: `Word count must be between ${MIN_WORDS} and ${MAX_WORDS}.` };
  }
  return { valid: true, message: null };
}

/** Entropy of the word selection itself (bits), excluding decorations. */
export function passphraseEntropy(options: PassphraseOptions): number {
  const wordBits = options.words * Math.log2(WORDLIST_SIZE);
  const extra =
    (options.includeNumber ? Math.log2(10) : 0) +
    (options.includeSymbol ? Math.log2(PASSPHRASE_SYMBOLS.length) : 0);
  return Math.round(wordBits + extra);
}

export function generatePassphrase(options: PassphraseOptions): string {
  if (!isCryptoAvailable()) {
    throw new PasswordGenerationError(
      "Your browser does not expose a secure random generator (Web Crypto). VaultKey will not generate a passphrase without it.",
    );
  }

  const validation = validatePassphraseOptions(options);
  if (!validation.valid) {
    throw new PasswordGenerationError(validation.message ?? "Invalid settings.");
  }

  const words: string[] = [];
  for (let i = 0; i < options.words; i += 1) {
    const word = WORDLIST[secureRandomInt(WORDLIST_SIZE)]!;
    words.push(applyCase(word, options.capitalization));
  }

  if (options.includeNumber) {
    const index = secureRandomInt(words.length);
    words[index] = `${words[index]}${secureRandomInt(10)}`;
  }

  if (options.includeSymbol) {
    const index = secureRandomInt(words.length);
    const symbol = PASSPHRASE_SYMBOLS[secureRandomInt(PASSPHRASE_SYMBOLS.length)]!;
    words[index] = `${words[index]}${symbol}`;
  }

  return words.join(separatorValue(options.separator));
}
