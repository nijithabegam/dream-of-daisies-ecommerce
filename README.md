# Dream of Daisies Ecommerce Website

A polished, responsive storefront concept for **DREAM OF DAISIES**, a flower-inspired skincare and self-care brand. Its visual direction pairs soft lavender and warm ivory with botanical imagery and editorial typography.

## Brand introduction

**Let Nature Enhance Your Glow.** Dream of Daisies celebrates the beauty of nature through flower-inspired skincare and self-care products, bringing a little floral beauty into everyday routines.

## Features

- Responsive Home, Men, Women, Kids, Login, and Shopping Bag pages
- Product collections with reusable cards and add-to-bag feedback
- Persistent cart using browser LocalStorage, including quantity changes and removal
- Cart item count, subtotal, and total calculations
- Responsive mobile navigation and accessible form labels
- Frontend-only login validation and newsletter signup interaction
- Clear labeling for demonstration-only products; no payment or authentication claims

## Technology stack

- React 18 and JavaScript
- Vite
- React Router DOM
- Lucide React
- CSS3
- LocalStorage

## Folder structure

```text
dream-of-daisies-ecommerce/
├── public/
├── src/
│   ├── components/     # Shared navigation, footer, product, category, and hero UI
│   ├── context/        # Cart state and LocalStorage persistence
│   ├── data/           # Product collection data
│   ├── pages/          # Home, collections, login, and cart pages
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Installation

Install Node.js, then install the project dependencies:

```bash
npm install
```

## Run locally

Start the Vite development server:

```bash
npm run dev
```

Open the local URL printed by Vite. Create a production build with:

```bash
npm run build
```

## Screenshots

Add portfolio screenshots here:

- `Home page` — _screenshot placeholder_
- `Collection page` — _screenshot placeholder_
- `Shopping bag` — _screenshot placeholder_
- `Mobile layout` — _screenshot placeholder_

## Future improvements

- Connect to a verified product catalog and inventory service
- Add secure account services and password handling
- Integrate a real checkout and payment provider
- Add product detail pages and verified product photography
- Connect newsletter signup to a consent-aware email platform
