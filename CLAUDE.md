# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server at http://localhost:3000
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Tech Stack

- **Next.js 16** with App Router
- **React 19**
- **TypeScript** (strict mode)
- **Tailwind CSS v4** (using `@import "tailwindcss"` syntax in CSS)

## Project Structure

This is a fresh Next.js app using the App Router. All pages/routes live in `app/`:

- `app/layout.tsx` - Root layout with Geist font configuration
- `app/page.tsx` - Home page
- `app/globals.css` - Global styles and Tailwind theme customization

## Path Aliases

`@/*` maps to the project root (e.g., `import { foo } from "@/app/utils"`).
