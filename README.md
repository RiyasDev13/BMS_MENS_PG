# bms MENS PG – React Website

Frontend-only website (React + Vite + React Router + Lucide icons). No backend or database.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Customise
- `src/data.js`: WhatsApp number, phone, address, map location, room prices, facilities, testimonials.
- `public/images/`: replace the placeholder SVGs with real photos (keep names, or update paths in `src/data.js`).
- `src/styles/index.css`: colours are CSS variables at the top.

## Notes
- The contact form validates on the client only and shows a confirmation; submissions are not stored. Use the WhatsApp button for real enquiries.
- Missing images show a styled fallback block.
