import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTheme } from "./ThemeProvider";

// Bright star catalogue: [RA (hours 0-24), Dec (degrees -90 to 90), apparent magnitude]
const STARS: [number, number, number][] = [
  // Southern Cross, Centaurus, Carina, Eridanus
  [12.443, -63.10, .76], [12.52,-57.11,1.6], [12.795,-59.69,1.25], [12.252,-58.75,2.8],
  [14.660,-60.84,-.27], [14.063,-60.37,.61], [6.399,-52.7,-.74], [1.628,-57.24,.46],
  // Ursa Minor (Little Dipper)
  [2.53, 89.26, 1.97],   // Polaris
  [14.84, 74.16, 2.08],  // Kochab
  [15.73, 77.79, 3.00],  // Pherkad
  [16.29, 75.76, 4.23],  // Yildun
  [15.07, 71.83, 4.32],  // Urodelus
  [17.10, 86.59, 4.36],  // Epsilon UMi
  [16.77, 82.04, 4.95],  // Zeta UMi

  // Ursa Major (Big Dipper)
  [11.06, 61.75, 1.79],  // Dubhe
  [11.03, 56.38, 2.37],  // Merak
  [11.90, 53.69, 2.44],  // Phecda
  [12.26, 57.03, 3.31],  // Megrez
  [12.90, 55.96, 1.77],  // Alioth
  [13.40, 54.93, 2.27],  // Mizar
  [13.79, 49.31, 1.86],  // Alkaid

  // Cassiopeia
  [0.68, 56.54, 2.24],   // Schedar
  [0.15, 59.15, 2.28],   // Caph
  [0.95, 60.72, 2.47],   // Gamma Cas
  [1.43, 60.24, 2.68],   // Ruchbah
  [1.91, 63.67, 3.37],   // Segin

  // Cygnus (Northern Cross)
  [20.69, 45.28, 1.25],  // Deneb
  [19.51, 27.96, 2.23],  // Sadr
  [19.75, 45.13, 2.87],  // Delta Cyg
  [20.37, 40.26, 2.48],  // Gienah
  [19.50, 32.69, 3.08],  // Albireo area

  // Lyra
  [18.62, 38.78, 0.03],  // Vega
  [18.98, 32.69, 3.25],  // Sheliak
  [18.83, 33.36, 3.52],  // Sulafat

  // Aquila
  [19.85, 8.87, 0.76],   // Altair
  [19.77, 10.61, 2.72],  // Tarazed
  [19.10, 13.86, 3.36],  // Alshain

  // Boötes
  [14.26, 19.18, -0.05], // Arcturus
  [14.53, 38.31, 2.68],  // Izar
  [15.03, 40.39, 3.49],  // Muphrid

  // Corona Borealis
  [15.58, 26.71, 2.22],  // Alphecca

  // Draco
  [14.07, 64.38, 3.65],  // Thuban area
  [17.15, 65.71, 2.74],  // Eltanin
  [17.51, 61.51, 2.79],  // Rastaban
  [19.21, 67.66, 3.17],  // Grumium

  // Perseus
  [3.41, 49.86, 1.79],   // Mirfak
  [3.14, 40.96, 2.12],   // Algol
  [3.08, 53.51, 2.85],   // Delta Per

  // Auriga
  [5.28, 45.99, 0.08],   // Capella
  [5.99, 44.95, 2.62],   // Menkalinan
  [5.03, 43.82, 2.69],   // Theta Aur

  // Gemini
  [7.58, 31.89, 1.16],   // Pollux
  [7.75, 28.03, 1.58],   // Castor
  [6.63, 16.40, 3.06],   // Alhena

  // Orion (partially visible)
  [5.92, 7.41, 0.18],    // Betelgeuse
  [5.24, -8.20, 0.13],   // Rigel
  [5.42, -1.20, 1.69],   // Mintaka
  [5.60, -1.94, 2.23],   // Alnilam
  [5.68, -1.94, 1.77],   // Alnitak

  // Taurus
  [4.60, 16.51, 0.86],   // Aldebaran
  [3.79, 24.11, 2.87],   // Alcyone (Pleiades)

  // Andromeda
  [0.14, 29.09, 2.07],   // Alpheratz
  [1.16, 35.62, 2.06],   // Mirach
  [2.06, 42.33, 2.10],   // Almach

  // Pegasus
  [23.06, 28.08, 2.49],  // Markab
  [23.08, 15.21, 2.39],  // Scheat
  [0.22, 15.18, 2.83],   // Algenib

  // Leo
  [10.14, 11.97, 1.36],  // Regulus
  [11.82, 14.57, 2.14],  // Denebola

  // Scattered bright stars
  [6.75, -16.72, -1.46], // Sirius (low on horizon)
  [7.65, 5.22, 0.34],    // Procyon
  [16.49, -26.43, 0.91], // Antares (very low)

  // ── Additional edge/dim stars to fill sides ──
  [13.42, 10.96, 2.56],  // Vindemiatrix (Virgo)
  [12.69, -1.45, 2.74],  // Porrima (Virgo)
  [13.18, -23.17, 3.37], // Gamma Hydra
  [9.31, -8.66, 3.11],   // Alphard (Hydra)
  [8.16, -24.86, 3.61],  // Delta Vel area
  [22.10, -0.32, 2.90],  // Sadalsud (Aquarius)
  [21.53, 9.88, 2.91],   // Enif (Pegasus)
  [22.71, 30.22, 3.40],  // Iota Peg
  [20.43, -14.78, 3.05], // Dabih (Capricornus)
  [18.35, -29.83, 1.85], // Kaus Australis (Sagittarius)
  [17.56, 12.56, 2.08],  // Rasalhague (Ophiuchus)
  [16.00, -22.62, 2.29], // Dschubba (Scorpius)
  [8.74, 18.15, 3.52],   // Rho Leo
  [6.38, -17.96, 3.02],  // Mirzam (CMa)
  [21.74, 62.59, 3.35],  // Alpha Cep
  [22.49, 58.20, 3.21],  // Beta Cep
  [3.58, 31.88, 3.60],   // Delta And
  [23.63, 46.02, 3.53],  // Schedir area
  [1.62, 48.63, 3.57],   // Eta Cas
  [4.95, 33.17, 3.72],   // Epsilon Per
];

