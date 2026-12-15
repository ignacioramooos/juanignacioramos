# Fix the iPhone globe highlight and related mobile interaction issues

## What the screenshot confirms

The iPhone screenshot shows a solid blue rectangle covering the globe’s square area, including the “Drag to rotate” caption. This is not the intended starfield background.

The current globe has selection disabled on its inner interactive element, but not on the surrounding `.world` area or caption. There is no explicit tap-highlight suppression in the inspected globe or global stylesheet. The exact Safari mechanism remains unconfirmed: the screenshot is consistent with a native touch highlight or selection artifact, not evidence of a broken Earth texture.

The opening section also has ungated hover styles, and its mobile location buttons shrink to 40px or 36px.

## Changes

1. **Remove the unwanted native highlight.** Explicitly suppress Safari’s tap highlight on the globe surface and its surrounding presentation area. Disable text selection and touch callouts only within this interactive globe area, leaving normal page content selectable. Keep the transparent background, Earth rendering, orbit lines, and caption intact.
2. **Preserve accessible interaction.** Keep globe rotation, vertical page scrolling, location controls, and keyboard navigation. Preserve a visible, palette-matched keyboard focus indicator; do not remove focus indicators globally or disable browser zoom.
3. **Correct related mobile controls.** Gate the opening section and navigation hover effects by mouse capability, while retaining active-state touch feedback. Give the mobile location buttons at least 44px touch targets without overflowing the footer. Check the menu and globe controls for the same highlight issue.
4. **Verify without redesigning.** Check tapping, dragging, scrolling past the globe, switching locations, opening the menu, keyboard focus, and layout at narrow mobile widths, landscape, and desktop. Review build diagnostics after the changes.

## Technical scope

Primary files: `src/components/atlas/atlas.css` and `src/index.css`. Change `src/components/atlas/Globe.tsx` only if inspection demonstrates that pointer handling also needs correction. Use capability-based CSS, not iPhone user-agent detection. Do not replace the globe, alter its shader, remove the starfield, or change portfolio content, routes, or private-space behavior.

## Acceptance criteria

- No blue rectangle after tapping, dragging, or long-pressing the globe on the user’s iPhone.
- The globe remains transparent outside Earth; orbit lines remain visible.
- Vertical scrolling and location selection still work.
- Keyboard focus remains visible, body text remains selectable, and pinch zoom remains available.
- Mobile controls do not overflow or stay in a simulated hover state after tapping.

Browser checks can verify layout and interaction regressions, but cannot conclusively reproduce Safari’s native touch highlight. Final confirmation requires the user to repeat the gesture on their iPhone after the updated version is available. If it persists, inspect the highlighted element and rendering state before expanding the fix.
