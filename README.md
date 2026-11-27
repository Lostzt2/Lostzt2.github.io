# Tao Zeng — Academic Homepage

A static, dependency-free academic homepage prepared for GitHub Pages.

**Expected URL:** `https://lostzt2.github.io/`

## Publish with GitHub Pages

1. Create a new public repository named `Lostzt2.github.io` under the GitHub account `Lostzt2`.
2. Upload the contents of this folder to the repository root. Do not upload the folder itself as an extra nested directory.
3. Open **Settings → Pages** in the repository.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. Wait 1–3 minutes and open `https://lostzt2.github.io/`.

Command-line alternative after creating the empty repository:

```powershell
cd outputs\academic-homepage
git init
git add .
git commit -m "Create academic homepage"
git branch -M main
git remote add origin https://github.com/Lostzt2/Lostzt2.github.io.git
git push -u origin main
```

## Before going live

Review these author-provided details in `index.html`:

- Email: `zengtao2025@nudt.edu.cn`
- ORCID: `0009-0003-0422-0123`
- GitHub: `https://github.com/Lostzt2`
- Manuscript status: **accepted for publication in Optics Express**, currently in production
- Accuracy statements: simulation uses the full 19,044-sample test set; the measured value uses the matched 72-mask subset

The site intentionally has no Google Scholar link yet because a verified profile
URL was not supplied. After creating a profile at `https://scholar.google.com/`,
add it to the hero links, contact section, and JSON-LD `sameAs` array.

## Editing guide

- `index.html` — text, links, publication entry, metadata
- `assets/styles.css` — layout, typography, responsive behavior
- `assets/main.js` — mobile navigation, reveal effects, citation copying
- `assets/d2nn-architecture.webp` — Figure 1 from the manuscript, used on the page
- `assets/d2nn-experiment.webp` — Figure 4(a) from the manuscript, used on the page
- `assets/d2nn-architecture.png` — higher-resolution fallback/social-preview image

When the publication details become available, update:

1. The status badge and `paper-status` text.
2. The volume, pages, DOI, and online publication date in the publication entry.
3. The BibTeX block near the bottom of `index.html`.
4. The `citation_*` and Open Graph metadata in `<head>`.

## Google Scholar profile

Google Scholar profiles must be created and verified manually by the account
owner:

1. Sign in at `https://scholar.google.com/`.
2. Open **My profile** and enter `Tao Zeng`, the NUDT affiliation, and a verified email address.
3. Verify the institutional email.
4. Add the manuscript manually if it has not been indexed, or select it from the suggested list after publication.
5. Make the profile public and copy the resulting `citations?user=...` URL into this site.
