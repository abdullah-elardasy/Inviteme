# Gallery Photos

Drop your 4 wedding photos here and name them exactly:

```
photo-1.jpg
photo-2.jpg
photo-3.jpg
photo-4.jpg
```

Then open `src/config/weddingData.ts` and set:

```ts
const LOCAL_GALLERY = true
```

Vite copies the entire `public/` folder verbatim into the build output, so the
paths `./assets/gallery/photo-N.jpg` resolve correctly with `base: './'` in both
the dev server and production build.

## Recommended photo specs

- Aspect ratio: portrait (4:5 or 3:4) works best in the carousel
- Minimum width: 1 200 px (the carousel shows up to ~430 px wide on mobile)
- Format: JPG at 80–85 % quality is a good size/quality tradeoff

## Cropping notes (objectPosition)

Each gallery entry in `weddingData.ts` has an optional `objectPosition` field
that shifts the visible area of the 4:5 carousel crop. Adjust the percentages
(horizontal% vertical%) until the subject is framed nicely:

- `'50% 20%'` → keep the top of the photo visible (faces, sky)
- `'50% 80%'` → keep the bottom of the photo visible (feet, floor details)
- `'30% 50%'` → shift left of centre
