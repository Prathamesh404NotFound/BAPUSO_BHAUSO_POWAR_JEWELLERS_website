# BAPUSO BHAUSO POWAR JEWELLERS — Website Plan

## Product and implementation

Continue the attached React/Vite one-page showroom with Home, About Us, Collections, Gallery, Jewellery Videos and Contact Us. Preserve the official business name, confirmed phone/WhatsApp details and exact uploaded logo. The site remains a product-showcase/enquiry experience: no cart, checkout or payments.

**Original-media-only rule:** Use only the shop's original logo, uploaded photographs and MP4s. Never create or source substitute jewellery imagery, video, products, descriptions, prices, reviews or business facts. Preserve each uploaded source file byte-for-byte. Use exact public CDN URLs for the logo and photographs because private `/manus-storage/` paths did not load on the external Preview. The only video derivatives are silent site copies that retain each original video stream and omit its audio track. Display photos with `object-fit: contain`, descriptive alt text and lazy loading.

Map three uploaded photos to **Gold Necklaces** (two views of the pink-and-gold necklace and one ornate all-gold necklace); one dark-stone chain photo to **Gold Chains**; and both coin-necklace photos, including the branded-bust view, to **Traditional Jewellery**. Show only those three photographed categories as collection cards with zoomable galleries. Retain the other seven requested categories as compact text-only WhatsApp enquiry links and Contact-form options; do not render empty photo placeholders or a Coming Soon block. The Gallery contains only the six genuine shop photographs.

Preserve both supplied portrait MP4s—the original 360×640 video and the new 720×1280 attachment—as untouched source files. For the website, create a silent MP4 copy of each by copying its video stream and removing only its audio stream; do not re-encode, trim, crop or compress the video packets. Keep the copies at `public/videos/shop-video-silent.mp4` and `public/videos/shop-video-2-silent.mp4`, and reference them as `/videos/shop-video-silent.mp4` and `/videos/shop-video-2-silent.mp4` from `data.js`. Show both in responsive native `<video controls playsInline preload="metadata">` players with no autoplay and a browser-support fallback. No approved customer testimonials were provided, so omit the empty testimonials teaser and do not add quotes; a testimonials section can be added when approved reviews are supplied.

Use the exact logo in the header/mobile navigation, hero, About Us, footer, favicon and platform branding. Keep the prominent photo-led collection cards and a compact category-enquiry row. Preserve the validated WhatsApp form, truthful handoff, `tel:` links, floating call/WhatsApp actions and accessible mobile navigation. Add only verified social-profile links; none were provided.

### Project structure

- `src/App.jsx`: one-page sections, navigation, image-backed category features, compact enquiry links, portrait video, contact and footer.
- `src/data.js`: official name/contact, ten enquiry categories, six original photo mappings, original MP4 and truthful media metadata.
- `src/components/JewelleryCard.jsx`: reusable photo-backed collection card with Explore and WhatsApp actions.
- `src/components/Lightbox.jsx`: accessible zoom gallery and a neutral enquiry state for any unpictured category.
- `src/components/ContactForm.jsx` and `src/components/Brand.jsx`: validated WhatsApp handoff and original logo.
- `src/styles.css`: gold `#C9A44C`, white `#FFFFFF`, ivory `#FFFFF0` and champagne `#E8D5A3` surfaces; original un-cropped media and responsive portrait video.
- `index.html`, `app.config.ts` and `public/manus-routes.json`: accurate metadata, original-logo favicon and homepage route.

## Design

- **Design movement:** Modern Indian heritage editorial grounded in genuine shop photography.
- **Core principles:** Original media only; exact logo; no empty photo/review teasers; truthful enquiry paths; responsive clarity.
- **Color philosophy:** Gold on white and ivory with champagne accents. Leave the original logo's own colors unchanged without making maroon the dominant site color.
- **Layout paradigm:** Three prominent photo-backed features, a small text-link row for unpictured categories, a six-photo gallery and a natural-ratio portrait-video player.
- **Signature elements:** Original POWAR logo, fine gold rules and complete shop photographs shown without cropping or source edits.
- **Interaction philosophy:** Real photos open zoomable galleries. Other category names open contextual WhatsApp enquiries. Native video controls and verified contacts work without sending enquiries automatically.
- **Animation:** Preserve subtle transitions and reveal motion; honor reduced-motion preferences.
- **Typography:** Existing Cormorant Garamond editorial titles with DM Sans interface text.
- **Brand voice:** “Timeless Elegance. Pure Luxury.” and “Discover exquisite jewellery crafted to celebrate your most precious moments.”
- **Logo:** Use only the exact supplied POWAR JEWELS artwork; do not recreate, distort, recolor or replace it.
