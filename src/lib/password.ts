/**
 * VaultKey password generation.
 *
 * Security rules enforced in this module:
 *  - randomness comes ONLY from crypto.getRandomValues()
 *  - Math.random() is never used
 *  - generated values are never logged, stored or transmitted
 */

export type CharSetKey = "uppercase" | "lowercase" | "numbers" | "symbols";

export interface GeneratorOptions {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
  excludeAmbiguous: boolean;
}

export const MIN_LENGTH = 4;
export const MAX_LENGTH = 64;

const CHAR_SETS: Record<CharSetKey, string> = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{};:,.?/~",
};

/** Visually confusing characters. */
export const AMBIGUOUS_CHARS = "O0Il1|`'\";:.,S5B8Z2";

export class PasswordGenerationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "PasswordGenerationError";
  }
}

export function isCryptoAvailable(): boolean {
  return (
    typeof globalThis !== "undefined" &&
    typeof globalThis.crypto !== "undefined" &&
    typeof globalThis.crypto.getRandomValues === "function"
  );
}

/** Uniform random integer in [0, max) using rejection sampling (no modulo bias). */
export function secureRandomInt(max: number): number {
  if (max <= 0) throw new PasswordGenerationError("Invalid random range.");
  if (max === 1) return 0;

  const limit = Math.floor(0xffffffff / max) * max;
  const buffer = new Uint32Array(1);

  // Rejection sampling: discard values in the biased tail.
  for (let attempt = 0; attempt < 1000; attempt += 1) {
    globalThis.crypto.getRandomValues(buffer);
    const value = buffer[0]!;
    if (value < limit) return value % max;
  }
  throw new PasswordGenerationError("Secure random source failed.");
}

/** Fisher–Yates shuffle driven by the CSPRNG. */
function secureShuffle<T>(items: T[]): T[] {
  for (let i = items.length - 1; i > 0; i -= 1) {
    const j = secureRandomInt(i + 1);
    const tmp = items[i]!;
    items[i] = items[j]!;
    items[j] = tmp;
  }
  return items;
}

export function activeSets(options: GeneratorOptions): CharSetKey[] {
  const keys: CharSetKey[] = [];
  if (options.uppercase) keys.push("uppercase");
  if (options.lowercase) keys.push("lowercase");
  if (options.numbers) keys.push("numbers");
  if (options.symbols) keys.push("symbols");
  return keys;
}

function filterAmbiguous(chars: string, exclude: boolean): string {
  if (!exclude) return chars;
  return [...chars].filter((c) => !AMBIGUOUS_CHARS.includes(c)).join("");
}

/** Character pools per enabled category, after ambiguity filtering. */
export function buildPools(options: GeneratorOptions): Record<string, string> {
  const pools: Record<string, string> = {};
  for (const key of activeSets(options)) {
    const pool = filterAmbiguous(CHAR_SETS[key], options.excludeAmbiguous);
    if (pool.length > 0) pools[key] = pool;
  }
  return pools;
}

export function poolSize(options: GeneratorOptions): number {
  return Object.values(buildPools(options)).reduce((sum, pool) => sum + pool.length, 0);
}

export interface ValidationResult {
  valid: boolean;
  message: string | null;
}

export function validateOptions(options: GeneratorOptions): ValidationResult {
  if (activeSets(options).length === 0) {
    return { valid: false, message: "Select at least one character type to generate a password." };
  }
  if (
    !Number.isFinite(options.length) ||
    options.length < MIN_LENGTH ||
    options.length > MAX_LENGTH
  ) {
    return {
      valid: false,
      message: `Length must be between ${MIN_LENGTH} and ${MAX_LENGTH} characters.`,
    };
  }
  if (poolSize(options) === 0) {
    return {
      valid: false,
      message: "No characters remain after excluding ambiguous characters. Adjust your settings.",
    };
  }
  return { valid: true, message: null };
}

export function generatePassword(options: GeneratorOptions): string {
  if (!isCryptoAvailable()) {
    throw new PasswordGenerationError(
      "Your browser does not expose a secure random generator (Web Crypto). VaultKey will not generate a password without it.",
    );
  }

  const validation = validateOptions(options);
  if (!validation.valid) {
    throw new PasswordGenerationError(validation.message ?? "Invalid settings.");
  }

  const pools = Object.values(buildPools(options));
  const combined = pools.join("");
  const chars: string[] = [];

  // Guarantee one character from each enabled category when length allows.
  for (const pool of pools) {
    if (chars.length >= options.length) break;
    chars.push(pool[secureRandomInt(pool.length)]!);
  }

  while (chars.length < options.length) {
    chars.push(combined[secureRandomInt(combined.length)]!);
  }

  return secureShuffle(chars).join("");
}

export type StrengthLabel = "Weak" | "Fair" | "Strong" | "Very Strong";

export interface StrengthResult {
  entropyBits: number;
  label: StrengthLabel;
  /** 0–100 for the meter. */
  score: number;
  tokenClass: string;
  barClass: string;
}

export function estimateEntropy(length: number, pool: number): number {
  if (length <= 0 || pool <= 1) return 0;
  return Math.round(length * Math.log2(pool));
}

export function evaluateStrength(entropyBits: number): StrengthResult {
  let label: StrengthLabel = "Weak";
  if (entropyBits >= 128) label = "Very Strong";
  else if (entropyBits >= 80) label = "Strong";
  else if (entropyBits >= 50) label = "Fair";

  const map: Record<StrengthLabel, { token: string; bar: string }> = {
    Weak: { token: "text-weak", bar: "bg-weak" },
    Fair: { token: "text-fair", bar: "bg-fair" },
    Strong: { token: "text-strong", bar: "bg-strong" },
    "Very Strong": { token: "text-vstrong", bar: "bg-vstrong" },
  };

  return {
    entropyBits,
    label,
    score: Math.max(4, Math.min(100, Math.round((entropyBits / 140) * 100))),
    tokenClass: map[label].token,
    barClass: map[label].bar,
  };
}

export const DEFAULT_OPTIONS: GeneratorOptions = {
  length: 20,
  uppercase: true,
  lowercase: true,
  numbers: true,
  symbols: true,
  excludeAmbiguous: false,
};

export interface Preset {
  id: "easy" | "strong" | "maximum";
  name: string;
  blurb: string;
  options: GeneratorOptions;
}

export const PRESETS: Preset[] = [
  {
    id: "easy",
    name: "EASY",
    blurb: "Readable and quick to type.",
    options: {
      length: 12,
      uppercase: true,
      lowercase: true,
      numbers: true,
      symbols: false,
      excludeAmbiguous: false,
    },
  },
  {
    id: "strong",
    name: "STRONG",
    blurb: "Balanced everyday default.",
    options: {
      length: 20,
      uppercase: true,
      lowercase: true,
      numbers: true,
      symbols: true,
      excludeAmbiguous: false,
    },
  },
  {
    id: "maximum",
    name: "MAXIMUM",
    blurb: "Long, complex, no look-alikes.",
    options: {
      length: 32,
      uppercase: true,
      lowercase: true,
      numbers: true,
      symbols: true,
      excludeAmbiguous: true,
    },
  },
];

export function optionsMatch(a: GeneratorOptions, b: GeneratorOptions): boolean {
  return (
    a.length === b.length &&
    a.uppercase === b.uppercase &&
    a.lowercase === b.lowercase &&
    a.numbers === b.numbers &&
    a.symbols === b.symbols &&
    a.excludeAmbiguous === b.excludeAmbiguous
  );
}
