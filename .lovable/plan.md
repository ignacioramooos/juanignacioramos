# Globe, logo and hidden rocket

## What changes

1. **Three city dots at once.** Montevideo, Huntsville and Cannes all show on the Earth at the same time. The selected city keeps the large dot with its name; the other two are smaller, quieter dots. Switching stays exactly as now: the two arrow buttons, the keyboard arrows, the city buttons and the slider in "The Path So Far". Tapping a quiet dot also selects that city.
2. **"Mens et Manus".** The four-pointed star before it is removed; the words stay.
3. **"Drag to rotate".** The label and its arrows icon are removed. Dragging the Earth still works.
4. **Logo.** The Saturn drawing is removed; "JIR" stays as the link to the top of the home page.
5. **Orbit around the Earth.** The two rings and the travelling dot are removed. An orbit only appears as part of the hidden rocket (next point).
6. **Hidden rocket, rebuilt in 3D.** Holding the mouse on your name for three seconds launches a small 3D rocket from Uruguay on the globe. It lifts off straight, tilts east, leaves a thin fading trail, passes behind the Earth and settles into an orbit that draws itself as it flies. After about one lap everything fades out and the globe returns to normal. I am including this because your orbit answer depends on it; reject the plan if you want the old rocket kept.
7. **"The Path So Far".** The constellation chart and the slider stay as they are for now.

## Hidden surprises check

The code shows all five still connected: the key sequence that releases a storm of rockets, five clicks on the footer year, typing "bear" or "red" on the Services page, holding the mouse on your name, and the message in the browser console. The first build step is to trigger each one in the running site and fix any that fail.

## After the build, my reply will answer

- Why something was orbiting the Earth.
- Why the star chart and slider are there.
- Why Saturn was next to your name.
- Whether each hidden surprise works, from the check above.
- Ideas to replace the constellation while keeping the slider.
- Other ideas for the site.

## Technical details

- `src/components/atlas/Globe.tsx`: remove both `.orbit` SVGs and the satellite code. Render one pin per place, each projected every frame with `project()`; the active one gets the label, the others are buttons calling `select(i)` with a 44px hit area. Pins fade by `z` as today.
- `centre(index)`: replace the fixed offsets with a view centre pulled from the active city toward the midpoint of the three, so every place has `z` comfortably above 0 in all three views (Montevideo to Cannes is about 97 degrees apart, so a view centred on either hides the other). Dragging can still rotate cities out of view; double click and Home return.
- `src/components/atlas/earth.test.ts`: add a test that in each of the three views all three places are on the visible side (`z > 0.15`) and the active one is the closest to the centre.
- `src/components/sections/Hero.tsx`: remove the eyebrow SVG and the `.drag-label` span. `src/components/atlas/atlas.css`: remove `.drag-label`, `.eyebrow svg`, `.orbit` and `.brand svg` rules, including the hover rotation.
- `src/components/Navbar.tsx`: remove the SVG inside `.brand`.
- Rocket: new `src/components/atlas/Launch.tsx`, loaded only when triggered (three.js is already installed and used by the lab). A transparent canvas over the globe with an orthographic camera matching the shader's 0.82 globe radius; a depth-only sphere hides the rocket behind the Earth. Rocket built from simple geometry (body, nose, fins), warm engine glow in `--signal`. Path: radial ascent from Montevideo's current projected position, gravity turn eastward, blend into a circular orbit; trail as a fading line. The globe turns to Montevideo first if another city is selected.
- `src/components/EasterEggs.tsx`: the name hover trigger fires the new launch on the home page instead of the 2D rocket. Other surprises untouched. With reduced motion, the orbit line fades in and out without the flight.
- Project memory for the interactive elements is updated to describe the new rocket.

## Checks

- Tests for the globe views.
- In the browser at phone and desktop sizes: three dots visible in each view, switching by arrows, keys, buttons, slider and dot tap, dragging, page scrolling over the globe, and the rocket launch from start to fade-out.

## Optional ideas

- A long press on your name to launch the rocket on phones, where there is no mouse.
