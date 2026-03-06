# UI Polish Design — Bold & Modern (Gradient + Glassmorphism)

**Date:** 2026-03-05
**Status:** Approved

## Goal

Upgrade the visual polish of the URL shortener UI without changing layout or functionality. Direction: bold & modern with a gradient hero and glassmorphism card aesthetic.

## Color & Background

- Full-viewport animated gradient: `indigo-900 → violet-700 → pink-600`
- CSS keyframe animation slowly shifts the gradient angle for a living background
- Subtle noise texture overlay for depth (CSS or SVG-based)

## Typography

- Heading: large, bold, white — "Make it itsy bitsy."
- Subtext: medium weight, `white/70` — short descriptor line
- All body text white or white/70 on the dark background

## Form Card (ShortenForm)

- Container: `bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl`
- Input: `bg-white/15` with white placeholder and text, no hard border — focus state shows a glowing white ring
- Submit button: solid white fill with dark text for maximum contrast against the glass

## Result Card

- Same glass treatment, slightly elevated: `bg-white/20`
- Short URL displayed large in white
- Copy icon button in white
- QR section below with a subtle divider

## Micro-interactions

- Input focus: glowing white ring (`ring-white/50`)
- Button hover: `scale-[1.02]` + brightness lift
- Result card entrance: slide-up + fade-in (`animate-in slide-in-from-bottom-4 fade-in`)
- Copy button: brief green check icon flash (2s timeout, existing pattern)

## Files to Change

- `app/globals.css` — gradient keyframe animation, noise texture
- `app/page.tsx` — background, hero heading/subtext, page layout
- `components/ShortenForm.tsx` — glass card, input, button, result card styles
