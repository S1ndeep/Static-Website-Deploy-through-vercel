# Beyond the Horizon · Visual upgrade

## Mobile live 3D

The campus view starts automatically on phones with WebGL 2. A lower-resolution mobile renderer and batched campus meshes reduce rendering work. Slow frames reduce resolution and ambient motion while scroll and camera controls remain active. The mobile toolbar offers Rotate campus and Pause motion in the opening section. Data Saver can start with artwork, with an option to try real-time 3D. [Mobile camera view](after/mobile-campus-rotated.jpg)

## Mobile layout correction

The homepage toolbar now sits below the opening content on phones and scrolls away with that section. The campus opening and admissions fallback assets contain only their 3D artwork, so the live headings, navigation and actions appear once. [Before](mobile-overlap-before.jpg) · [After at 320 px](mobile-overlap-after.jpg)

## Chanakya identity

The site's emblem is an original vector interpretation of Chanakya's traditional profile. The gold medallion appears in the header and footer, the browser icon, and the Apple touch icon. [Emblem](chanakya-emblem.png) · [Traditional artistic depiction](https://commons.wikimedia.org/wiki/File:Chanakya_artistic_depiction.jpg)

The release build and lint passed, and the official npm registry reported zero known vulnerabilities in the audited production dependencies. The browser suite covered 13 routes and nine viewport widths across Chrome, Edge, Firefox and WebKit in iPhone emulation. Axe reported zero violations in the audited states. The release lab run measured largest contentful paint at 0.82 s on desktop and 1.70 s on throttled mobile. Software WebGL drew 2.8 and 6 frames per second in the opening sample. Physical-device rendering remains unverified. [Release verification](verification.json)

## Campus-led opening

The homepage again opens on the actual 3D campus model. It restores the original headline hierarchy and establishes the composition with warmer façade light and a dark backdrop. The opening camera flows into campus discovery. The homepage closes with a second view of the campus. Both chapters use stills rendered from their 3D scenes for their responsive fallback artwork. [Desktop](after/desktop-arrival.jpg) · [Mobile](after/mobile-arrival.jpg) · [Mobile with WebGL disabled](after/fallback-mobile-arrival.jpg)

The archived comparison and overview images below document the preceding redesign.

## Baseline and direction

The existing production build was captured before edits, in desktop, mobile and WebGL-disabled mobile sessions. The earlier site’s fallback displayed a campus image in the achievement and academic chapters. Heavy gradient overlays, a softened photo treatment and narrow lighting made many of the live subjects harder to distinguish. Desktop and portrait initially shared the same campus model and similar opening composition. The [before captures](before/) include eight chapters for each of the three modes.

The reference review focused on sequential reveal, spatial continuity and how to make an interactive object readable in its own frame. The redesign uses a different composition and original artwork. Lusion describes a narrative use of 3D, Bruno Simon presents a continuous interactive world with quality options, and Apple uses separate product compositions for individual features. Active Theory’s site requires its JavaScript experience. Awwwards was unavailable through the browser retrieval used in the audit. [Lusion](https://lusion.co/) · [Bruno Simon](https://bruno-simon.com/) · [Apple Vision Pro](https://www.apple.com/apple-vision-pro/) · [Active Theory](https://activetheory.net/) · [Awwwards](https://www.awwwards.com/)

## What changed

- A linear-to-sRGB ocean shader renders moving surface normals, warm reflections, a luminous horizon and moving cloud banks. The composition moves from blue-hour water through the campus and its gates, and returns to warmer light in the admissions chapter.
- The model retains its blue corridors, coral bands, white entrance and yellow buses. Added window sills and lintels, roof seams, gate spindles, finer terrain texture and contact shading make the campus legible at closer range. The transport chapter has a separate detailed bus with visible trim, lights, side windows and rotating wheels.
- The archive, academic, technology, learning-stage, achievement, activities and leadership scenes have separate geometric environments and color grades. The processor, robot, molecule and orbital models can be selected with HTML controls. This moves the desktop and portrait viewpoint and gives a textual explanation when WebGL is unavailable.
- Portrait scenes place the visual subject below their main text, with separate camera distance, height and framing. The chapter selector supports touch and keyboard. The fallback uses a distinct illustration for every chapter, swaps only after decoding, and preloads the next illustration when data saving is off.
- The campus geometry is built as visitors approach it. The scene retains a single renderer and releases exhibit geometry when the chapter changes. Desktop hardware can use a baked environment map, cached planar reflection and shadows. Lower tiers tune particle density, rendering scale and water detail. A lost context returns to the current chapter’s illustration.
- The inner routes keep their original institutional content, navigation and admissions. The generated sports, arrival, ocean and transport images support route-specific compositions. Real school photography is shown in the campus, student-life and transport content without the earlier brightness filter. School contact actions still prepare WhatsApp and email drafts.

## Artwork and provenance

The two asset atlases were created with built-in ImageGen. Each contains six equal panels. The atlas panels were split, encoded as WebP, and given manually chosen portrait crop centres so the objects retain their identity on a phone. The [first atlas](atlas-0.jpg) contains the ocean, campus, gate, legacy, academics and technology. The [second atlas](atlas-1.jpg) contains the learning journey, award, student life, leadership, bus and admissions horizon. The 24 resulting files are in [public/images/visual-upgrade](../../public/images/visual-upgrade/).

The campus and bus artwork are conceptual. The actual campus photographs informed the 3D architecture. The technology and sports exhibits are illustrations of concepts. They do not document school equipment or facilities. The result is attributed to the school. Procedural assets and shaders are authored in this workspace. The digit outlines in scenes retain their [Helvetiker license](../../src/components/world/figure-type-LICENSE.txt). The original supplied photographs and their route uses are recorded in the [photograph inventory](../assets.md).

### ImageGen prompts

1. Create one asset atlas comprising six independent cinematic CGI frames in a precisely equal 2-column by 3-row edge-to-edge grid with no gaps, border, labels, text, logos or people. Each panel is a clean wide landscape image designed to crop centrally to portrait too, keep focal subject centered. Premium photoreal architectural film with genuinely visible detail, high contrast and deep midnight blue blacks around luminous subjects. TOP LEFT: silvery blue Bay of Bengal ocean waves at low dawn, warm horizon low over water, subtle clouds. TOP RIGHT: aerial three-level traditional school in rural coastal Andhra, long blue building with repeating open corridors and thin lime trim, prominent coral balcony parapets, palms, yellow school buses, morning golden light, open grass and sand courtyard. MIDDLE LEFT: open curved blue iron entrance gates between two off-white pillars, revealed luminous corridor and tree within the same campus. MIDDLE RIGHT: vintage archival book pages, ink, brass compass, century oak texture and warm amber light, no legible words or dates. BOTTOM LEFT: beautifully lit blue and cream open book, golden armillary sphere, floating mathematical glass and planetary bodies. BOTTOM RIGHT: faceted silver robotic arm and crisp copper-and-cobalt microchip with radial conductor traces, lab-inspired conceptual exhibit. Strong color separation and professional sharpness.
2. One asset atlas of six independent horizontal original editorial CGI environments, precisely equal 2-column by 3-row grid, full-bleed tiles with no seams, borders, text, people or logos. Keep each subject near center for portrait crops. High detail and clarity with dark editorial backgrounds, illuminated objects. TOP LEFT: curved paper path winding between four conceptual sculptural objects inspired by childhood learning, glass sphere, book, atom and prism, soft sapphire light. TOP RIGHT: antique gold academic cup trophy on dark velvet plinth, hint of confetti flakes, warm glowing highlights, subtle architectural arches. MIDDLE LEFT: basketball, open blank sketchbook, colored pencils and painter palette on cerulean sporting court with dramatic clear sunbeams. MIDDLE RIGHT: two sculptural polished brass arcs over textured archival papers, muted blue and tobacco palette, leadership metaphor, no portraits. BOTTOM LEFT: recognizable yellow Indian school bus on a winding palm-lined coastal village road at warm sunrise. BOTTOM RIGHT: expansive calm luminous ocean sunrise, blue hour melting into apricot over the horizon, cinematic silver champagne waves, exceptionally clear.

## Browser captures and verification

The [before-and-after comparison](comparison.jpg) puts the previous site on the left and the redesign on the right, with desktop above portrait mobile. The chapter overviews show [desktop live WebGL](desktop-overview.jpg), [portrait live WebGL](mobile-overview.jpg) and [the twelve portrait fallbacks](fallback-overview.jpg). The [inner-page overview](route-overview.jpg) and [scroll-through recording](scroll-through.webm) show the site running from the local production build. Full-resolution captures are in [before](before/) and [after](after/).

The earlier review confirmed WebGL 2 and actual drawing on desktop, portrait and landscape. It checks chapter navigation, educational object focus, context loss recovery, the campus landmarks and admissions contact workflow. The audit covered 13 routes, nine viewport widths and four browser engines or distributions. Axe reported zero violations in the audited route states.

| Earlier local lab measurement | Desktop | Throttled portrait mobile |
| --- | ---: | ---: |
| Largest Contentful Paint | 0.63 s | 1.68 s |
| Cumulative Layout Shift | 0.001 | 0 |
| First observed live scene | 1.00 s | 5.10 s |
| Observed canvas draw rate | 8.8/s | 24.2/s |
| JavaScript transferred during initial measurement | 334 KB | 329 KB |
| Opening WebP transfer | 64 KB | 42 KB |

The mobile lab run used Chrome with 150 ms latency, 1.6 Mbps down and 4× CPU throttling. Both Chrome lab runs used software WebGL. The measurements represent one sample of the opening. Canvas draw rate varies with viewport size, scene and GPU.

## Local snapshot and limits

Before edits, the existing working tree and untracked source/assets were preserved in the separate Git repository `C:/Users/ASUS/AppData/Local/Temp/sri-chanukya-before-visual-3wbJHg`, branch `before-visual-upgrade`, commit `5eadded0373a1d658df22c99cd0877127ecb9551`. This preserved the previous version without changing the project's active branch or index.

The campus reconstruction is approximate, especially for undocumented rear elevations. Draw-rate and visual tests use a local software WebGL renderer and browser emulation. GPU performance on physical phones and field Core Web Vitals remain unverified. The implementation is local.
