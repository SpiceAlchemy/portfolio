# Original presentation files

This directory holds the original PDF source files for the five solution
demonstrations. The browser-based slide experiences in the portfolio
(`assets/js/demos.js`) are complete and functional on their own.

When a PDF with the matching filename is present in this directory, the
"Download original (PDF)" action on that demonstration's page activates
automatically — the site performs a lightweight runtime check, so no code
change is ever needed.

## Exact filenames required

| Demonstration                              | Filename                       |
| ------------------------------------------ | ------------------------------ |
| 01 · Career Intelligence & Acquisition     | `career-intelligence.pdf`      |
| 02 · Recruitment Intelligence             | `recruitment-intelligence.pdf`|
| 03 · Operations Automation                 | `operations-automation.pdf`    |
| 04 · Owner Identification                  | `owner-identification.pdf`     |
| 05 · B2B Account Intelligence              | `account-intelligence.pdf`     |

## How to add the files (one-time, ~2 minutes)

1. Open the repository on GitHub and navigate to `assets/presentations/`.
2. Click **Add file → Upload files**.
3. Drag in the five PDFs using the exact names above (rename if needed).
4. Commit to `main`.

Once committed, each file is served publicly at:

    https://spicealchemy.github.io/portfolio/assets/presentations/<filename>.pdf

and the corresponding download button appears on its demonstration page
within one page load.
