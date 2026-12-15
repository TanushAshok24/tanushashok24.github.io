# Portfolio site: Tanush Ashok

Personal portfolio for an undergraduate aerospace engineering student at Purdue.
Static site, deployed to GitHub Pages. Content lives in docs/content-brief.md.

## Stack
- Astro, static output, GitHub Actions deploy to Pages. No server code.
- Content in src/content/ as markdown: projects, research, papers, experience.
- One shared Entry component. Every entry uses the same fields (see the schema in
  docs/content-brief.md).

## Pages
- Home: About, Projects, Research, Papers, Experience.
- Beyond engineering: photography, DJing, baseball.
- One detail page per major project (solver, research-intelligence system).

## Design
- Polished and neat, not flashy. A recruiter should get the content in 30 seconds.
- Signature element: a title block styled like the one on an engineering drawing.
  Everything else stays quiet.
- Design system: the skill in .claude/skills/ is the source of truth. Don't mix styles.
- At most one page-load moment. No scroll-triggered animation. Respect
  prefers-reduced-motion. WCAG AA contrast. Light and dark mode.
- Check every visual change with Playwright at 390, 768, and 1440 px, light and dark.

## Skills
- The minimal design skill in .claude/skills/minimal is the source of truth for style.
- impeccable (if installed): use critique, audit, and polish only, and only when I ask.
  Don't run steer commands (bolder, overdrive, delight, animate) unless I ask.
- playwright skill (if installed): use it for the screenshot checks. Run headless:
  set PW_HEADLESS=true for anything run through the skill (it defaults to a visible browser).
  Never commit node_modules, browser downloads, or screenshots.
- Read any skill's scripts before running them. Don't run third-party installers.

## Writing
- Casual, direct, specific. No filler or hype. "Led development", never "sole developer".
- The solver was built with AI assistance and verified independently. Say so plainly.
- Unknown facts get a visible TODO placeholder. Never invent facts, dates, or numbers.

## Content and files
- This repo is public. Never write anything into it that I wouldn't want on the live site.
- Posters, papers, and photos come from me. Don't fetch or invent assets.
- Photos must have EXIF/GPS stripped before they enter the repo.
- Every image needs alt text.
- Search for TODO before any publish.

## Workflow
- Plan first for anything touching more than a couple of files.
- Work on the `draft-1` branch. Small commits with clear messages.
- Open a PR for big changes. Don't push to main without asking.
