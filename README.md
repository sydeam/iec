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

There are 25 distinct clients and ten component brands. The 19 client logos and ten brand logos come from the final PDF, saved as lossless WebP assets with original proportions and colors. Metrochem, DRDO and the four additional client names without supplied logos appear as text. Brands have their own gallery, separate from clients. Edit the `clients` and `brands` arrays in `app.js` to maintain these lists.

Existing product photography is retained. Distribution Boards uses the supplied `assets/distribution-boards.jpeg` image on its product card, detail page and relevant industry pages.

### Homepage hero image

`assets/hero-engineering.webp` is an original AI-generated IEC truck photograph, replacing the previous hero asset. It was created using the built-in image-generation tool and optimized to a 1024 × 1024 WebP. The homepage preloads it and retains responsive crops and rounded corners. This is an illustrative brand image, not a photograph of an actual IEC delivery.

Generation prompt:

> Create an original premium commercial photograph for the homepage of Industrial Electricals & Controls (IEC). Square composition, photorealistic true overhead drone view of a blue-and-white articulated container truck driving along a gently winding dark asphalt road through dense, lush green forest. The cab is azure blue. The long white container has a restrained azure-blue stripe and the exact large bold blue letters "IEC" painted clearly on its roof, readable from above. No red paint. Place the entire truck near the centre, slightly below centre, occupying about 45 percent of the image width; keep it fully inside the central area so landscape and square crops both work. The road curves diagonally through the middle, surrounded by rich natural foliage, realistic textures and soft daylight. Sophisticated editorial photography, convincing scale and perspective. No other words, logos, watermarks, borders or website interface. Do not reproduce a Danfoss image; create a distinct original scene.

Edit the `company` object near the top of `app.js` to update contact details:

- Primary phone / WhatsApp: +91 8500236688.
- Additional phone: +91 9440083166.
- Landline: 040 23095559.
- Location: the Google location link supplied in the new PDF.
- `email`: currently empty. Adding the approved email switches the form to a pre-addressed email in the visitor's mail app. Automatic email delivery would require a separately configured form service or backend.

## Pending supplied materials

- Project locations: the existing project map and its clearly labeled sample entries remain. Replace `sampleProjects` in `app.js` when actual deliveries are received.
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
