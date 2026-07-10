---
title: Administrators
description: Guidance for PractiseReady administrators.
---

Administrators configure and maintain PractiseReady for their organisation: who
has access, what "compliant" means for each role, and how the organisation's
structure and regulatory mappings stay current. This section covers the setup
and maintenance tasks that keep the rest of the app accurate.

## What you'll find here

Administrator tasks in PractiseReady generally fall into a few areas:

- **Staff and permissions** — create and edit staff records, assign job roles,
  mark leavers, and grant the **Staff**, **Assessor** or **Admin** role.
  PractiseReady decides what someone can do from these database records, not
  from Entra ID group membership — sign-in (Entra or a local account) only
  proves *who* someone is.
- **Assessor scope** — grant an assessor rights to a single competency, a whole
  framework, or the whole organisation, so the assessment screen only ever
  shows them what they're entitled to sign off.
- **Frameworks, competencies and requirements** — build and maintain the
  competency catalogue (frameworks → competencies → individual
  objectives/items), including bulk import from CSV, and attach each one to a
  role as a requirement with a reassessment interval.
- **Organisation structure** — maintain the organisation's unit tree (sites,
  divisions, teams, wards, or whatever vocabulary fits your organisation) and
  use it to scope who can see and update whose records. See
  [Org structure](/using/org-structure/).
- **CQC mapping** — map competencies (and individual items) to CQC quality
  statements so inspection readiness stays evidenced automatically. See
  [CQC preparedness](/using/cqc/).
- **Compliance oversight** — an organisation-wide compliance report and CQC
  readiness dashboard, for a picture across every team or unit rather than
  just your own.

A bootstrap administrator is granted access by email address when an
organisation is first set up, so there's always a way in before any staff
records exist. Once a first administrator is signed in, further admin,
assessor and staff permissions are managed entirely inside the app.
