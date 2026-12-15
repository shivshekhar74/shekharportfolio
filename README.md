# Shivshekhar Patel portfolio

Static React, TypeScript, Vite and Tailwind CSS v4 site. Uses Framer Motion, Lucide and locally bundled variable fonts. No runtime services or API calls.

## Local development

Use Node.js 24 and npm. Run `npm ci` followed by `npm run dev`. Run `npm run build` for strict TypeScript validation and a production build. Use `npm run preview` to inspect the build. Deploy the contents of `dist/` at the domain root.

## Customization

- Edit the files in `src/data/`. Set `showPhone` in profile.ts to false to hide the number. Remove the number from the data as well if it needs to stay private. The contact form creates a mailto draft and requires a configured email app.
- Add the real PDF at `public/resume/Shivshekhar_Patel.pdf`, then restart Vite or rebuild. The header and hero detect it at build time.
- Replace `public/images/profile/PassportPhoto.jpeg` to update the portrait. Adjust object-position on .ring img in src/styles/globals.css to change the crop.
- Add optimized local images to `public/images/mobile-projects/` or `public/images/web-projects/`. Set each project's logo and screens in projects.ts to root-relative URLs such as `/images/mobile-projects/app-home.webp`. Use two portrait images for mobile apps and a desktop image followed by a portrait image for websites. The gallery uses all entries. Empty entries use labeled placeholders and category icons.
- Project groups 0, 1 and 2 represent mobile, web and innovation. Update the corresponding icon in Projects.tsx when reordering projects.
- Edit theme tokens in src/styles/globals.css and metadata in index.html. Navigation names correspond to lowercase section IDs. Technology SVGs are adapted from Simple Icons. Brand marks belong to their respective owners.
- Before publishing, check both themes, mobile navigation, project filters, dialog arrow keys and Escape, contact form validation, external destinations and any new assets.
