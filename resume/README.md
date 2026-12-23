# Résumé source

`assets/Raghav-Raman-Resume.pdf`, the résumé the site links to, is exported from Canva (the green design). To update it, export the design as an A4 PDF, replace that file, and change the `?v=` date on its two links in `index.html` so browsers fetch the new copy.

`resume.html` is an alternative blue version of the same résumé. The site doesn't link to it. To print it with Chrome:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --no-pdf-header-footer \
  --print-to-pdf=Raghav-Raman-Resume-blue.pdf resume/resume.html
```

It uses Avenir Next, which ships with macOS; elsewhere it falls back to a similar sans-serif.
