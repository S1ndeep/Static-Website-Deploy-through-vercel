export const scenePalettes = {
  arrival: [0x0b1525, 0x314762, 0xf2c892],
  campus: [0x122239, 0x507fa9, 0xffc18a],
  gate: [0x11243a, 0x6c8caa, 0xffd2a0],
  legacy: [0x15101b, 0x70535f, 0xffb66c],
  academics: [0x091827, 0x496b95, 0x9ddfff],
  technology: [0x071520, 0x226076, 0x83e2ff],
  stages: [0x151829, 0x655688, 0xc3bbff],
  achievement: [0x180d17, 0x765353, 0xffb86c],
  life: [0x071726, 0x426b84, 0x8ce0e4],
  leadership: [0x101825, 0x647489, 0xf1c39a],
  transport: [0x10232d, 0x5e8696, 0xffcb89],
  visit: [0x141323, 0x4b4569, 0xf1b27e],
} as const;

export const atmosphereFragment = `
  varying vec3 vWorld;
  uniform vec3 zenith;
  uniform vec3 horizonColor;
  uniform vec3 spill;
  uniform float drift;
  uniform float coast;
  uniform float sunset;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(126.12, 317.89))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 cell = floor(p), f = fract(p);
    f = f*f*(3.-2.*f);
    return mix(mix(hash(cell),hash(cell+vec2(1,0)),f.x),mix(hash(cell+vec2(0,1)),hash(cell+vec2(1,1)),f.x),f.y);
  }
  void main() {
    vec3 sky = normalize(vWorld - cameraPosition);
    vec3 sun = normalize(vec3(.36, .038 + .023*sunset, -1.));
    float beam = max(0.,dot(sky,sun));
    float horizon = exp(-abs(sky.y + .014) * 9.5);
    float bank = exp(-pow((sky.y-.126)/.068,2.));
    vec2 cloudUv = vec2(atan(sky.x,-sky.z)*4.9+drift*.018,sky.y*28.);
    float clouds = smoothstep(.44,.77,noise(cloudUv)*.59+noise(cloudUv*2.2)*.31+noise(cloudUv*4.5)*.1);
    vec3 color = zenith*.65 + horizonColor*horizon*(.30+.27*pow(beam,5.));
    color += spill*pow(beam,45.)*.16*coast;
    color += spill*pow(beam,2600.)*(.4+sunset*.25)*coast;
    color += coast*bank*clouds*(horizonColor*.26 + spill*.17*pow(beam,14.));
    color -= coast*bank*clouds*zenith*.18;
    gl_FragColor = vec4(max(color,vec3(.001)),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;

export const oceanFragment = `
  varying vec3 vWorld;
  varying vec4 mirrorUv;
  uniform sampler2D tDiffuse;
  uniform float reflection;
  uniform float time;
  uniform float intensity;
  uniform float detail;
  uniform float sunset;
  uniform vec3 spill;

  void main() {
    vec2 p = vWorld.xz;
    vec2 a = vec2(.19,.64), b = vec2(-.39,1.25), c = vec2(.77,2.21);
    float creek = sin(dot(p,a)-time*1.08);
    float ripples = sin(dot(p,b)-time*1.56+creek*.86);
    float fine = detail>.5 ? cos(dot(p,c)-time*2.02+ripples*.47) : 0.;
    vec2 slope = cos(dot(p,a)-time*1.08)*a*.13 + cos(dot(p,b)-time*1.56+creek*.86)*b*.073 + fine*c*.034;
    vec3 n = normalize(vec3(-slope.x,1.,-slope.y));
    vec3 v = normalize(cameraPosition-vWorld);
    vec3 l = normalize(vec3(.36,.038+sunset*.024,-1.));
    float fresnel = .045 + .55*pow(clamp(1.-dot(n,v),0.,1.),3.15);
    float sparkle = pow(max(0.,dot(reflect(-l,n),v)),32.);
    float farFade = smoothstep(105.,350.,distance(cameraPosition,vWorld));
    float pool = exp(-pow((p.x+5.5)/18.,2.))*exp(-pow(p.y/48.,2.));
    float cap = pow(max(0.,creek*.52+ripples*.36+fine*.12),4.);
    vec3 water = vec3(.003,.017,.032) + fresnel*vec3(.018,.067,.102);
    water += cap*vec3(.008,.026,.047);
    water += sparkle * spill * (.52 + sunset*.60);
    water += pool * cap * vec3(.13,.063,.029)*intensity;
    if (reflection > .5) {
      vec2 uv = mirrorUv.xy / mirrorUv.w + vec2(slope.x,slope.y)*.11;
      water += texture2D(tDiffuse, uv).rgb * (.18 + fresnel*.44);
    }
    water = mix(water, vec3(.015,.033,.052) + spill*.057*sunset, farFade*.86);
    gl_FragColor = vec4(water,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;