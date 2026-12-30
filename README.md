# ProportionKit

Free math calculators with step-by-step solutions.

**Live site:** https://proportionkit.site (also https://proportionkit.vercel.app)

## What's inside

- **44 calculators/tools** — proportion, fraction, percentage, GPA, grade, day counter, date, age, hours, time, tip, sales tax, unit conversion, shoe size, dice roller, random number, and more
- **19 guides** — worked explanations that funnel into the tools (square feet, decimal as a fraction, GPA, GCF/LCM, days until a date, and more)
- **72 HTML pages**, sitemap with 70 URLs

## Design

Editorial Textbook (v4): ruled workbook paper, red margin, red-pencil circled controls (no default dropdowns), margin working, answer stamp, contents index with dotted leaders, and tasteful animations on openings, hovers, and submissions (reduced-motion respected).

## Tech

Static HTML site with shared `assets/pk.css` + `assets/pk.js` and `vercel.json` clean URLs, deployed on Vercel. No build step — serve the folder with any static host. Pushes to `main` auto-deploy to production via the git-connected Vercel project.
