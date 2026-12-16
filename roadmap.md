# Roadmap

## Globe, logo and hidden rocket (15 Dec) — DONE
- [x] Three city dots visible in every view; switching by arrows, keys, buttons, slider and dot tap.
- [x] Removed star before "Mens et Manus", "Drag to rotate" label, Saturn logo, orbit rings and satellite.
- [x] Hidden rocket rebuilt as a 3D launch from Montevideo into orbit (mouse hold 3 s, long press on phones).
- [x] All five hidden surprises triggered and confirmed in the browser.
- [ ] Pending Juan's choice: what replaces the constellation chart (slider stays).

## iPhone touch correction
- [x] Suppress native highlights and selection on the globe and other custom gesture surfaces.
- [x] Gate desktop hover styling across shared controls, journey, projects, lab, and gallery.
- [x] Keep globe location buttons at least 44px on mobile and landscape.
- [x] Verify mobile/desktop gestures, navigation, keyboard focus, and layout at 320, 360, 402, 844, and 1280px; check Projects and Lab canvases.
- [x] Read other paths: shared navigation/buttons, private slide/document viewers, gallery gestures, and journey controls. Shared tap/hover rules cover these; gallery and custom canvases also received scoped protection. No server or stored-data changes apply to this visual rule.
- [ ] Confirm the blue rectangle is gone on Juan’s iPhone after the updated site is available.

## Rediseño visual (skills de diseño) — COMPLETO
- [x] Dirección "dark room" (design-taste-frontend, seed 1817372739): starfield como sala oscura, contenido como piezas iluminadas.
- [x] Hero: solo tipografía grande + starfield, texto en las cuatro esquinas, sin fotos.
- [x] About: biografía en tipo grande con retrato capitular, stats como datos impresos.
- [x] Experience: dispersión con pausas en grid de 12 columnas, expandibles con +.
- [x] Skills: lista activa expandible, sin fotos de stock.
- [x] Awards: nombres como una sola frase con nombre iluminado rotativo.
- [x] FeaturedIn: foto propia de Space Camp + cita.
- [x] Contact: tarjeta de visita sólida sobre el campo oscuro.
- [x] Footer: una sola línea quieta (easter egg del año conservado).
- [x] Motion: ease-out-expo, entradas escalonadas, pressable scale(0.97), reduced-motion, hover gating.
- [x] Verificación: lint del skill 0 FAIL, build OK, 8/8 tests, screenshots desktop+mobile.

## Ajustes post-rediseño (pedidos de Juan, 21 oct)
- [x] Hero CTA: "Enter the room" → "Enter" / "Entrar".
- [x] Subtítulo hero: "Aspiring aerospace engineer from Uruguay." (sin inventos, sin Cannes).
- [x] Swap HighlightReel ↔ About stats: números (4 idiomas, $35k, 4250, 3 honores) arriba; honores en About.
- [x] About: quitar foto bajo "Mind and Hand" (la foto de Space Camp solo en Featured In).
- [x] Educación: agregar bloque Lycée Stanislas CPGE MPSI (actual, Cannes), mantener Next Chapter.
- [x] Aplicar dirección "dark room" al resto del sitio (Services, Blog, Lab, Ideas, Documents rediseñados; Contact/Projects ya usaban secciones nuevas; Resume queda estilo Harvard a propósito).
- [x] Merge Echo into Cor Ad Cor everywhere (Echo was its beta), then publish
