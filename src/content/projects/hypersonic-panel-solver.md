---
title: Hypersonic panel-method solver
org: University hypersonic design competition
role: Led aerodynamics development
dateStart: 2026-08
dateEnd: present
status: In progress
summary: A panel-method solver that takes a surface mesh and returns force and moment coefficients across Mach, angle of attack, altitude, and sideslip, checked against exact theory.
tools: [MATLAB, Python]
order: 2
detail: true
verification:
  checked:
    - 21-check automated test suite
    - Shock tables agree with an independent Python Taylor-Maccoll / oblique-shock solver within 0.083%
    - Prandtl-Meyer expansion matches an independent solver to 4e-8
    - Cruciform symmetry identity (yaw response to sideslip mirrors pitch response to angle of attack) holds to 1e-9 without being enforced
    - Brute-force ray cast agrees with the fast shadowing algorithm, zero mismatches
  pending:
    - Validation against published open-literature data for standard shapes (in progress)
    - Python version with local browser UI (in testing)
---

Developed for a university hypersonic design competition. I led aerodynamics development.

Developed with AI assistance, verified independently.

## What it is

A panel-method aerodynamic solver that takes a surface mesh (STL) and returns force and moment
coefficients across Mach, angle of attack, altitude, and sideslip.

## Method

- Exact tangent-cone and tangent-wedge shock theory on windward panels
- Modified Newtonian as a fallback where no attached shock exists
- Prandtl-Meyer expansion on leeward panels
- Line-of-sight shadowing
- Per-panel skin friction
- Base pressure from a separated-wake estimate

## Versions

The original is in MATLAB. A Python version with a local browser UI is in testing.

## Bugs worth writing down

**A buried interior face.** A multi-body CAD export left an interior face that picked up
stagnation pressure and inflated axial force about 10x. It passed a naive watertightness check
because each body was closed on its own.

**Modified Newtonian on slender bodies.** Benchmarking against exact theory showed Modified
Newtonian under-predicting normal force by 16 to 44% on slender bodies, so the solver uses exact
shock relations wherever they apply.

## Demo

TODO: decide on an in-browser demo (Pyodide, hosted, or screen recording).
