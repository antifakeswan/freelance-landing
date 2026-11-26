# Release Notes — v1.0.0

## What's Included

### Landing Page (freelance-landing)
- **Hero** — asymmetric grid, terminal artifact, CTA to Telegram
- **Services** — 6 service cards with expandable "plain language" explanations
- **Cases** — 3 metric-first case studies (15k+ users, 40% conversion, 85% AI resolution)
- **Contact** — single Telegram button (no forms, no email, no Cal.com)
- **Footer** — copyright + link to Privacy Policy
- **Design system** — dark graphite `#0d0d0d`, warm off-white `#fafaf5`, accent amber `#c9a227`
- **Typography** — Manrope (body), JetBrains Mono Variable (headings/numbers/code)
- **No-JS fallback** — all content readable without JavaScript
- **Accessibility** — semantic HTML, focus-visible, prefers-reduced-motion
- **Build** — Vite + TypeScript + PostCSS, ~12 kB HTML, ~10 kB CSS, ~1.5 kB JS (gzipped)

### Support Bot (tg-bot)
- **Welcome message** with Privacy Policy link and consent notice
- **User → Admin** — forwards messages with user info (ID, @username, name) + inline "Reply" button
- **Admin → User** — click "Reply" → type message → sent to user (no reply-to needed)
- **Dialog management** — `/close` command, SQLite persistence (dialogs + messages)
- **Admin-only** — hardcoded ADMIN_ID filter on router level
- **Long-polling** — no open ports, no webhook infrastructure needed

### Legal / Compliance (152-ФЗ)
- `privacy.html` — full Privacy Policy adapted for landing + Telegram bot
- Landing collects **zero personal data** (no forms, no analytics, no cookies)
- Bot collects only Telegram-provided data (user_id, username, names, message text)
- Legal bases: consent (user initiates), contract (pre-contractual), legitimate interest (anti-spam)
- Retention: 180 days inactive or until admin closes dialog
- Subject rights: access, rectification, erasure, objection, complaint to Roskomnadzor
- Security: admin-only DB access, .env for secrets, long-polling only, parameterized queries

### Repository Hygiene
- `LICENSE` — MIT
- `SECURITY.md` — vulnerability reporting policy
- `CONTRIBUTING.md` — contribution guidelines
- `.gitignore` — excludes .env, node_modules, __pycache__, *.db, IDE files
- `.env.example` — template without real secrets
- GitHub Actions CI — lint + build + syntax check for both projects

## Limitations / Known Issues

1. **Bot reply state is in-memory** — resets on restart. For production, persist to DB.
2. **No automated tests** — only syntax/lint checks in CI.
3. **Single admin** — hardcoded ADMIN_ID. Multi-admin would need DB table.
4. **Privacy Policy hosted on same domain** — ensure HTTPS in production.
4. **No i18n** — Russian only. EN version would need separate pages or toggle.

## Deployment Checklist

- [ ] Deploy landing to Vercel/Netlify/GitHub Pages (`dist/` folder)
- [ ] Configure custom domain (e.g., atarax.dev) with HTTPS
- [ ] Copy `privacy.html` to deployment root (already in `dist/`)
- [ ] Run bot on server (systemd service or Docker)
- [ ] Set production `.env` with real BOT_TOKEN and ADMIN_ID
- [ ] (Optional) Submit Roskomnadzor notification for bot processing PDn
- [ ] Verify bot username matches landing link: `@z0d3jbr3td7bot`

## Files Changed Since Init

**Added:**
- `LICENSE` (MIT)
- `privacy.html` (152-ФЗ policy)
- `SECURITY.md`
- `CONTRIBUTING.md`
- `RELEASE_NOTES.md` (this file)
- `.github/workflows/ci.yml`
- `tg-bot/.gitignore`
- `tg-bot/.env.example` (sanitized)
- `tg-bot/README.md` (expanded)
- `dist/privacy.html` (copied for deployment)

**Modified:**
- `index.html` — footer privacy link
- `tg-bot/src/bot/handlers/user.py` — welcome text with policy link
- `tg-bot/src/bot/handlers/admin.py` — ruff fixes (imports, specific exception)
- `tg-bot/pyproject.toml` — added dev dependencies
- `README.md` — comprehensive project documentation