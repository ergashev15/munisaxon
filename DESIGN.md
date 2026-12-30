# Design

Dyed-thread colours of Uzbek ikat on a pistachio ground: flat, plain fields without patterns. Tokens live in `src/theme.ts`.

## Colour
- Ground `#EDF5D9`, cards white, text bottle green. Brand `#1B5E43`, action marigold `#FFC21A`, accent raspberry `#C4265E`.
- Units alternate through `tones`. Marigold means "press this". Green and red are kept for right and wrong.

## Type
Nunito 600–900. Interface sizes are shared through `ui.type` in `src/theme.ts`: phone screen title 26/33, section 20/27, card title 18/24, body 16/23, secondary label 14/20. Exercise reading sizes remain separate. No small labels above headings.

## Shape
Every pressable surface is a `Push`: one flat face that shrinks to 97% while held. Main buttons are pills. No raised lower edge (it read as Duolingo), no blurred shadows, no gradients. No patterns: the diamond motif was tried and rejected by the owner.

## Motion
- Interface: 60–320 ms, `cubic-bezier(0.23, 1, 0.32, 1)`; nothing starts from scale 0.
- The one picture a child looks at moves as the thing does: cars drive, fish swim (`word-picture.tsx`). Pictures that are answer options stay still. The kitten blinks, nods and wags.
- With reduced motion all of this stops.

## Layout
Phone: bottom tabs, exercise in the middle of the screen, main button at the bottom. From desktop width: side menu, path in the centre, daily goal on the right.

Interface rhythm uses 8 px between items, 12 px within groups, 14 px card padding and 16 px between sections (`ui.space`). Compact cards preserve at least 48 px for primary controls. Russian interface copy wraps to its full height; text containers shrink within rows, and translated lesson labels increase the path spacing as needed. Profile metrics place their icon and value on the same first row, with the label underneath. Large system text switches narrow profile grids to one column.
