import { rad } from "./earth";

// A small on-demand rasterizer for devices without WebGL. The spherical
// projection matches the shader so city pins stay registered when dragging.
export function softwareGlobe(canvas: HTMLCanvasElement, redraw: () => void) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const width = 1536,
    height = width / 2;
  const maps = ["night", "clouds"].map((name) => {
    const image = new Image();
    const data = new Uint8Array(width * height);
    image.onload = () => {
      const surface = document.createElement("canvas");
      surface.width = width;
      surface.height = height;
      const c = surface.getContext("2d");
      if (!c) return;
      c.drawImage(image, 0, 0, width, height);
      const pixels = c.getImageData(0, 0, width, height).data;
      for (let i = 0; i < data.length; i++) data[i] = pixels[4 * i];
      redraw();
    };
    image.src = "/atlas/" + name + ".jpg";
    return { image, data };
  });
  const [night, clouds] = maps;
  const clamp = (v: number) => Math.min(1, Math.max(0, v));
  return {
    draw(lon: number, lat: number, coarse: boolean) {
      const size = coarse ? 256 : Math.min(720, Math.round(canvas.clientWidth * devicePixelRatio));
      if (!size) return;
      if (canvas.width !== size) canvas.width = canvas.height = size;
      const bitmap = ctx.createImageData(size, size);
      const c = Math.cos(lat * rad),
        s = Math.sin(lat * rad);
      for (let row = 0; row < size; row++) {
        const y = (0.5 * size - row - 0.5) / (0.41 * size);
        for (let col = 0; col < size; col++) {
          const x = (col + 0.5 - 0.5 * size) / (0.41 * size);
          const rr = x * x + y * y;
          if (rr > 1.12) continue;
          const k = 4 * (row * size + col);
          const z = Math.sqrt(Math.max(0, 1 - rr));
          const light = clamp(0.58 * y - 0.56 * x - 0.3 * z + 0.2);
          if (rr > 1) {
            bitmap.data.set([112, 173, 248, 214 * light * Math.exp((1 - rr) * 48)], k);
            continue;
          }
          const u = width * (0.5 + Math.atan2(x, z * c - y * s) / (2 * Math.PI) + lon / 360);
          const v = Math.min(
            height - 1,
            Math.floor(height * (0.5 - Math.asin(Math.max(-1, Math.min(1, y * c + z * s))) / Math.PI)),
          );
          const index = v * width + (((Math.floor(u) % width) + width) % width);
          const value = night.data[index];
          const lamps = clamp((value - 46) / 180);
          const cloud = clouds.data[index] * (0.056 + light * 0.8);
          const rim = light * (1 - z) ** 3 * 400;
          const ocean = light * light * 110;
          bitmap.data[k] = 4 + value * 0.11 + lamps * 235 + cloud * 0.84 + ocean * 0.23 + rim * 0.46;
          bitmap.data[k + 1] =
            7 + value * 0.12 + lamps * (126 + lamps * 78) + cloud * 0.93 + ocean * 0.62 + rim * 0.72;
          bitmap.data[k + 2] = 11 + value * 0.13 + lamps * (40 + lamps * 92) + cloud + ocean + rim;
          bitmap.data[k + 3] = 255;
        }
      }
      ctx.putImageData(bitmap, 0, 0);
    },
    dispose() {
      maps.forEach((m) => {
        m.image.onload = null;
      });
    },
  };
}
