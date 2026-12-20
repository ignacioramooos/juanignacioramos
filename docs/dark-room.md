# The Dark Room

The landing page links three places in Juan’s story with a globe and a sky chart. The portfolio text stays in the existing sections and translation files. The experiments use local data and can run without access to Supabase.

![Desktop homepage with an interactive Earth centred on Montevideo](previews/home.jpg)

[Mobile homepage in Spanish](previews/mobile.jpg) · [Flight replay](previews/projects.jpg) · [Exploded condenser](previews/lab.jpg) · [Double pendulum](previews/pendulum.jpg)

## Exploring the site

| Location | Interactions |
| --- | --- |
| `/` | Drag the Earth, use the location arrows or focus the globe and use Left and Right. Home or a double click recentres it. Audio is opt-in and changes pitch with the location. |
| `/#journey` | Select a city or scrub the timeline. Hover, tap or focus stars to read their names and coordinates. |
| `/projects` | Play or scrub the flight, drag to rotate the projection and open the two disclosures for the original presets, controls and graphs. Selecting a point on any graph sets the same time in all four. |
| `/lab` | Rotate the assembly by dragging or with the arrow keys. Use the separation slider and select a component on the model or from the list. The fan runs on request. |
| `/lab?experiment=pendulum` | Vary the initial angle, release the pendulums or scrub all 24 seconds. After the tips diverge by one metre, jump back to that first sample. |
| `/contact` | A stack of wave traces responds to pointer position and field focus. The graphic reads no field values. |
| Gallery subdomain | Switch between filmstrip and grid. Select a photograph, tap again for a 2.5× detail view and move over the print to inspect it. Swipe at normal scale or use Left and Right to browse. Escape closes the viewer. Only published records appear. When the public feed is empty the gallery shows four exhibition photographs from the published Huntsville article with a link to the original essay. The main host retains the original redirect. |

## Interpretation

- The Earth uses a custom orthographic projection with stylised lighting. The orbit, atmospheric motion and faint decorative stars are for illustration. City clocks use browser time-zone data. The sky plates show selected catalogue stars in a tangent-plane projection. They are independent of current observing conditions.
- The original model rocketry project is described in the project archive. The web replay still uses the portfolio’s simplified two-dimensional point-mass equations. The interactive projection has independent horizontal and vertical scales. The tower shares the altitude scale. The nine-second playback compresses simulated time.
- The condenser is an original conceptual assembly based on the published project descriptions. Geometry, proportions and materials are illustrative. The figures below it belong to the 2020 solar still. The [thermoelectric reference guide](https://thermal.ferrotec.com/technology/thermoelectric-reference-guide/thermalref01/) describes heat transport in the Peltier module.
- The pendulum is an educational demonstration. It integrates two identical, undamped links using fourth-order Runge–Kutta with six integration steps per sample. The [double pendulum equations](https://myphysicslab.com/pendulum/double-pendulum-en.html) explain the model. Long-term paths of chaotic systems are sensitive to numerical precision.

## Runtime and privacy

The Earth uses a small WebGL shader with an on-demand Canvas 2D fallback. The lab imports Three.js only for the condenser and has a schematic fallback. The font files ship locally. Neither the globe nor the clocks request a visitor’s location.

The gallery and private résumé view retain their route-specific indexing preferences. The main portfolio remains indexable. The private view clears the legacy stored password, keeps the new value in component state, and cancels an outstanding document request when the view locks. A reload requires signing in again. Existing prefill links are supported and the query key is removed from the address bar after reading it. The referrer policy omits paths and queries. URLs can still be recorded by the initial HTTP request. Avoid sharing passwords in links.

The Drive document tree uses the existing Edge Function. The decks load on demand after unlocking the interface. Deck source and bundled assets remain in the public project. Keep confidential material in authenticated storage. No schema or Edge Function deployment is needed for these changes.

## Verification

Use Node and npm with the existing Vite environment configuration. Run `npm ci`, `npm test`, `npm run lint` and `npx tsc --noEmit -p tsconfig.app.json`. Run `npm run test:e2e` to build and preview on port 4173. The suite starts desktop and touch profiles using local Chrome. Set `PLAYWRIGHT_CHANNEL=chromium` to use a separately installed Playwright Chromium browser.

The browser tests intercept external requests and use fixtures for published work, gallery photos, the private view and lab entries. They exercise the interface without sending messages, opening personal Drive files or changing live data. For manual work run `npm run dev` and open the loopback URL printed by Vite. Use the same port with `gallery.localhost` for the subdomain layout.

## Sources and design references

- [NASA Earth Observatory, Black Marble](https://science.nasa.gov/earth/earth-observatory/earth-at-night/maps/) supplies the night map. [NASA Blue Marble](https://science.nasa.gov/earth/earth-observatory/the-blue-marble-true-color-global-imagery-at-1km-resolution/) supplies cloud coverage. [Texture credits](../public/atlas/credits.txt) include the source files and authors.
- [Crux catalogue](https://arcosmos.space/constellations/crux) and [northern sky reference](https://astronomy.hk/en/learn/find-polaris) informed the star plates.
- [Bruno Simon’s portfolio case study](https://medium.com/%40bruno_simon/bruno-simon-portfolio-case-study-960402cc259b) informed how the first screen teaches interaction. [Bartosz Ciechanowski’s Mechanical Watch](https://ciechanow.ski/mechanical-watch/) inspired the combination of direct manipulation and a single control for separating components.
