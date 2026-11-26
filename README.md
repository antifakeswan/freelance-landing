# Atarax — Freelance Landing Page

Персональный лендинг фрилансера-разработчика (HTML/Python). Услуги: Telegram-боты, Mini Apps, автоматизация лидов, ИИ-ассистенты, Discord-боты, интерактивные приглашения, сайты/дашборды.

**Демо:** [https://atarax.dev](https://atarax.dev) (после деплоя)

## Стек

- **Vite** + **TypeScript** + **PostCSS** (postcss-nested, autoprefixer, cssnano)
- Без фреймворков — чистый HTML/CSS/JS
- Дизайн-система на CSS Variables
- Шрифты: Manrope (текст), JetBrains Mono Variable (заголовки/код/цифры)

## Команды

```bash
npm install   # установка зависимостей
npm run dev   # dev-сервер (localhost:5173)
npm run build # продакшн-сборка в dist/
npm run preview # предпросмотр сборки
npm run lint  # ESLint проверка
```

## Структура

```
├── index.html          # HTML-шелл с no-JS контентом
├── privacy.html        # Политика обработки персональных данных (152-ФЗ)
├── src/
│   ├── main.ts         # Точка входа (плавный скролл, аккордеон услуг)
│   └── style.css       # Дизайн-система (CSS Variables) + reset
├── vite.config.ts      # Vite конфигурация
├── tsconfig.json       # TypeScript конфигурация (strict)
├── postcss.config.js   # PostCSS плагины
├── package.json
├── .gitignore
├── LICENSE             # MIT
├── SECURITY.md         # Политика безопасности
├── CONTRIBUTING.md     # Правила контрибьюта
└── .github/workflows/  # CI/CD
```

## Особенности

- **No-JS Fallback** — вся контентная часть читается без JavaScript
- **Доступность** — семантический HTML, focus-visible, prefers-reduced-motion
- **Адаптивность** — mobile-first, clamp() для типографики и отступов
- **Тёмная тема** — graphite `#0d0d0d`, warm off-white `#fafaf5`, accent amber `#c9a227`
- **Контакт только через Telegram** — никаких форм, email, Cal.com

## Юридическое

- `privacy.html` — Политика обработки ПДн (152-ФЗ)
- Лендинг **не собирает ПДн**: нет форм, нет аналитики, нет cookie
- Единственный внешний ресурс — Google Fonts (preconnect, crossorigin=anonymous)

## Деплой

Любой статический хостинг: Vercel, Netlify, GitHub Pages, Cloudflare Pages.
Сборка: `npm run build` → папка `dist/`.

## Лицензия

MIT — см. [LICENSE](LICENSE)