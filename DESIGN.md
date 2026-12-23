# Design

Dyed-thread colours of Uzbek ikat on a pistachio ground: flat, plain fields without patterns. Tokens live in `src/theme.ts`.

## Colour
- Ground `#EDF5D9`, cards white, text bottle green. Brand `#1B5E43`, action marigold `#FFC21A`, accent raspberry `#C4265E`.
- Units alternate through `tones`. Marigold means "press this". Green and red are kept for right and wrong.

## Type
Nunito 600–900. Screen titles 24–30, body 16–19. No small labels above headings.

## Shape
Every pressable surface is a `Push`: a face on a solid lower edge that sinks when held. No blurred shadows, no gradients. No patterns: the diamond motif was tried and rejected by the owner.

## Motion
- Interface: 60–320 ms, `cubic-bezier(0.23, 1, 0.32, 1)`; nothing starts from scale 0.
- The one picture a child looks at moves as the thing does: cars drive, fish swim (`word-picture.tsx`). Pictures that are answer options stay still. The kitten blinks, nods and wags.
- With reduced motion all of this stops.

## Layout
Phone: bottom tabs, exercise in the middle of the screen, main button at the bottom. From desktop width: side menu, path in the centre, daily goal on the right.
