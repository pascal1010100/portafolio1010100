# Portfolio case study drafts

Prepared 2026-12-02. Internal working copy; do not publish until permission, demo and visual evidence are confirmed. No private source links, personal information, client assets or unverified metrics are included.

## 1. Spiral Spirit Tattoo

**Title:** Spiral Spirit Tattoo — Editorial Artist Portfolio

**Short description:** A boutique artist website combining dark editorial design, a visual portfolio and a consultation journey through WhatsApp.

**Challenge:** Create an artwork-first experience that makes browsing and initiating a consultation straightforward across screen sizes.

**Solution:** Next.js and React implementation with an editorial visual direction, responsive artwork presentation, and a consultation flow that prepares a WhatsApp draft for the visitor to review and send.

**Outcome:** A consultation demo, not a confirmed booking platform. The site does not send messages or confirm appointments itself.

**Stack:** Next.js 16, React 19, TypeScript.

**Upwork skills:** Web Design, Responsive Design, Next.js, React, TypeScript.

**LinkedIn draft:** A boutique artist portfolio focused on editorial typography, artwork presentation and a clear consultation experience, built with Next.js, React and TypeScript.

**Publication gate:** Studio approval of biography, artwork, portraits and contact details; verify demo URL, current viewport behavior and screenshots. Avoid publishing an unapproved client identity or asset.

## 2. Taller Caos

**Title:** Taller Caos — Editorial Craft Experience

**Short description:** An editorial web experience presenting artisanal work and process, with an interactive creation brief.

**Challenge:** Communicate the character of handmade work while giving prospective customers a structured way to express an idea.

**Solution:** A React and TypeScript experience with browser-local brief state and a Cloudflare Workers build using Vinext. The brief does not require a database or its own personal-data storage.

**Outcome:** Implemented web experience with a documented lint, typecheck, build and rendered HTML test workflow. Current production availability and test results are not independently verified.

**Stack:** Next.js, React, TypeScript, Vinext, Cloudflare Workers, Tailwind CSS.

**Upwork skills:** Web Design, React, TypeScript, Front-End Development, Responsive Design.

**LinkedIn draft:** An editorial craft experience that combines a visual presentation of handmade work with an interactive creation brief and a lightweight deployment architecture.

**Publication gate:** Confirm approved public URL and brand/image rights, then validate the brief and capture desktop/mobile views.

## 3. The Birdcage — Professional Services Website

**Title:** Professional Services — Editorial Marketing Website

**Short description:** A modern English-language marketing website for fractional operations leadership and senior project management services.

**Challenge:** Explain complex service offerings through clear positioning, a coherent visual hierarchy and accessible contact paths.

**Solution:** Next.js, React, TypeScript, Tailwind CSS and Motion, with a documented Playwright verification workflow. The current documented contact path uses email and Upwork rather than an automated intake form.

**Outcome:** Local implementation; the repository documentation states it has not been approved for public release. Do not claim a live production site, completed contact automation or client results.

**Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS, Motion, Playwright.

**Upwork skills:** Landing Page, Web Design, Next.js, React, Responsive Design.

**LinkedIn draft:** An editorial marketing website for professional operations services, focused on positioning, service clarity and a direct contact journey.

**Publication gate:** Confirm client release approval and permission to use brand, screenshots and testimonials. Keep client identity and private materials out of public-facing drafts until authorized.

## Visual evidence checklist

For each approved project: capture a clean desktop hero at 1440px, a mobile viewport at 390px, and one key interaction; avoid contact details or personal data; record URL and capture date. Use actual screenshots, not generated mockups presented as product evidence. Verify asset rights before adding images to the public repository.

## Integration

Add approved entries to src/data/projects.ts, reconcile catalog/repositories.json if appropriate, preserve all existing cases, run build/typecheck and E2E checks, and review the preview before merging. Upwork and LinkedIn publication remains a separate action.
