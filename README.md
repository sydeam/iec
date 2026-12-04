# IEC — Industrial Electricals & Controls

A fast, mobile-first static website for IEC's electrical-panel manufacturing business.

## Tech stack

- Semantic HTML5
- Modern responsive CSS (mobile-first, no CSS framework)
- Vanilla JavaScript with clean, folder-backed routes
- Google Fonts: Manrope for headings and DM Sans for body text
- Optimized WebP assets extracted from the supplied company brochure
- Static hosting through GitHub Pages or any standard static host

There is no runtime framework, database or analytics package. Manrope and DM Sans load from Google Fonts. The contact form prepares a WhatsApp message for the visitor to review and send. It does not automatically send or store submissions. The company email remains pending.

The About page loads Leaflet and OpenStreetMap tiles only when its project map is needed. The rest of the site does not depend on the map libraries. The map requires an internet connection and retains attribution, filters, wheel zoom, touch pinch zoom and +/- controls.

## Content and contact settings

The final page copy is in `content.js`, transcribed from the SEO team's [Google Doc](https://docs.google.com/document/d/1bXDuFpLQE2kqSRnjQn8ZutdffPkIA5HF1qnlUtuHGiE/edit). Headings, paragraphs, card text and CTA wording are reproduced without rewriting. Section markers, keyword notes and developer directions are source annotations and are not displayed as website copy.

The final Doc supplies the homepage, three About pages, the industries overview, seven industry detail pages, the products overview, eight product detail pages, the clients page and the shared footer. The added industry route is `/industries/process-machine-automation/`. The contact page retains its existing form, as directed in the Doc, and now includes a Google location map.

No replacement detail copy was supplied for Distribution Boards. Its existing page remains at `/products/distribution-boards/` and is accessible through the product menu and relevant industry pages. The product overview contains the eight entries supplied by the writers, followed by Distribution Boards as the ninth card using its existing catalogue description.

Client and brand lists combine both the Google Doc and `IEC_Clients_and_Brands_Website_Document_FINAL.pdf`, following the client's clarification. Repeated organizations are consolidated under the fuller supplied name. For example, HP is represented by HPCL, and SAIL's repeated entries are combined with the Hyderabad / Vizag locations.

There are 25 distinct clients and ten component brands. The 19 client logos and ten brand logos come from the final PDF, saved as lossless WebP assets with original proportions and colors. Metrochem uses its supplied logo asset, and DRDO uses the logo from the official DRDO website. The four additional client names without supplied logos appear as text. Brands have their own gallery, separate from clients. Edit the `clients` and `brands` arrays in `app.js` to maintain these lists.

The eight panel illustrations are transparent product cut-outs edited from the existing site artwork; the dark rounded frames and white backplates have been removed from the image assets themselves. They remain illustrative images, not confirmed photographs of IEC's delivered products. Replace them with approved product photography when supplied. Distribution Boards uses the supplied `assets/distribution-boards.jpeg` image on its product card, detail page and relevant industry pages.

Product cut-out edit prompt used for the eight panel assets:

> Remove the dark navy/black rounded outline and rounded white card/backplate behind the product, including the frame's cast shadow. Isolate the complete electrical panel assembly and its subtle natural grounding shadow on a genuinely transparent background. Preserve the panel as closely as possible: same cabinet design, components, switches, labels, proportions, viewing angle, lighting and full uncropped silhouette. Keep the original canvas aspect ratio and approximately the original on-canvas scale and position; do not zoom or crop. No border, rounded rectangle, white card, added text or objects, redesign or watermark.

### Homepage hero image

`assets/hero-engineering.webp` is an AI-generated IEC truck photograph, updated to a taller, more distant aerial view and optimized to a 1024 × 1536 WebP. The homepage preloads it and retains rounded responsive crops. This is an illustrative brand image, not a photograph of an actual IEC delivery.

Original source prompt:

> Create an original premium commercial photograph for the homepage of Industrial Electricals & Controls (IEC). Square composition, photorealistic true overhead drone view of a blue-and-white articulated container truck driving along a gently winding dark asphalt road through dense, lush green forest. The cab is azure blue. The long white container has a restrained azure-blue stripe and the exact large bold blue letters "IEC" painted clearly on its roof, readable from above. No red paint. Place the entire truck near the centre, slightly below centre, occupying about 45 percent of the image width; keep it fully inside the central area so landscape and square crops both work. The road curves diagonally through the middle, surrounded by rich natural foliage, realistic textures and soft daylight. Sophisticated editorial photography, convincing scale and perspective. No other words, logos, watermarks, borders or website interface. Do not reproduce a Danfoss image; create a distinct original scene.


Hero framing edit prompt:

> Use case: photorealistic-natural. Asset type: tall portrait hero photograph for a premium industrial electrical company website. Edit the supplied IEC truck photograph by widening the aerial view and extending the frame vertically so the truck appears smaller in a longer, more distant bird’s-eye shot, surrounded by substantially more forest and road above and below. Keep the same single blue cab and white container, centered horizontally on the winding road, with the exact blue “IEC” wordmark clearly legible on top. Preserve the natural dense green forest, dark road, daylight realism and premium photographic look. No additional vehicles, buildings, words, logos, watermarks or interface. Do not alter the website text; only create this image.

