# 🔐 VaultKey — Secure Password Generator

A privacy-first password generator that creates strong, random passwords locally in your browser using the Web Crypto API.

**No account. No uploads. No password history.**

## ✨ Features

- 🔐 Cryptographically secure password generation
- 🛡️ Web Crypto API for security-sensitive randomness
- ⚡ Instant password generation
- 🎚️ Customizable password length
- 🔠 Uppercase letters
- 🔡 Lowercase letters
- 🔢 Numbers
- 🔣 Symbols
- 👁️ Show / hide password
- 📋 One-click copy to clipboard
- 📱 Responsive design for desktop and mobile
- 🚫 No account required
- 🚫 No password history
- 🚫 No password uploads

## 🌐 Live Demo

**VaultKey — Secure Password Generator**

https://vaultkey-cipher-guard.lovable.app

## 🔒 Security & Privacy

VaultKey is designed with a local-first approach.

Password generation happens directly in your browser using the Web Crypto API.

VaultKey does not intentionally:

- Upload generated passwords to a server
- Store passwords in a database
- Create password history
- Require an account
- Send generated passwords to external password APIs

Your generated password is created locally in the browser.

> VaultKey is a password generation tool, not a password manager.

## 🧠 Why Web Crypto API?

VaultKey uses the browser's native Web Crypto API instead of `Math.random()` for security-sensitive random generation.

This provides a cryptographically secure source of randomness for generating passwords in the browser.

## 🛠️ Tech Stack

- React
- TypeScript
- Vite
- Web Crypto API
- CSS
# Security Policy

## Supported Versions

Use this section to tell people about which versions of your project are
currently being supported with security updates.

| Version | Supported          |
| ------- | ------------------ |
| 5.1.x   | :white_check_mark: |
| 5.0.x   | :x:                |
| 4.0.x   | :white_check_mark: |
| < 4.0   | :x:                |

## Reporting a Vulnerability

Use this section to tell people how to report a vulnerability.

Tell them where to go, how often they can expect to get an update on a
reported vulnerability, what to expect if the vulnerability is accepted or
declined, etc.
## 🚀 Getting Started

### Clone the repository

```bash
git clone https://github.com/Ryzxxy8/vaultkey.git
cd vaultkey
