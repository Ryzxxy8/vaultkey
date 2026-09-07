/**
 * VaultKey local security analysis.
 *
 * Every function here is pure and runs in the browser only. Secrets are passed
 * in as arguments, analysed in memory, and never logged, stored or transmitted.
 */

import { AMBIGUOUS_CHARS, estimateEntropy, evaluateStrength, type StrengthResult } from "./password";

export interface CoverageItem {
  key: "uppercase" | "lowercase" | "numbers" | "symbols";
  label: string;
  hint: string;
  present: boolean;
  count: number;
}

export type WarningLevel = "info" | "warn" | "danger";

export interface PatternWarning {
  id: string;
  level: WarningLevel;
  message: string;
}

export interface SecurityReport {
  length: number;
  uniqueChars: number;
  coverage: CoverageItem[];
  effectivePool: number;
  strength: StrengthResult;
  warnings: PatternWarning[];
}

const KEYBOARD_ROWS = ["qwertyuiop", "asdfghjkl", "zxcvbnm", "1234567890"];

function countMatches(value: string, test: (code: number, char: string) => boolean): number {
  let total = 0;
  for (const char of value) {
    if (test(char.codePointAt(0)!, char)) total += 1;
  }
  return total;
}

/** Estimate the pool implied by the characters actually present. */
function effectivePool(coverage: CoverageItem[]): number {
  let pool = 0;
  for (const item of coverage) {
    if (!item.present) continue;
    if (item.key === "uppercase" || item.key === "lowercase") pool += 26;
    else if (item.key === "numbers") pool += 10;
    else pool += 25;
  }
  return pool;
}

function hasRepeatRun(value: string, run: number): boolean {
  let streak = 1;
  for (let i = 1; i < value.length; i += 1) {
    streak = value[i] === value[i - 1] ? streak + 1 : 1;
    if (streak >= run) return true;
  }
  return false;
}

function hasSequentialRun(value: string, run: number): boolean {
  let up = 1;
  let down = 1;
  for (let i = 1; i < value.length; i += 1) {
    const delta = value.codePointAt(i)! - value.codePointAt(i - 1)!;
    up = delta === 1 ? up + 1 : 1;
    down = delta === -1 ? down + 1 : 1;
    if (up >= run || down >= run) return true;
  }
  return false;
}

function hasKeyboardWalk(value: string, run: number): boolean {
  const lower = value.toLowerCase();
  for (const row of KEYBOARD_ROWS) {
    for (let start = 0; start + run <= row.length; start += 1) {
      const slice = row.slice(start, start + run);
      const reversed = [...slice].reverse().join("");
      if (lower.includes(slice) || lower.includes(reversed)) return true;
    }
  }
  return false;
}

function hasRepeatedChunk(value: string): boolean {
  for (let size = 2; size <= Math.floor(value.length / 2); size += 1) {
    for (let i = 0; i + size * 2 <= value.length; i += 1) {
      if (value.slice(i, i + size) === value.slice(i + size, i + size * 2)) return true;
    }
  }
  return false;
}

export function analyzeSecret(secret: string): SecurityReport {
  const upper = countMatches(secret, (code) => code >= 65 && code <= 90);
  const lower = countMatches(secret, (code) => code >= 97 && code <= 122);
  const digits = countMatches(secret, (code) => code >= 48 && code <= 57);
  const symbols = countMatches(
    secret,
    (code) =>
      !(code >= 65 && code <= 90) && !(code >= 97 && code <= 122) && !(code >= 48 && code <= 57),
  );

  const coverage: CoverageItem[] = [
    { key: "uppercase", label: "Uppercase", hint: "A–Z", present: upper > 0, count: upper },
    { key: "lowercase", label: "Lowercase", hint: "a–z", present: lower > 0, count: lower },
    { key: "numbers", label: "Numbers", hint: "0–9", present: digits > 0, count: digits },
    { key: "symbols", label: "Symbols", hint: "!@#$%", present: symbols > 0, count: symbols },
  ];

  const pool = effectivePool(coverage);
  const strength = evaluateStrength(estimateEntropy(secret.length, pool));
  const unique = new Set([...secret]).size;

  const warnings: PatternWarning[] = [];

  if (secret.length > 0) {
    if (secret.length < 12) {
      warnings.push({
        id: "short",
        level: "danger",
        message: "Shorter than 12 characters — increase the length for meaningful resistance to offline cracking.",
      });
    } else if (secret.length < 16) {
      warnings.push({
        id: "medium-length",
        level: "warn",
        message: "16 characters or more is recommended for long-lived, high-value accounts.",
      });
    }

    const activeTypes = coverage.filter((item) => item.present).length;
    if (activeTypes <= 1) {
      warnings.push({
        id: "single-type",
        level: "danger",
        message: "Only one character type is present, which sharply reduces the search space.",
      });
    } else if (activeTypes === 2) {
      warnings.push({
        id: "two-types",
        level: "warn",
        message: "Only two character types are present. Adding numbers or symbols raises entropy.",
      });
    }

    if (hasRepeatRun(secret, 3)) {
      warnings.push({
        id: "repeat-run",
        level: "warn",
        message: "Contains a character repeated three or more times in a row.",
      });
    }
    if (hasSequentialRun(secret, 3)) {
      warnings.push({
        id: "sequence",
        level: "warn",
        message: "Contains a sequential run such as abc or 123.",
      });
    }
    if (hasKeyboardWalk(secret, 4)) {
      warnings.push({
        id: "keyboard-walk",
        level: "warn",
        message: "Contains a keyboard pattern such as qwer or asdf.",
      });
    }
    if (hasRepeatedChunk(secret)) {
      warnings.push({
        id: "repeated-chunk",
        level: "info",
        message: "Contains an immediately repeated block of characters.",
      });
    }
    if (unique < Math.min(secret.length, 8) && secret.length >= 8) {
      warnings.push({
        id: "low-variety",
        level: "warn",
        message: "Low character variety — many positions reuse the same few characters.",
      });
    }
    if ([...secret].some((char) => AMBIGUOUS_CHARS.includes(char))) {
      warnings.push({
        id: "ambiguous",
        level: "info",
        message: "Includes look-alike characters (O/0, I/l/1). Fine for managers, harder to read aloud.",
      });
    }
  }

  return {
    length: secret.length,
    uniqueChars: unique,
    coverage,
    effectivePool: pool,
    strength,
    warnings,
  };
}
