---
title: Responsible Engineer, Aerodynamics
org: Boiler Blackout, Purdue University
role: Responsible Engineer, Aerodynamics
dateStart: 2026-08
dateEnd: present
status: In progress
summary: Owned the aerodynamic database behind Purdue's entry in a national undergraduate hypersonic flight design competition.
tools: [CBAero, FUN3D, MATLAB, Python]
order: 1
figure:
  src: ../../assets/figures/rapid-iteration-design-process.svg
  minWidth: 1100
  alt: "Flowchart of a rapid design iteration: geometry, coefficient database, and trajectory feed four parallel analysis workstreams (GNC, structures, aerothermal, aerodynamics) into a design review gate."
  caption: Rapid Iteration Design Process
  link:
    label: Open full size (PDF)
    href: /docs/rapid-iteration-design-process.pdf
links:
  - label: Hypersonic panel-method solver
    href: /projects/hypersonic-panel-solver
---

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
