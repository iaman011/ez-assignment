# EZ Labs - Assignment

This is a minimal single-page React app (Vite) implementing the Home page and a Contact form that posts to the provided API.

Figma design: https://www.figma.com/design/1EUuNvrVUVWuYkTG0OmpMj/EZ-Labs-Assignment?node-id=0-1&t=WoUIFHGYARdd1lg0-1

Features implemented

- Responsive Home page (hero + features)
- Contact form with front-end validation (required fields, email format)
- Integration with the API endpoint: `https://vernanbackend.ezlab.in/api/contact-us/`
- Loading state, success message `Form Submitted`, and error handling
- Postman collection included in `postman_collection.json`

How to run locally

1. Install dependencies

```powershell
cd d:/GitHub/ez-assignment
npm install
```

2. Run dev server

```powershell
npm run dev
```

Build

```powershell
npm run build
npm run preview
```

Postman collection

A Postman collection export is included at `postman_collection.json` (v2.1). Import it into Postman to test the POST request payload.

Notes & next steps

- I focused on the main page and the contact form as requested.
- Optional improvements: add animations, use Tailwind or SCSS for more precise design-match, add unit tests for form logic, and deploy to Vercel/Netlify.

When ready, push this folder to a Git repository (GitHub) and deploy using Vercel for a shared live link.
