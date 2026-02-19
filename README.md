[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![HTML](https://img.shields.io/badge/HTML-5-orange?logo=html5)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS](https://img.shields.io/badge/CSS-3-blue?logo=css3)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow?logo=javascript)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Last Commit](https://img.shields.io/github/last-commit/shagul-hameed-rafiq/Portfolio-Rafiq?color=yellow)](https://github.com/shagul-hameed-rafiq/Portfolio-Rafiq/commits/main)

# Rafiq - Developer Portfolio

A modern, responsive portfolio website built with React and Vite.

## Features

- Responsive design for all devices
- Smooth scrolling navigation
- Animated sections
- Project showcase with filtering
- Contact form
- Clean, professional aesthetic

## Tech Stack

- React 18
- Vite
- Plain CSS
- JavaScript (ES6+)

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd portfolio
```

2. Install dependencies
```bash
npm install
```

3. Run the development server
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

## Build for Production

```bash
npm run build
```

The build files will be in the `dist` folder.

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will auto-detect Vite and deploy

Or use the Vercel CLI:

```bash
npm install -g vercel
vercel
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── ProjectCard.jsx
│   ├── Projects.jsx
│   ├── Contact.jsx
│   └── Footer.jsx
├── data/
│   └── projects.js
├── App.jsx
├── main.jsx
└── index.css
```

## Customization

### Update Projects

Edit `src/data/projects.js` to add/modify projects.

### Change Colors

Edit CSS variables in `src/index.css`:

```css
:root {
  --color-bg: #faf9f7;
  --color-text: #1a1a1a;
  --color-accent: #d4582a;
  /* ... */
}
```

### Update Contact Links

Edit the links in `src/components/Footer.jsx` and `src/components/Contact.jsx`.

## License

MIT
