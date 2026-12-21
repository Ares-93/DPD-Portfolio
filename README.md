# Digital Product Design Portfolio

**Mohammad Ariz Haider** · UI/UX graduate student, front-end developer, and a product designer who builds what he designs.

This portfolio covers research, web development, and games. I wanted it to feel like a black-and-red terminal where the work is easy to find and each case study still feels like its own project.

**[Live portfolio](https://ares-93.github.io/DPD-Portfolio/)** · This branch is the six-project visual refresh, separate from the current live site.

## Project archive

| Project | What it explores | Documentation |
| --- | --- | --- |
| [CHAD Foundation](https://chad-foundation.org) | Giving a heart-screening button a destination and making the expert cards readable on phones | [README](https://github.com/Ares-93/CHAD-Foundation-Website#readme) · [Case study](chad-case-study.html) |
| [The Sound of Silence](https://ares-93.itch.io/the-sound-of-silence) | A point-and-click horror game about grief, told through rooms, objects, and sound | [README](https://github.com/Ares-93/sound-of-silence#readme) · [Case study](sound-of-silence-case-study.html) |
| [Issue #1](https://arzhdrdev1.wixstudio.com/my-site3) | Helping new comic readers find a specific starting point | [README](docs/issue-one/README.md) · [Case study](https://arzhdrdev1.wixstudio.com/my-site3/blank-2) |
| [Cerebro](https://github.com/Ares-93/Cerebro) | An X-Men character archive designed as a Unity kiosk | [README](https://github.com/Ares-93/Cerebro#readme) · [Case study](cerebro.html) |
| [YouTube Mobile Redesign](https://ares-93.github.io/youtube-ux-study/retest.html?preview&rev=maze) | Researching how people find longer videos and return to favorite creators | [README](https://github.com/Ares-93/youtube-ux-study#readme) · [Case study](youtube-case-study.html) |
| [Hunter’s Bestiary](devil-may-cry/index.html) | A searchable Devil May Cry archive with two ways to browse the series | [README](devil-may-cry/README.md) · [Case study](devil-may-cry-case-study.html) |

## How I built it

1. **Design and export the base.** I laid out the original site in Ashlit Builder, then exported the static HTML, CSS, JavaScript, and assets. I worked directly in the exported files so the portfolio could evolve independently of the builder.
2. **Add the work and build a clearer route to it.** I chose the projects, supplied the screenshots and original research, and set the visual direction. The card image now opens the project or playable demo; the separate **View Case Study** button explains what I did and why. That distinction came from feedback that the two destinations weren’t clear.
3. **Refine the interface with AI assistance.** I coded the portfolio and directed the revisions. I used an AI coding assistant to help fix layout and link issues, build out case-study pages, and implement the terminal styling. We iterated on the living-wire effect, removed distracting diamonds, and pared back the wires along the edges so motion didn’t compete with the work.
4. **Keep changes reviewable.** The refresh lives on `dpd-personality-refresh`. That lets me preview the work and review changes before they go live. The motion respects reduced-motion preferences, and the portfolio remains a static site.

## Preview it locally

Check out this branch and open [index.html](index.html) in a browser. No dependencies or build step are required.

| File | Purpose |
| --- | --- |
| [index.html](index.html) and [about.html](about.html) | Project archive and About |
| [css/terminal.css](css/terminal.css) and [js/terminal-motion.js](js/terminal-motion.js) | Shared terminal appearance and wire effects |
| [assets/](assets/) | Project artwork, screenshots, and résumé PDF |
| [sitewright-project.json](sitewright-project.json) | Original Ashlit Builder snapshot |

GitHub Pages serves the live version from `main`. Re-exporting from Ashlit doesn’t bring along later edits in GitHub, so compare a fresh export before replacing files.
