# Content brief for the portfolio draft

All copy here is meant to be published.
Unknown facts are marked TODO and must render as visible placeholders. Never invent facts.

## Site goals
- Recruiters (aerospace, propulsion, test, design) get the engineering story in 30 seconds.
- Anyone who clicks through gets the full person: hobbies, photography, music.
- Definition of done for draft 1: a green PR from draft-1 (CI builds, type-checks, checks links
  and image metadata, and reports remaining TODOs), every page below exists, every entry uses the
  shared Entry component, all unknowns are visible TODO placeholders, Playwright screenshots pass
  at 390 / 768 / 1440 px in light and dark. Deploying to GitHub Pages comes after draft 1: the
  deploy fails while any visible TODO remains, so each one is resolved or its entry is marked
  draft: true first.

## Design direction
- Signature element: a title block styled like the one on an engineering drawing
  (name, discipline, school, focus, contact in ruled cells). Everything else stays quiet.
- Polished means: a real type scale, consistent spacing, good image treatment for photos
  and posters. It does not mean gradients, card grids everywhere, or scroll animation.
- Style skill: minimal (.claude/skills/minimal).

## Header and contact
- Name: Tanush Ashok
- B.S. Aerospace Engineering, Purdue University, May 2027. No minor shown in the title block.
- Focus: Aerodynamics, Hypersonics/Supersonics, Air-breathing Propulsion, Test, and Structural Analysis
- Contact: tanush.ashok05@gmail.com, https://www.linkedin.com/in/tanush-ashok,
  resume PDF at /docs/tanush-ashok-resume.pdf, linked as "Résumé (PDF)" in the title block

## About (home page, top)
I'm an aerospace engineering student at Purdue, graduating May 2027. I've worked on repair
tooling for CFM56 engines at StandardAero, test hardware at GE Aerospace, design and
aerodynamics for a hypersonic glide vehicle, and an experiment enclosure for Purdue 1.
Outside engineering, I'm usually behind a camera, mixing house music, or watching Yankees
baseball.

## Home page sections, in order
Projects, Experience, Research, Papers, with jump links to each under the title block.
Nav also links to "Beyond engineering".

## Projects
Order: Hypersonic panel-method solver, Purdue 1 experiment enclosure, Research-intelligence
system, Little Blazer.

### Purdue 1 experiment enclosure (in progress, Aug 2026 to present)
Summary: Structural analysis of the composite enclosure that will carry experiments on Purdue 1.
Purdue 1 is Purdue's all-Boilermaker suborbital research flight with Virgin Galactic, scheduled
for 2027. I'm on the team designing the composite laminate enclosure that will house experiments
on the flight. I completed the FEA of how the box mounts to the vehicle's rack under the mission's
critical load cases, using 3DEXPERIENCE. The team is still finalizing the remaining requirements
and the manufacturing plan.
- No numbers, margins, or load values anywhere.
- No role field.
- Tools: 3DEXPERIENCE, composite laminate analysis

