# Resumify — AI Resume Builder

A browser-based resume builder that walks users through template selection, guided form-filling, and AI-assisted content improvement, then exports a polished resume as a PDF — no backend, no sign-up.

**Live demo:** [resumify-airesumebuilderr.netlify.app](https://resumify-airesumebuilderr.netlify.app/)

## Features

- **Guided 3-step flow** — Select Template → Fill Information → Download Resume (`steps.html` → `template.html` → `form.html` → `download.html`)
- **Multiple resume templates** — Classic, Modern, Creative, and more, selectable as cards
- **AI Resume Assistant** (`js/assistant.js`), powered by the Gemini API:
  - **Keyword Extraction** — pulls the top technical/soft skills from a pasted job description
  - **Live ATS Score** — scores resume content against ATS-style checks as the user types
  - **Career Path Visualizer** — generates a suggested career progression chart for a given job title
  - **Weak Bullet Point Detector** — flags weak phrasing (e.g. "responsible for", "helped with") and suggests stronger action-oriented alternatives
  - **AI Summary Generator** — drafts a professional summary from the user's skills and job history
- **PDF export** — renders the finished resume and exports it client-side via `html2pdf.js`

## Tech Stack

- Vanilla **HTML / CSS / JavaScript** (no framework, no build step)
- **Google Gemini API** (`gemini-1.5-flash-latest`) for AI features, called directly from the client
- **html2pdf.js** (via CDN) for PDF generation
- **Font Awesome** (via CDN) for icons

## Project Structure

```
index.html        # Landing page
steps.html        # 3-step flow overview / navigation
template.html     # Template selection grid
form.html         # Resume data entry form + AI assistant sidebar
download.html     # Final resume render + PDF download
css/              # Stylesheets per page
js/
├── main.js        # Landing page / general interactions
├── assistant.js    # AI assistant features (keyword extraction, ATS score, career path, weak bullet detection, summary generation)
└── download.js     # Resume rendering + PDF export logic
assets/            # Images, template thumbnails, icons
```

## Running Locally

This is a static site with no build step — open `index.html` directly in a browser, or serve the folder with any static server:

```bash
npx serve .
# or
python -m http.server
```

## ⚠️ Known Issue — API Key Exposure (needs fixing before further use)

`js/assistant.js` currently has a **Google Gemini API key hardcoded directly in the client-side source** (used in 3 places, for keyword extraction, career path generation, and summary generation). Because this is a static frontend with no backend, that key is visible to anyone who views the page source or the public GitHub repo.

**This should be fixed by:**
1. Revoking/regenerating the exposed key in Google AI Studio / Google Cloud Console immediately.
2. Never committing API keys to source — even for static sites, use a small serverless function (e.g. a Netlify Function, Vercel Edge Function, or Cloudflare Worker) as a proxy so the key stays server-side and the browser only talks to your own endpoint.
3. Scrubbing the key from git history (not just the latest commit) if the repo is/was public — a follow-up commit alone leaves it recoverable in history.

Until this is fixed, treat the deployed key as compromised and rotate it regardless of whether misuse has been observed.

## Roadmap / Ideas

- Move AI calls behind a backend proxy (see above) to remove the client-side key exposure
- Add more resume templates
- Persist in-progress resumes (currently flow appears to be session-based with no save/resume)

## License

Personal/educational project.
