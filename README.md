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

## Host for free on GitHub Pages

1. Create a new repository on GitHub (for example, `gradcrate`).
2. Add these files to the repository and push to the `main` branch.
3. In your GitHub repository, go to **Settings** > **Pages**.
4. Under **Build and deployment**:
   - **Source:** Deploy from a branch
   - **Branch:** `main` (and folder `/root`)
5. Click **Save**.
6. After a minute, your site will be live at:
   `https://<your-username>.github.io/<repository-name>/`

## Customize

- Edit text/content in `index.html`
- Update colors and layout in `styles.css` (see the `:root` variables at the top)
- Add or adjust calculator logic in `script.js`

## Notes

- Calculators are for educational/quick-estimate purposes only, not professional financial advice.
- Checklist progress is stored locally in the browser using `localStorage`.

## Build a downloadable Android APK (GitHub Actions)

The website is wrapped as a native Android app with Capacitor. GitHub builds the APK for you — no Android SDK is needed on your computer.

1. Push all these files (including `.github/workflows/build-apk.yml`, `package.json`, and `capacitor.config.json`) to a GitHub repository.
2. Open the repository's **Actions** tab, select **Build Android APK**, and click **Run workflow**.
3. When the job finishes, download the **GradCrate-APK** artifact from the run page. It is a ZIP; extract `app-debug.apk` and install it on an Android phone (you may need to allow "Install unknown apps").
4. To get a permanent public download link instead of a temporary artifact, create and push a version tag:

   ```bash
   git tag v1.0
   git push origin v1.0
   ```

   The workflow then publishes the APK on a **GitHub Release** page, which you can share with anyone.

The APK bundles the website itself, so the calculators and cheat sheets work without an internet connection. External learning-site links still need internet.

### Notes

- The generated APK is **debug-signed**, which is fine for direct download and sideloading. Publishing on the Google Play Store requires a release keystore and a Google developer account.
- App name and package ID are set in `capacitor.config.json` (`appName` and `appId`).
- After editing `index.html`, `styles.css`, or `script.js`, run the workflow again to rebuild the APK.