### Hypersonic panel-method solver (detail page)
Developed for a university hypersonic design competition, Aug 2026 to present. Led aerodynamics
development.
- Card: summary describes the tool only ("Panel-method solver that turns a surface mesh into force
  and moment coefficients across Mach, angle of attack, altitude, and sideslip."). Org: Boiler
  Blackout, Purdue University. Role: Led development. The Boiler Blackout experience entry
  carries the team role and context.
- What it is: a panel-method aerodynamic solver that takes a surface mesh (STL) and returns force
  and moment coefficients across Mach, angle of attack, altitude, and sideslip.
- Method: exact tangent-cone and tangent-wedge shock theory on windward panels, Modified Newtonian
  as a fallback where no attached shock exists, Prandtl-Meyer expansion on leeward panels,
  line-of-sight shadowing, per-panel skin friction, base pressure from a separated-wake estimate.
- Versions: original in MATLAB. A Python version with a local browser UI is in testing.
- Verification: a 21-check automated suite. Shock tables agree with an independent Python
  Taylor-Maccoll / oblique-shock solver within 0.083%. Prandtl-Meyer matches an independent
  solver to 4e-8. Cruciform symmetry identity (yaw response to sideslip mirrors pitch response
  to angle of attack) holds to 1e-9 without being enforced. A brute-force ray cast agrees with
  the fast shadowing algorithm with zero mismatches.
- Bug stories, written generically:
  - A multi-body CAD export left a buried interior face that picked up stagnation pressure and
    inflated axial force about 10x. It passed a naive watertightness check because each body
    was closed on its own.
  - Benchmarking against exact theory showed Modified Newtonian under-predicting normal force
    by 16 to 44% on slender bodies, so the solver uses exact shock relations wherever they apply.
- Validation against published open-literature data for standard shapes: IN PROGRESS. Show a
  visible "Verification status" box listing what is checked and what is not.
- AI disclosure, plain: developed with AI assistance, verified independently.
- Allowed visuals: pipeline diagram, generic test bodies (cone, sphere-cone, invented
  cone-cylinder-fin), validation plots vs exact theory and public data.
- Solver in-browser demo: undecided (Pyodide, hosted, or screen recording). Kept as an HTML
  comment in the content file, not rendered.

### Research-intelligence system for faculty funding (detail page, Fall 2026 to present)
Edwardson School of Industrial Engineering, Purdue. In progress. Approved by my supervisor.
- Summary: AI-assisted pipeline that surfaces funding opportunities, policy changes, and research
  developments for faculty.
- Tools: Python, OpenAlex API, an AI model for keyword drafting
- Body: The pipeline pulls publication data from the OpenAlex API and merges author records split
  across multiple profiles. An AI model drafts keyword profiles for each researcher, Python scripts
  check every phrase against the source text and flag generic terms, and a person reviews each list
  before it's used. Federal opportunities come from a streaming parser I wrote for Grants.gov's
  83,000-record XML extract, and a Python matcher scores them against the keyword lists.
  I documented each decision and open question so the project runs on evidence, not on what
  looked promising.

### Little Blazer engine assembly
Modeled and assembled a miniature engine in Siemens NX with GD&T annotation, validated the
mechanism with NX motion simulation, and managed design iterations and part revisions in Aras PLM
to mirror an industry product lifecycle workflow.
- Course: Purdue MFET 16300, Graphical Communication and Spatial Analysis. Fall 2024.
- No role field. Text-only entry: no render or image.
- Tools: Siemens NX, Aras PLM, GD&T

## Research

### Supersonic diamond airfoil (Jan to May 2025)
Aerodynamics researcher, Purdue University. Tested a diamond airfoil in Purdue's Mach 2.4
supersonic wind tunnel, computing lift and drag from measured shock angles and visualizing shock
structure with shadowgraph imaging. Wrote MATLAB scripts for oblique shock and Prandtl-Meyer
predictions and set up Ansys Fluent CFD. Theory, CFD, and experiment agreed within 1.7%.
Presented at the Purdue Spring Undergraduate Research Conference.
- Tools: MATLAB, Ansys Fluent, shadowgraph imaging, supersonic wind tunnel
- Poster: /docs/diamond-airfoil-poster.pdf

### Time-series database benchmarking for hypersonic flight data (Aug 2023 to May 2024)
Undergraduate data science intern, Stratolaunch. Approved to post.
Member of the comparative analysis team in a seven-student Data Mine group working with
Stratolaunch. Built a Linux-based benchmarking suite in Python and SQL to compare five time-series
database systems on query execution and data ingestion for high-speed flight test data. Our later
recommendation of DolphinDB improved ingestion and query speeds by 64%, and we presented the
findings to Stratolaunch. The poster shows our mid-year progress.
- Tools: Python, SQL, SQLite, Pandas, Linux
- Poster: /docs/stratolaunch-poster.pdf, linked as "Poster (mid-year, PDF)"

## Papers (coursework, labeled as such)
Intro: Group papers and reports written for aerospace coursework at Purdue and Universidad Carlos
III de Madrid. Compact list, no "my part" field. PDFs at /docs/<slug>.pdf.
1. Turbopump design and cavitation control in cryogenic rocket engines. Purdue AAE 33900,
   Aerospace Propulsion, Fall 2025. Group literature review. Review of how cryogenic turbopump
   designs from the 1970s to the 2020s, from NASA's inducer handbook to the LE-5, Vulcain, LE-9,
   and ISRO engines, have controlled cavitation.
2. Visualization and analysis of trailing edge vortices to evaluate winglet effects. Purdue
   AAE 33401, Aerodynamics Laboratory, Fall 2025. Group lab report. Dye visualization of wingtip
   vortices in a water tunnel, plus induced-drag calculations for a baseline wing and two winglet
   sizes. For this wing, the winglets increased induced drag at pre-stall angles.
3. Hybrid-electric turbofan aircraft propulsion systems. Universidad Carlos III de Madrid, Energy
   in Transport, Spring 2026. Group case study. Thermodynamic cycle analysis of an A320's CFM56
   turbofan and sizing of a parallel hybrid-electric version for a Madrid to Paris mission,
   including battery capacity and mass.
4. Aerodynamics of the UH-60A helicopter. Universidad Carlos III de Madrid, Helicopters and Other
   Aircrafts, Spring 2026. Group project. MATLAB model of the UH-60A main rotor, from momentum
   theory to blade element momentum theory in hover, plus a forward-flight trim solver. I built
   the mathematical model for the aerodynamics module.

## Experience
Order: Boiler Blackout, GE Aerospace, StandardAero, Research and Strategic Initiatives Analyst,
Purdue Space Program.

### Boiler Blackout, Purdue University (Aug 2026 to present, in progress)
Responsible Engineer, Aerodynamics. Summary: Owned the aerodynamic database behind Purdue's entry
in a national undergraduate hypersonic flight design competition.
I led aerodynamics for Boiler Blackout, Purdue's team in the UCAH Undergraduate Hypersonic Flight
Design Competition, and owned the aerodynamic database every other subteam designed against.
Hypersonic analysis carries large modeling uncertainty, so I built the database from two
independent panel-method solvers, CBAero and a MATLAB solver I wrote, to bracket it, then anchored
the result to CFD. The anchoring used Euler solutions for forebody pressure and viscous solutions
for skin friction. A recomputed friction model reproduced every viscous case within 5.4%, and a
held-out condition put the anchored table within 3% on lift and 8% on drag, where the unanchored
panel method ran 25 to 37% low on drag. I documented a sensitivity study bracketing seven modeling choices, including
boundary-layer state, friction model, wall temperature, and grid resolution.
I also computed pitch, directional, and roll stability along the flown trajectory, and corrected
the team's static margin definition to normalize by mean aerodynamic chord and reference the
aerodynamic center after a teammate flagged the inconsistency.
On the team side, I wrote our Rapid Iteration Design Process, the workflow that let four subteams
cycle through design iterations, and made sure each subteam understood its own role and its
handoffs to the others.
- Tools: CBAero, FUN3D, MATLAB, Python
- Figure: page 1 of /docs/rapid-iteration-design-process.pdf as an image. Alt: "Flowchart of a
  rapid design iteration: geometry, coefficient database, and trajectory feed four parallel
  analysis workstreams (GNC, structures, aerothermal, aerodynamics) into a design review gate."
  Caption: Rapid Iteration Design Process, with an "Open full size (PDF)" link. Scrolls sideways
  on narrow screens instead of shrinking. Image: src/assets/figures/rapid-iteration-design-process.svg
  (pdftocairo -svg, then svgo). Clicking the image also opens the PDF.
- Links to the Hypersonic panel-method solver page.

### Research and Strategic Initiatives Analyst, Edwardson School of Industrial Engineering (Spring 2025 to present)
One entry with three projects underneath.
- U.S. News rankings analysis (Spring 2025). Analyzed 10 years of ranking data for the top 100
  IE graduate programs across 50+ variables to find which factors move rank. Ran an independent
  Power BI study on department head tenure versus ranking across the top 18 programs, with
  regression and significance testing in R. Presented findings to the IE Advisory Council,
  including department leadership and industry executives. No poster link.
- Research complexity dashboard (Fall 2025). Built a data-driven way to measure the complexity of
  research proposals and investigators from proposal data: investigator roles, duration, proposal
  type, funding, submission activity, and award outcomes. Modeled it in Power BI with DAX,
  aggregating proposal-level data by investigator into normalized 0 to 1 metrics, and tested
  weighted scoring models for composite scores. Leadership feedback pushed the method toward
  collaboration factors, like the number of investigators and participating units.
  Presented at the 2026 Spring Undergraduate Research Conference.
  Poster: /docs/complexity-dashboard-poster.pdf, linked as "Poster (PDF)".
- Research-intelligence system (Fall 2026 to present). Moved from analysis to building an
  AI-assisted pipeline that surfaces funding opportunities, policy changes, and research
  developments so faculty don't have to watch dozens of agency sites. Links to the detail page.

### GE Aerospace (Jun to Aug 2026)
Test engineering intern, Component Test Enabling Hardware, Cincinnati, OH. Worked across three
concurrent test programs in GE's Product Validation group. Designed the air supply piping for an
R&D test rig through P&ID development, sized to operate from 90 down to 12 psig. Verified a
ballistic test support structure with Ansys FEA followed by bolted-joint and weld hand
calculations against the required impact load. Led fixture development to reproduce a field
failure on a four-week timeline, running design and manufacturing in parallel.
- Tools: Ansys, Siemens NX, Teamcenter, P&ID

### StandardAero (May to Aug 2025)
Component repair engineering intern, CFM56 engine line, Dallas, TX. Performed first article
inspections for six new repairs, working with CNC machinists and CMM operators to set measurement
procedures. Designed and procured five custom repair tools in Fusion 360, including a fixture that
let a flange repair be drilled, reamed, and bushed with the engine still on its gantry.
- Tools: Fusion 360, 3D printing, GD&T, FAI

### Purdue Space Program (Aug 2023 to May 2024)
Aerodynamics Engineer. Summary: Nose cone drag trade study and cross-team design coordination for a
subsonic rocket. Aerodynamics engineer on a Purdue Space Program team building a subsonic hybrid
propulsion rocket. Calculated drag coefficients in MATLAB across candidate nose cone shapes and
selected a spherically blunted tangent ogive as the best option, then validated the design in
OpenRocket. Coordinated the nose cone and body geometry with the propulsion, payload, and recovery
teams, since each set hard constraints on volume, center of gravity, and access.
- Tools: MATLAB, OpenRocket, Siemens NX

## Beyond engineering (separate page)
- Baseball. Played my whole life through high school, until senior year. Now I follow it closely
  as a Yankees fan. (Wording to confirm; noted in an HTML comment, not rendered.)
- DJing. I mix house music. SoundCloud or Mixcloud embed once a set is posted (HTML comment, not
  rendered).
- SMHclimate. Co-founded SMHclimate, a blog educating teens about climate change. It reached
  20,000 website views and built a statewide audience. Tools: HTML, JavaScript, GitHub Pages.
- Photography. Aviation and travel photos from trips. Gallery of 10 images.
  Photos go in public/photos/ (served as-is, no re-encoding) with EXIF/GPS stripped, listed in
  src/content/photos.yaml. Alt text required on every image.

## Entry schema (content collections)
title, org, role, dateStart, dateEnd (or "present"), status (optional: "In progress"),
summary (optional, 1 line; a skim that doesn't repeat the body, omitted if it can't add
anything), body (markdown), tools (array), links (array of {label, href}),
figure (optional {src, alt, caption}), section (project | research | paper | experience),
draft (optional, hidden in production builds).

## Assets the user will add later
None. (Résumé, posters, and papers are in public/docs/; photos in public/photos/.)
Until then each links to a visible TODO placeholder, not a broken link.
