import source from "./earth.frag?raw";

export const rad = Math.PI / 180;
export const places = [
  { name: "Montevideo", lat: -34.9, lon: -56.17, zone: "America/Montevideo" },
  { name: "Huntsville", lat: 34.72, lon: -86.59, zone: "America/Chicago" },
  { name: "Cannes", lat: 43.55, lon: 7.02, zone: "Europe/Paris" },
];

const unit = (p: { lat: number; lon: number }) => [
  Math.cos(p.lat * rad) * Math.cos(p.lon * rad),
  Math.cos(p.lat * rad) * Math.sin(p.lon * rad),
  Math.sin(p.lat * rad),
];

/** Where the globe faces for a place: leaning toward it, with the other two still on the visible side. */
export function view(index: number) {
  const sum = [0, 0, 0];
  places.forEach((p, i) => unit(p).forEach((v, k) => (sum[k] += v * (i === index ? 2 : 1))));
  return {
    lon: Math.atan2(sum[1], sum[0]) / rad,
    lat: Math.asin(sum[2] / Math.hypot(...sum)) / rad,
  };
}

export function project(place: (typeof places)[number], lon: number, lat: number) {
  const a = place.lat * rad,
    b = (place.lon - lon) * rad,
    phi = lat * rad;
  const front = Math.cos(a) * Math.cos(b);
  return {
    x: Math.cos(a) * Math.sin(b),
    y: Math.sin(a) * Math.cos(phi) - front * Math.sin(phi),
    z: front * Math.cos(phi) + Math.sin(a) * Math.sin(phi),
  };
}

export function createEarth(canvas: HTMLCanvasElement, redraw: () => void) {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    premultipliedAlpha: false,
    antialias: false,
    depth: false,
  });
  if (!gl || gl.getParameter(gl.MAX_TEXTURE_SIZE) < 3600) return;
  const program = gl.createProgram();
  if (!program) return;
  const compile = (type: number, src: string) => {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  };
  compile(
    gl.VERTEX_SHADER,
    "attribute vec2 p; varying vec2 plane; void main(){plane=p;gl_Position=vec4(p,0.,1.);}",
  );
  compile(gl.FRAGMENT_SHADER, source);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const p = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(p);
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
  const view = gl.getUniformLocation(program, "view");
  const drift = gl.getUniformLocation(program, "drift");
  const textures = ["night", "clouds"].map((map, i) => {
    const image = new Image();
    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + i);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.uniform1i(gl.getUniformLocation(program, i ? "weather" : "surface"), i);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255]));
    image.onload = () => {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      redraw();
    };
    image.src = "/atlas/" + map + ".jpg";
    return { image, texture };
  });

  return {
    draw(lon: number, lat: number, seconds: number) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(view, lon * rad, lat * rad);
      gl.uniform1f(drift, seconds * 0.00042);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() {
      textures.forEach(({ image, texture }) => {
        image.onload = null;
        gl.deleteTexture(texture);
      });
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}
