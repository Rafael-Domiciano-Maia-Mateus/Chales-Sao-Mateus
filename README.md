# Chalés São Mateus: guia de hospedagem

Static bilingual guest guide. React, TypeScript, Vite, React Router, i18next, Lucide, CSS Modules.

    npm install
    npm run dev
    npm run typecheck
    npm run lint
    npm run build
    npm run preview

- **Structure:** `components` (shared), `features/home`, `pages` (one folder per route), `config`, `routes`, `layouts`, `lib/i18n`, `styles`.
- **Translations:** edit both `src/lib/i18n/locales/*/translation.json` files.
- **Images:** replace files in `public/images` or change `features/home/home.config.ts`. Confirm usage rights first.
- **Business data:** `src/config/business.config.ts`.
- **New destination:** add it to `routes/paths.ts`, `config/navigation.config.ts`, both locales, a page folder and `AppRoutes.tsx`.
- **Implementing a page:** replace `PagePlaceholder` inside its folder in `src/pages`.
- **Hosting:** unknown paths must serve `index.html`. Netlify (`public/_redirects`) and Vercel (`vercel.json`) are configured; for nginx use `try_files $uri /index.html;`. The app assumes it is served from the domain root.