### Industry imagery

The six following WebP photographs were generated with the built-in image-generation tool. They are representative illustrations, not photographs of IEC's factory or customer projects.

#### `assets/industries/manufacturing.webp`

> Use case: photorealistic-natural. Asset type: homepage and industry-page editorial image. Primary request: a realistic electrical-panel manufacturing workshop in India, with a large open industrial control cabinet being carefully wired on a clean workbench, cable ducts, copper busbars and tools visible. No readable text or logos. Composition: wide landscape-feeling square photo with cabinet filling the right two-thirds and a softly lit workshop on the left, crop-safe. Style: premium natural commercial photography, honest and precise, subtle daylight, balanced neutral steel and IEC azure-blue accents. Avoid stock-photo posing, clutter, text, logos, watermarks and UI.

#### `assets/industries/solar-renewable.webp`

> Use case: photorealistic-natural. Asset type: homepage and renewable-energy industry editorial image. Primary request: rows of blue photovoltaic panels at a utility-scale solar installation in India, with a compact electrical inverter and control enclosure in the foreground and low green hills under a clear morning sky. Composition: calm wide editorial view, crop-safe central subject, natural perspective. Style: premium realistic commercial photography, crisp but natural, blue and green palette. Avoid text, logos, watermarks, overly dramatic sky, people posing and UI.

#### `assets/industries/pharma-chemical-food.webp`

> Use case: photorealistic-natural. Asset type: homepage and pharmaceutical industry editorial image. Primary request: a bright, immaculate pharmaceutical manufacturing room with stainless-steel process vessels, clean pipework, valves and electrical control cabinets behind glass. Composition: elegant depth into the facility, crop-safe main equipment in the center, wide editorial feeling. Style: realistic premium commercial photography, soft clean white light, restrained steel, white and pale blue palette. Avoid people posing, text, logos, watermarks, medical symbols and UI.

#### `assets/industries/water-wastewater.webp`

> Use case: photorealistic-natural. Asset type: homepage and water-treatment industry editorial image. Primary request: a modern Indian water-treatment plant with circular clarifier basins, orderly pipework and pump equipment, with a small electrical control room visible in the foreground. Composition: expansive but uncluttered view, strong visual depth, crop-safe centered equipment. Style: realistic premium industrial photography in gentle daylight with natural water and blue tones. Avoid readable text, logos, watermarks, pollution, dramatic haze and UI.

#### `assets/industries/material-handling.webp`

> Use case: photorealistic-natural. Asset type: homepage and material-handling industry editorial image. Primary request: a modern distribution warehouse with a clean conveyor system, motor-driven rollers, organized pallet handling and a few industrial control enclosures in view. Composition: a strong conveyor line leads into depth, crop-safe centered scene, wide editorial feeling. Style: natural premium commercial photography, neutral steel with subtle blue accents and daylight. Avoid brand marks, readable text, logos, watermarks, clutter, posed people and UI.

#### `assets/industries/utilities-energy.webp`

> Use case: photorealistic-natural. Asset type: homepage and utilities industry editorial image. Primary request: a well-maintained electrical substation at the edge of an Indian city, with transformers, busbars, orderly switchgear and a clean service path under bright natural daylight. Composition: balanced wide view with key electrical equipment in the center, crop-safe. Style: realistic premium industrial commercial photography, confident blue sky and neutral steel. Avoid dramatic sparks, storm conditions, readable text, logos, watermarks and UI.

Edit the `company` object near the top of `app.js` to update contact details:

- Primary phone / WhatsApp: +91 8500236688.
- Additional phone: +91 9440083166.
- Landline: 040 23095559.
- Location: the Google location link supplied in the new PDF.
- `email`: currently empty. Adding the approved email switches the form to a pre-addressed email in the visitor's mail app. Automatic email delivery would require a separately configured form service or backend.

## Pending supplied materials

- Project locations: the About page map now includes the India and international locations supplied in the project locations PDF. Each marker links to its supplied map location.
- Award images: the approved recognition copy is present; no award photographs or details have been invented.
- Certifications: approved quality and document-category copy is present; certification files and images have not been invented.

The final copy replaces the old illustrative technical tables on the eight supplied product pages with the writers' overviews, features and applications. The unchanged Distribution Boards detail page retains its earlier illustrative configuration table.

The HTML/CSS/JavaScript site uses white page surfaces, a split home hero, responsive grids and a full-height scrollable mobile menu. Mobile navigation includes Escape-to-close, focus containment and background interaction locking.

## Local preview

Serve the repository root with any static web server, for example:

```powershell
python -m http.server 4173
```

Then visit `http://localhost:4173/`.

Clean URLs work locally and in production:

- `/about/`
- `/industries/`
- `/products/`
- `/clients/`
- `/contact/`

Each nested page has its own folder-backed `index.html`, so there is no `.html` or `#` in public URLs and direct page refreshes work on ordinary static hosting.

## GitHub Pages

1. Push the repository to GitHub.
2. Open **Settings → Pages** in the repository.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Select the required branch (normally `main`) and the **`/ (root)`** folder.
5. Save and wait for GitHub Pages to publish the site.

The website files now live directly in the repository root. The `.nojekyll` marker tells GitHub Pages to serve the files as a plain static website.
