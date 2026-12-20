# GradCrate

GradCrate is a free, static website toolkit for college students and graduates in **business, finance, and marketing**. It includes practical calculators, cheat sheets, and a career-readiness checklist.

## Features

- **Calculators (INR ₹):** ROI, break-even point, compound interest, markup/margin, and EMI
- **Cheat sheets:** Key finance, marketing, and business frameworks/formulas
- **Financial indicators:** Macro and market indicators (GDP, inflation/CPI, repo rate, P/E, EPS, etc.)
- **Career kit:** Interactive checklist (saved in your browser) and interview tips
- **Resources:** Curated links to trusted learning platforms
- **Static site:** No backend required, ready for GitHub Pages

## Project structure

```text
.
├── index.html   # Main page
├── styles.css   # Styles
├── script.js    # Calculator and UI interactions
└── README.md    # Project info and hosting steps
```

## Run locally

Because this is a static site, you can open `index.html` directly in a browser. For the best experience (and to match how it behaves when hosted), serve it with a simple local web server:

### Option 1: Python (if installed)
```bash
python -m http.server 8000
```
Then open: `http://localhost:8000`

### Option 2: Node.js (if installed)
```bash
npx http-server .
```
