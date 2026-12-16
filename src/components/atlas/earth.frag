precision highp float;
varying vec2 plane;
uniform sampler2D surface;
uniform sampler2D weather;
uniform vec2 view;
uniform float drift;

const float pi = 3.14159265;
void main() {
  vec2 xy = plane / 0.82;
  float r = length(xy);
  float z = sqrt(max(0.,1.-dot(xy,xy)));
  vec3 n = vec3(xy,z);
  vec3 sun = normalize(vec3(-0.69, 0.76, -0.31));
  float light = dot(n,sun);
  vec3 blue = vec3(.30,.57,.98);
  float dawn = smoothstep(-.14,1.,light);
  if (r > 1.) {
    float edge = r-1.;
    float glow = .92 * exp(-edge * 142.) + .19 * exp(-edge * 31.);
    // Premultiplied: iOS Safari composites this canvas as premultiplied whatever the
    // context asks for, so straight colour with zero alpha shows as a solid blue square.
    float a = clamp(glow*(.06+dawn),0.,1.);
    gl_FragColor = vec4(mix(blue,vec3(.83,.94,1.),exp(-edge*250.))*a,a);
    return;
  }
  // Inverse orthographic projection. Textures are equirectangular, north at v=0.
  float c = cos(view.y), s = sin(view.y);
  vec2 uv = vec2(fract(.5+(atan(n.x,n.z*c-n.y*s)+view.x)/(2.*pi)),
                 .5-asin(clamp(n.y*c+n.z*s,-1.,1.))/pi);
  vec3 map = texture2D(surface,uv).rgb;
  float cloud = texture2D(weather,vec2(fract(uv.x+drift),uv.y)).r;
  float land = smoothstep(.055,.205,map.r);
  float cities = smoothstep(.19,.93,map.r);
  float day = smoothstep(-.28,.83,light);
  vec3 ocean = vec3(.026,.049,.079);
  vec3 soil = vec3(.065,.089,.115) + map.rgb*.15;
  vec3 color = mix(ocean,soil,land)*(.42+day*2.3);
  color += vec3(.07,.21,.38)*day;
  color += vec3(.79,.89,.97)*pow(cloud,1.38)*(.10+.79*day);
  color += mix(vec3(1.,.52,.18),vec3(1.,.91,.67),cities)*cities*(1.28-day);
  float rim = 1. - z;
  color += blue * pow(rim,3.5) * (dawn*1.42+.09);
  color += vec3(.86,.94,1.) * pow(rim,9.) * (.08 + 1.5*dawn);
  gl_FragColor = vec4(color,1.);
}
