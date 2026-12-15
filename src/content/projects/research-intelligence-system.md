---
title: Research-intelligence system for faculty funding
org: Edwardson School of Industrial Engineering, Purdue University
role: Research and Strategic Initiatives Analyst
dateStart: Fall 2026
dateEnd: present
status: In progress
summary: AI-assisted pipeline that surfaces funding opportunities, policy changes, and research developments for faculty.
tools: [Python, OpenAlex API, AI model (keyword drafting)]
order: 3
detail: true
---

The pipeline pulls publication data from the OpenAlex API and merges author records split across
multiple profiles. An AI model drafts keyword profiles for each researcher, Python scripts check
every phrase against the source text and flag generic terms, and a person reviews each list before
it's used. Federal opportunities come from a streaming parser I wrote for Grants.gov's
83,000-record XML extract, and a Python matcher scores them against the keyword lists.

I documented each decision and open question so the project runs on evidence, not on what looked
promising.
