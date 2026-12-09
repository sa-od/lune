# LUNE design system

Daylight: open sky above, meadow below, the bottle as the subject. Taken from the home page (`public/index.html`) and first applied in `src/app/collection/`.

## Colour

| Role | Value |
|---|---|
| Ink | `#10263d` |
| Soft ink | `#33495f` |
| Cloud (page ground) | `#f7fafc` |
| First screen | warm `#f0b676` (Jupitor side) to sea `#93c0ea` (Pluto side), fading to cloud |
| Meadow (closing band) | `#456c24` to `#2c4a18`, white text |
| Jupitor | `#7d430c` |
| Pluto | `#1b4f7e` |

## Type

Helvetica Neue, Helvetica, Arial, as on the home page. Headings are regular weight, sentence case. The wordmark and perfume names are uppercase with wide tracking (0.16em to 0.25em). Do not put small labels above headings.

## Components

- Buttons: pills, at least 44px tall. WhatsApp is filled, Instagram is outlined.
- Photos: 4:5, 14px corners, soft downward shadow in the perfume's colour. Three each. Jupitor: `golden`, `amber`, `smoke` (soft honey light, no flames or dark backgrounds). Pluto: `shore`, `citrus`, `splash`. Something real overlaps each bottle's base. Prompts in `IMAGE_PROMPTS.md`.
- Motion: bottle photos open once on load; photo changes cross-fade.
- Note drawings (`NoteArt.tsx`): 48px box (40px on phones), 1.6 stroke in the note's colour with a 20% fill.
- Atmosphere: drifting smoke behind Jupitor (paused off screen, still for reduced motion), a drifting sea breeze behind Pluto.

## Content rules

No prices, reviews or other brands' names. Phone layout comes first.
