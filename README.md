# Komsan Today

A simple, mobile-first web app that provides daily information at a glance.

## Features

- **Today's Weather** - Current weather information
- **Today is...** - Shows if today is a holiday or normal day
- **Should I go out today?** - Fun answer to help you decide
- **What's Open Today** - List of places and their opening hours

## Tech Stack

- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
komsan-today/
├── app/
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Home page
│   └── globals.css      # Global styles with Tailwind
├── components/
│   ├── WeatherCard.tsx
│   ├── HolidayCard.tsx
│   ├── GoOutCard.tsx
│   └── WhatsOpenCard.tsx
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── next.config.js
```

## Notes

- All data is mock data (no APIs or database)
- Mobile-first responsive design
- No authentication required
