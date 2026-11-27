# AcousticBasis final QA

The approved room-section identity is installed in the shared site header and footer, the animated footer signature, sign-in and the Treatment Comparison workbench. The favicon uses the same mark.

## Browser verification

The production build was exercised in Chromium 159. All 27 intended routes loaded at 1440 and 390 CSS px. The header was also checked at 320, 663, 768, 900, 901, 960, 961 and 1024 px.

| Area | Result |
| --- | --- |
| Branding and navigation | Shared lockup and valid internal destinations on every route. The SVG favicon, three PNG sizes and Apple touch icon decoded and matched the supplied files. |
| Header spacing | At 901 px the first pass found the logo touching the desktop navigation. The compact menu now starts at 960 px. Clearance passed on both sides of the breakpoint. |
| Mobile footer | The first 390 px capture showed a clipped module link and a thin signature outline. Link labels wrap and the solid wordmark is legible on small screens. |
| Keyboard and touch | Opened the Platform dropdown, followed all four product links and confirmed Escape restores keyboard focus. Touch navigation reached the module detail page. |
| Motion | Replayed the hero, activated an evidence chapter, checked mobile reading order and confirmed the footer pointer fill. Both the site setting and system preference honor reduced motion. |
| Sign-in | Invalid email was rejected. An example address opened the confirmation with focus and led to the fictional workspace. |
| Treatment Comparison | The reviewer selected the installation source, approved the input change and downloaded a JSON record carrying the simulation label and open measurement question. The incomplete second case stayed open. |
| Intake | Paid evaluation, feedback and contact submissions showed their preview confirmations. Reset cleared the evaluation input. |
| Build and diagnostics | Production build and all four hosting tests passed. The final browser run recorded no console warnings, runtime errors or failed requests. |

The workbench uses fictional evidence. Authentication, intake and decisions run as browser-local previews. Production account access, submission delivery and analytics belong to the launch scope.

## Browser captures

- [Desktop homepage](homepage-1440.jpg)
- [Desktop footer with pointer reveal](footer-1440.jpg)
- [Mobile sign-in](sign-in-390.jpg)
- [Reviewed workbench at 1440 px](workbench-1440.jpg)
- [Reviewed workbench at 390 px](workbench-390.jpg)
