# Project rules

- Gate hover-only styling by input capability, including Tailwind hover variants, to prevent sticky touch states.
- Suppress native tap highlights globally, but disable selection and touch callouts only on controls and custom gesture surfaces so portfolio text stays copyable.
- Custom globe and canvas gestures must retain vertical page scrolling, browser pinch zoom, and keyboard focus where keyboard controls exist.- Globe view centres come from `view()` in `atlas/earth.ts` and must keep every place on the visible side; the test in `earth.test.ts` guards it, so new places need a recheck.
- The hidden rocket is triggered by the `jir:launch` window event and its three.js scene (`atlas/Launch.tsx`) is lazy-loaded, so three.js stays out of the home page's first load.
- The globe's WebGL canvas uses premultiplied alpha and its shader writes premultiplied colour; iOS Safari paints straight-alpha canvases as an opaque coloured square.
