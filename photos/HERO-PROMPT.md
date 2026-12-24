# Hero image: Gemini prompt

The hero is a full-bleed photo behind the headline. On desktop the headline sits on the
right, so the person must sit in the **left third** of the frame. On phones the photo is
cropped to a 4:5 portrait around the person (`object-position: 30% 40%`).

Generate at **16:9, the largest size Gemini offers** (at least 2400 px wide).

## Main prompt (woman)

```
Editorial fashion studio portrait of a young Nigerian woman with deep brown skin,
photographed from the waist up, standing in the left third of a wide 16:9 frame,
body turned three-quarters toward the right, calm confident expression, looking slightly
off camera. She wears a tall sculptural gele headwrap and a relaxed structured top, both
made from bold Ankara wax-print fabric in mustard yellow (#e0a62a), forest green (#34523a)
and cream (#f3ecda), with small touches of near-black. The background is a seamless,
perfectly flat, solid deep green (#223a28) studio backdrop with no gradient, no vignette,
no texture and no shadows on the wall. The right two thirds of the frame are empty
background, left clear for text. Soft warm key light from the right, gentle fill, natural
skin texture with visible pores, no retouched plastic look. Shot on an 85mm lens at f/4,
sharp focus on the face and fabric, high-end lookbook photography, muted, rich, natural
colour. No text, no logos, no letters, no jewellery with words, no props, no other people,
hands out of frame.
```

## Unisex variant (man)

ISOLA is unisex, so a second option is useful:

```
Editorial fashion studio portrait of a young Nigerian man with deep brown skin, from the
waist up, standing in the left third of a wide 16:9 frame, body turned three-quarters to
the right, relaxed confident expression. He wears a short-sleeve relaxed-fit shirt with a
matching fila cap, both in bold Ankara wax print in mustard yellow (#e0a62a), forest green
(#34523a) and cream (#f3ecda). Seamless, perfectly flat, solid deep green (#223a28) studio
background with no gradient, no vignette and no texture. The right two thirds of the frame
are empty background for text. Soft warm key light from the right, natural skin texture,
85mm lens, f/4, high-end lookbook photography. No text, no logos, no props, no other people,
hands out of frame.
```

## Tips

1. Generate 4 to 8 images and pick the one with the cleanest face, hands out of frame and
   the most fabric detail.
2. If the background has a glow or gradient, follow up with: *"Keep everything the same,
   but make the background one perfectly flat solid colour, hex #223a28, edge to edge."*
3. If the person drifts to the centre: *"Move her into the left third of the frame and
   leave the right two thirds as empty background."*
4. Check the hands, ears and the edges of the headwrap. Those are where AI images fail.
5. Save it as a JPG or PNG and send it over. It goes into `photos/source/`, gets an entry in
   `photos/manifest.json` with the credit "AI-generated image (Google Gemini)", then
   `npm run photos`, and `brand.hero.photo.src` points at the new file. Give each new hero a new output name (e.g. `hero-portrait-2`), because the image optimizer caches by file name.

The credits page will say the hero image is AI-generated, and it should be replaced by the
owner's own photo before the site goes live.
