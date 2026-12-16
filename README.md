# Digital Product Design Portfolio

A portfolio by Mohammad Haider showcasing front-end development, interaction design, and game development. The site was designed in Ashlit Builder (formerly Sitewright), exported as static files, and refined directly in this repository.

**[View the live portfolio](https://ares-93.github.io/DPD-Portfolio/)**

## Selected projects

| Project | Focus |
| --- | --- |
| [CHAD Foundation](https://chad-foundation.org) | Front-end development for a heart-health nonprofit |
| [The Sound of Silence](https://ares-93.itch.io/the-sound-of-silence) | Point-and-click psychological horror game built in Unity |
| [Issue #1](https://arzhdrdev1.wixstudio.com/my-site3) | Comic-discovery experience designed to give new readers a clear starting point |

## How I built the site

1. **Design the layout in Ashlit Builder.** I put the project cards directly below the introduction so visitors could get to the work quickly. I used a dark theme with red accents and kept the skills and contact sections on the same page.
2. **Export the static site.** I exported and unzipped the project, then added the HTML, CSS, JavaScript, and assets to the repository. Keeping the exported folder structure intact preserves the paths to styles, scripts, and images.
3. **Refine the exported files.** I updated the project cards with screenshots of the work, added a resume download beside View Projects, and added a looping skills carousel with a reduced-motion fallback.
4. **Publish with GitHub Pages.** Keep `index.html` at the repository root. To recreate the setup, open **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/(root)`, and save. Once deployment finishes, check the live page on desktop and mobile and test the project links and resume download.

## Working with the files

| Path | Purpose |
| --- | --- |
| [`index.html`](index.html) | Homepage, project cards, contact links, and resume button |
| [`css/style.css`](css/style.css) and [`js/site.js`](js/site.js) | Site styles and interactions from the Ashlit export, with subsequent edits |
| [`dpd-skills-carousel/`](dpd-skills-carousel/) | Carousel styles, script, and skill icons |
| [`assets/`](assets/) | Project screenshots and resume PDF |
| [`sitewright-project.json`](sitewright-project.json) | Original Ashlit Builder project snapshot |

To preview the current site locally, open `index.html` in a browser. No project dependencies or build command are required.

For changes to the live site, edit the files in this repository. The [Ashlit editor](https://ashlitlabs.com/builder/) can reopen the original project from the export or JSON, but re-exporting it won’t include later GitHub edits. Compare any new export against the repository before replacing files.

References: [Ashlit Builder export guide](https://ashlitlabs.com/website-builder/) · [GitHub Pages publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
