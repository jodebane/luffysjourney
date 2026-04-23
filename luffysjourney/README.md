# ⚓ One Piece – Luffy's Pre-Timeskip Islands

An interactive timeline of every major island Monkey D. Luffy visits before the two-year timeskip, built with TypeScript and Vite.

## Project structure

```
onepiece-islands/
├── index.html          # HTML shell / entry point
├── styles/
│   └── main.css        # All styles
├── src/
│   ├── types.ts        # Shared TypeScript interfaces & types
│   ├── data.ts         # Arc metadata & island data
│   ├── render.ts       # DOM-building helpers
│   └── main.ts         # App entry point
├── package.json
├── tsconfig.json
└── .gitignore
```

## Getting started

```bash
# Install dependencies
npm install

# Start the dev server (hot-reload)
npm run dev

# Type-check + production build → dist/
npm run build

# Preview the production build locally
npm run preview
```

## Contributing

1. Fork the repo and create a new branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```
2. Make your changes.
3. Open a pull request.