// A stereographic sky plate with a seeded field of decorative faint stars.
// Rasterize on resize instead of running a second full-screen animation loop.
export const StarfieldBackground = () => {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY,[200,960],[1,.29]);
  const ref = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const paint = () => {
      const w = window.innerWidth, h = window.innerHeight;
      const dpr = Math.min(devicePixelRatio,2);
      canvas.width = w*dpr;
      canvas.height = h*dpr;
      ctx.scale(dpr,dpr);
      let seed = 114;
      const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
      const star = (x:number,y:number,r:number,alpha:number) => {
        ctx.globalAlpha = theme === "dark" ? alpha : alpha*.56;
        ctx.fillStyle = theme === "dark" ? "#dce6fa" : "#303948";
        ctx.beginPath();
        ctx.arc(x,y,r,0,2*Math.PI);
        ctx.fill();
        if (r > 1.2) {
          ctx.globalAlpha *= .44;
          ctx.fillRect(x-r*3,y-.32,r*6,.64);
          ctx.fillRect(x-.32,y-r*3,.64,r*6);
        }
      };
      for (let i=0; i < w*h/920; i++) star(rand()*w,rand()*h,.25+rand()**3*.74,.15+rand()**2*.6);
      const centre = -35*Math.PI/180;
      for (const [ra,dec,mag] of STARS) {
        const a = (ra-14.3)*Math.PI/12, b = dec*Math.PI/180;
        const z = Math.cos(b)*Math.cos(a);
        const scale = Math.min(w,h)*.84 / (1+Math.sin(centre)*Math.sin(b)+Math.cos(centre)*z);
        star(w*.35+scale*Math.cos(b)*Math.sin(a), h*.5+scale*(Math.cos(centre)*Math.sin(b)-Math.sin(centre)*z),
          Math.max(.48,1.6-mag*.23),.72);
      }
    };
    paint();
    window.addEventListener("resize",paint);
    return () => window.removeEventListener("resize",paint);
  },[theme]);
  return <motion.canvas style={{opacity}} className="stars" ref={ref} aria-hidden/>;
};
