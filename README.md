# BAPUSO BHAUSO POWAR JEWELLERS — Website Project

A responsive React + Vite jewellery showcase and customer-enquiry website. This is a product showcase, not an online shop: it has no cart, checkout, or online payments.

## Included

- Complete React source, components, styles, HTML entry point, and Vite configuration.
- `package.json`, `pnpm-lock.yaml`, and `pnpm-workspace.yaml` for reproducible dependency installation.
- The shop logo, all original shop-provided jewellery photographs used by the site, and the two silent MP4 website videos in `public/`.
- Locally bundled Cormorant Garamond, DM Sans, and Noto Serif Devanagari font files, with their open-font licenses.
- The existing project notes and Manus branding configuration.

The archive intentionally excludes `.git`, `node_modules`, build output, and machine-specific files. JavaScript dependencies are pinned in the manifest and lockfile and are installed in the steps below.

## Requirements

- Node.js 20 or newer.
- pnpm 11.25.0. Install it with `npm install --global pnpm@11.25.0` if it is not already available.

## Run locally

1. Extract the ZIP file to a folder on your computer.
2. Open a terminal in the extracted project folder (the folder containing `package.json`).
3. Install the locked dependencies:

   ```bash
   pnpm install --frozen-lockfile
   ```

4. Start the local development server:

   ```bash
   pnpm dev
   ```

5. Open the address printed by Vite, normally <http://localhost:5173>.

## Production build (optional)

Run `pnpm build` to create the production site in `dist/`. To preview that build locally, run `pnpm preview`.

## Notes

The photos, logo, display fonts, and silent videos are included locally in this project. Telephone and WhatsApp enquiry actions open your device's calling or WhatsApp application; these actions require an internet connection and/or a compatible app. `app.config.ts` retains the project's Manus branding metadata and is not required by the local Vite server.
