# Beyond the Horizon · Design and implementation

## Creative review

The prior homepage used a large campus photograph, an ivory editorial layout and a separately activated campus explorer. That hierarchy made live 3D a secondary feature.

All three alternative openings were rendered in Chrome using WebGL and the same underlying school geometry. The working query parameter is available for side-by-side review.

| Alternative | Composition | Review |
| --- | --- | --- |
| [Coastal campus](prototypes/coastal.jpg) | Low approach across the ocean toward the gate | Strong entrance landmark, with a shallower architectural silhouette |
| [Architectural island](prototypes/island.jpg) | Elevated view across the courtyard over a graphite plinth | Selected. The three levels, palms, central tree, gate and buses read together immediately |
| [Learning environment](prototypes/learning.jpg) | Frontal campus view with a robotic arm, book and network appearing above it | Strong academic imagery, carried into its own chapter so the opening belongs to the school |

The selected island was refined with cooler facade materials, amber windows, a broader silhouette, a layered foundation, denser tree crowns, blue moonlight and reflected highlights. The actual building and campus markers informed the geometry. The ocean and architectural island are conceptual imagery. The site makes no claim that the school is beachfront.

## How the scene works

- The App Router prerenders all thirteen pages. The homepage uses one sticky canvas and ten sections of HTML. Scroll position drives eased camera poses and a shared lighting environment. The camera travels toward the gate and the two gate leaves open as the visitor passes into the courtyard. Chapters change to sculptural years and scores, an open book, an atomic model, a robotic arm, a network, a basketball and an artist's palette.
- The world uses the project's existing Three.js renderer and procedural geometry, including reusable instanced architectural elements. A single renderer shares the scene, materials and disposal logic. Native scroll and browser animation frames drive the camera without blocking touch scrolling.
- High quality uses a throttled planar reflection, a 1024-pixel shadow map, material lighting and additional particles. Standard quality simplifies these effects. Minimum quality also reduces ground and tree detail and particle count. Sustained slow frames reduce pixel ratio and disable the reflection pass. The renderer stops outside the story or in an inactive document. Portrait screens use a wider, lower composition to make room for the headline and primary action.
- WebGL startup failure, context loss or a data-saving connection activates the illustration. Reduced motion keeps the real scene when supported and cuts between stable chapter views. The motion control pauses ambient animation. Fixed navigation and admissions links work independently of the canvas.
- The Campus route includes the existing orbit controls, selectable landmarks and photo views with a new night treatment. Academics has a selectable model viewer, and Achievements uses an extruded result sculpture. Remaining public pages share the graphite presentation, typography, navigation and dark form components.
- School contact and programme information, the school-reported 593/600 result and the three policy pages are preserved. Enquiry controls prepare messages for WhatsApp or email. The office still confirms the current intake year and actual pickup stops.

## Assets and permissions

- The institution's seven supplied exterior photographs informed the campus geometry. Selected existing photo assets appear as documentary context on Campus, Student Life and Transport. The [original asset inventory](../assets.md) maps the individual shots.
- The illustrated fallback is [campus-night.webp](../../public/images/midnight/campus-night.webp) and its portrait crop. Both came from a built-in ImageGen illustration, with no people or logos. The prompt is recorded below.
- The scene geometry, ocean shader, lighting and interaction code are authored in this repository. The extruded figures use only the required digits and slash from the Helvetiker bold Three.js example typeface. The bundled [font license](../../src/components/world/figure-type-LICENSE.txt) accompanies the subset. Inter and Newsreader retain their OFL notices.
- Founding year and the AP SSC result use the same school information as the earlier source audit. Portraits and historical photos require school approval. The conceptual learning equipment and trophy do not depict school inventory or a physical award.

> Generate a single ultra-wide, cinematic 3D architectural visualization as the fallback backdrop for a premium midnight-themed school website. An original miniature conceptual diorama at night, subject mainly in the right 60 percent, left 40 percent very dark navy-black negative space. A long, low three-level Indian school building with sky blue concrete, salmon coral floor slabs, thin moss green trim and repeated deep open-air classroom corridors glowing warm amber. The front has a curved blue wrought iron gate between two white pillars, sandy open courtyard with a broad central shade tree, three yellow school buses on the right, tall coastal coconut palms. The angular school ground slab is an artistic island suspended just above deep midnight ocean with silver-blue ripple reflections, mist and distant thin gold horizon. Fine professional PBR, physically based architectural visualization, sophisticated black/cobalt/gold grading, restrained cinematic lighting, atmospheric but bright enough to read the architecture. Full-bleed background, no text, no writing, no humans, no logo. Architecture should look like a real coastal Andhra school in proportion, not a modern office or palace.

## Snapshot and release

The previous working tree, including its uncommitted source and public assets, was copied to a separate local Git repository before editing. The branch is `previous-beyond-horizons`, commit `d9fd8ac9b0ad889970abf37c8c56f0cb0f2399f2`, at `C:\Users\ASUS\AppData\Local\Temp\sri-chanukya-previous-R1bvJc`. The original repository and Git index were left in their existing states. The original version runs from this snapshot with its own `npm ci`. The redesign is a local delivery.

The actual building dimensions and rear elevations remain approximate. Browser and responsiveness checks run through emulation on this machine. Device GPU performance, field Core Web Vitals and a complete manual accessibility review require separate verification.
## Visual references

- [Desktop opening](screens/01-desktop-live.jpg), [campus reveal](screens/02-campus-reveal.jpg), and [gate opening](screens/03-gate-opening.jpg)
- [Founding year](screens/04-legacy.jpg), [learning exhibits](screens/05-education.jpg), and [achievement sculpture](screens/06-achievement.jpg)
- [Mobile portrait](screens/08-mobile-live.jpg), [mobile campus](screens/09-mobile-campus.jpg), and [landscape](screens/10-mobile-landscape.jpg)
- [Fallback screenshot](screens/11-static-fallback.jpg), [route review](routes-overview.jpg), and [recorded walkthrough](scroll-through.webm)

## Final browser measurements

The production build and lint passed. All thirteen pages were visually reviewed, and the automated WCAG rule checks reported zero violations. The suite checked the homepage, campus, academics and admissions at nine widths from 320 to 1920 CSS pixels, and ran smoke checks in Chrome, Edge, Firefox and WebKit. Chrome confirmed live WebGL2 with draw calls in desktop, mobile portrait and mobile landscape. Forced startup failure and lost context activated the static illustration.

| Homepage lab measure | Desktop | Throttled mobile emulation |
| --- | ---: | ---: |
| Largest Contentful Paint | 0.63 s | 1.54 s |
| Cumulative Layout Shift | 0 | 0 |
| Live WebGL observed by the browser check | 1.12 s | 5.39 s |
| Median animation-frame interval | 16.7 ms | 83.4 ms |
| Initial JavaScript transfer | 328 kB | 322 kB |
| Fallback illustration transfer | 116 kB | 92 kB |

The mobile run combines 150 ms latency, 1.6 Mb/s download and 4× CPU slowdown with software WebGL. Largest Contentful Paint measures the browser-reported page content, and the WebGL timing records when the runner observed a healthy canvas. The slow mobile frame sample is a lab limit. Physical-device smoothness and field Core Web Vitals are unverified. The 1280 × 800 video was captured from the live desktop preview and runs for 17 seconds. [Machine-readable report](verification.json)
