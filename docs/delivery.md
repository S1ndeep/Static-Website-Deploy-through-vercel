# Sri Chanukya School · Local delivery

## Source review

The local App Router repository and the original campus photographs were compared with the school’s public site on 9 December 2026. The live sitemap listed ten public routes, all of which returned HTTP 200. The three policy routes were present as local work and returned 404 on the live site. Their local content, navigation links and sitemap entries are included in the redesign. The previous homepage listed supposed PDF and calendar resources that linked to ordinary site routes. Those destinations remain accessible. [Live school site](https://www.srichanukyaschool.com/) · [Live sitemap](https://www.srichanukyaschool.com/sitemap.xml)

- The repository and public site agree on the school’s address, English medium, state board, range of grades, founding year, leadership, contact numbers and published 2026 AP SSC result. The score is attributed to the school. The redesign avoids claiming a state record or state rank. Independent board documentation and additional selection results remain pending. [Published achievements](https://www.srichanukyaschool.com/achievements) · [Published school history](https://www.srichanukyaschool.com/about)
- The old homepage and admissions pages advertised different years. `confirmedAdmissionYear` stays unset until the office confirms its current intake. The content names programmes described by the school. A facilities and equipment inventory still needs confirmation. Published transport coverage is described as approximate, with the office confirming individual stops. [Published admissions](https://www.srichanukyaschool.com/admissions) · [Published academics](https://www.srichanukyaschool.com/academics) · [Published contact details](https://www.srichanukyaschool.com/contact)
- The former client form logged personal details and resolved a timer as a success response. The redesigned form prepares a WhatsApp message or email draft and explains that families send it from their chosen app. Call, email, maps and WhatsApp remain available directly. No production test messages were sent.
- The Android app and backend are separate from the public project. Public production availability of the app remains unconfirmed. The redesign preserves the local policy and account-deletion routes without linking to an unverified app listing.

## Creative direction

Two hero compositions use the same headline, copy and admissions controls. The campus-first composition uses the original courtyard photograph with deep ocean shading and warm editorial typography. The coastal-first composition uses a Bay of Bengal-inspired shoreline at first light and leads into the campus water-free environment as a separate illustration. The campus-first version was selected because the real building and vehicles give the school immediate identity. It can paint with a single responsive photo, and its actions are available before any scene loads. The shoreline is opt-in, with an immediate return control and a static reduced-motion treatment.

[Selected campus composition](previews/home-desktop.jpg) · [Coastal composition](previews/hero-coastal-alternative.jpg) · [Mobile composition](previews/home-mobile.jpg)

The homepage moves from the entrance to heritage, exploration, learning stages, future programmes, results, student life, leadership, transport and admissions. The 3D tour is available on the homepage and the campus route. Other routes use editorial photography, typography and accessible HTML. The future-programmes section uses typographic symbols. The available historical archive is limited to the founding year and the school-reported SSC result; approved historical and student-life photos are listed in the asset checklist.

## Architecture and reconstruction

- `src/app/` holds prerendered pages, document metadata, robots and sitemap. Shared layout, photo, admissions and editorial components live under `src/components/`. The site configuration and photo registry are under `src/data/`.
- The tour lazily imports Three.js and builds its geometry in the browser. The model separates the academic block, recessed corridors, structural bays, arched double gate, walls, mural wing, ground, vegetation and fleet. Repeated architectural members use instanced meshes. The ground uses a small generated texture and the scene uses one directional light and hemisphere fill.
- The model estimates scale and depth from front-facing photos. The approach is positioned relative to the gate in model space without a surveyed compass orientation. The back, roofs, window depths, exact landscaping and compound boundary are approximated. The miniature has no asserted geospatial connection to the shoreline illustration.
- Pointer and rendering capabilities, GPU texture limit, memory and CPU hints select high, standard or low rendering quality. Geometry, texture size, pixel ratio and shadows vary. Slow frames can reduce pixel ratio further. The tour renders on interaction or transition and pauses off screen. Loss of context restores the photo mode and landmark list. Keyboard controls can duplicate orbit and zoom, and reduced motion snaps camera changes.
- A protected Git directory prevented creating an isolated branch locally. The existing checkout retains the redesign as working-tree edits. The pre-existing changes to policy pages, footer links and sitemap are included in the resulting public interface.

## Production review, deployment and rollback

1. Start from a clean release checkout after reviewing and committing the intended diff, including the previously local policy routes. Save the currently deployed release identifier and keep its artifact available.
2. Install the lockfile using `npm ci` with supported Node. Run lint, build, and the documented browser suite. Confirm the school’s publication decisions and admissions-year setting before promoting a release.
3. On the school’s existing Next.js-compatible host, build with `npm run build` and serve with its established Next.js production workflow. For a conventional Node host, `npm start` starts that build. Keep the existing canonical domain. Validate the staged output, including contact destinations and the three policy URLs.
4. Roll back by promoting the previous host revision or building and serving the recorded prior source revision with its lockfile. Keep DNS, SSL and the Android infrastructure on their existing configurations.

The production website was used for read-only source review. The redesign was built and served locally.


## Verification

The production build on Next.js 16.5.1 and TypeScript checks passed. ESLint passed. The production npm audit reported zero vulnerabilities after updating Next.js and its transitive source-map dependency. A separate audit of the full toolchain reported development-only advisories, including one critical finding in cross-spawn.

Chrome rendered all 13 routes at desktop and mobile sizes. The homepage, campus and admissions were checked at 320, 360, 390, 430, 768, 1024, 1280, 1440 and 1920 px. Edge, Firefox and WebKit in iPhone emulation ran route and metadata smoke tests. Chrome verified keyboard navigation, Android-emulated touch, the five landmarks, orbit and zoom controls, forced WebGL startup failure and context loss, and WhatsApp and email draft URLs. Axe reported zero violations in the tested WCAG AA rules on the 13 routes and the loaded 3D controls. These checks do not constitute a manual WCAG conformance audit.

| Homepage lab measurement | Desktop Chrome | Throttled Android emulation |
| --- | ---: | ---: |
| Largest Contentful Paint | 0.78 s | 1.75 s |
| Cumulative Layout Shift | 0 | 0 |
| Observed interaction event | Below the 16 ms collection threshold or unobserved | 112 ms |
| Hero image transfer | 207 kB | 35 kB |
| Initial JavaScript transfer | 163 kB | 162 kB |
| Additional 3D JavaScript transfer | 145 kB on first use | Not measured |

The mobile test used loopback hosting, 150 ms latency, 1.6 Mb/s download and 4× CPU slowdown. The interaction event is a lab sample, not field INP. Browser device emulation and software WebGL cannot establish performance on actual Android or iOS hardware. Field Core Web Vitals, real-device GPU performance and a manual assistive technology review remain open.

[Machine-readable results](verification.json) · [Campus overview](previews/campus-3d.jpg) · [View after passing through the gates](previews/campus-courtyard.jpg) · [Admissions on mobile](previews/admissions-mobile.jpg)
