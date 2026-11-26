# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |

## Reporting a Vulnerability

If you discover a security vulnerability, please report it responsibly:

1. **Do not** create a public issue
2. Send details to: **security@atarax.dev** (or DM in Telegram: @z0d3jbr3td7bot)
3. Include:
   - Description of the vulnerability
   - Steps to reproduce
   - Potential impact
   - Suggested fix (if any)

## What to Expect

- Acknowledgement within 48 hours
- Initial assessment within 5 business days
- Regular updates on progress
- Coordinated disclosure after fix is deployed

## Scope

This policy covers:
- Landing page (freelance-landing): static site, no backend
- Support Telegram bot (tg-bot): aiogram 3.x, SQLite, admin-only commands

Out of scope:
- Telegram platform vulnerabilities
- Third-party dependencies (report to their maintainers)

## Security Measures Implemented

- No secrets in code (`.env` in `.gitignore`)
- Admin commands restricted to hardcoded `ADMIN_ID`
- Long-polling only (no open ports)
- Input validation on all user messages
- SQLite with parameterized queries (no SQL injection)