# Sidaray M S — AI/ML & Systems Engineering Portfolio

React 19, TypeScript, Tailwind CSS 4, Three.js, and Framer Motion. Built on the existing Sites/Vinext project.

## Run

Use Node.js 22.13+ and pnpm:

```sh
pnpm install
pnpm dev
pnpm build
pnpm exec tsc --noEmit --incremental false
```

## Main modules

- `app/data/projects.ts`: typed project case studies, optional verified HTTPS links, competency chips, and functional skill categories.
- `app/components/project-gallery.tsx`: responsive grid and keyboard-operable project cards, with unique shared layout IDs.
- `app/components/project-modal.tsx`: body portal, spring transition, shared card/title morph, scrollable case study, and action links.
- `app/components/skills.tsx`: categorized technical skills without proficiency bars.
- `app/space.tsx`: lazy-loaded Three.js backdrop with resource cleanup, motion pause, reduced-motion support, and visibility handling.
- `app/page.tsx`: hero, resume download, project gallery, skills, role details, education, and contact.
- `app/content.tsx`: resume-grounded background and legacy role-specific views, sharing project data.

## Modal behavior

The modal uses the existing Base UI-backed dialog components. `DialogPortal` is a React portal mounted below `document.body`. The primitive owns Escape/outside-click dismissal, focus trapping and restoration, and document scroll locking. Its unmount is deferred until Framer Motion's exit completes. The fixed layout root and scrollable layout container account for page/modal scroll offsets.

Card and title use matching `layoutId` values within a `LayoutGroup`. The case-study content enters at scale 0.85/opacity 0 using a spring with stiffness 300 and damping 25. Reduced-motion preferences disable shared spatial movement and scale animation.

## Resume and links

The Download Resume button serves `public/Sidaray_Resume_.pdf`. Replace that file with a revised PDF without changing its name, or update the `href` in `app/page.tsx`. Education sections show CGPA and percentages from the resume.

The user's GitHub and LeetCode profiles are linked in the footer and contact panel. RepoPilot, DocuMind, and Synthetic Image Detection link to their public repositories. Other repository and demo/video actions remain disabled and visibly marked “Not linked” until verified destinations are supplied. Set `githubUrl` and `demoUrl` in the relevant project record; never substitute the profile for an individual repository.

## Validation and release

Run the production build and type check. Browser interaction checks should cover all four cards, focus trapping, Escape/backdrop/close dismissal, focus restoration, scroll locking, reduced motion, mobile overflow, and resume download. These browser checks have not yet been performed.

The development preview runs locally at `http://localhost:3000/`. Pushing source to GitHub does not deploy the website.
