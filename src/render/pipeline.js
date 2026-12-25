/* Smooth edges, glow and final colours */
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { CopyShader } from 'three/examples/jsm/shaders/CopyShader.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { cam, gl, renderer, scene } from '../scene/stage.js';
import { uDim, uTime } from '../scene/uniforms.js';

const hf =
  renderer.capabilities.isWebGL2 &&
  (gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'));
let ms = 0;
if (hf) {
  const s = gl.getInternalformatParameter(gl.RENDERBUFFER, gl.RGBA16F, gl.SAMPLES);
  ms = s && s.length ? Math.min(4, s[0]) : 0;
}

const opts = {
  format: THREE.RGBAFormat,
  type: hf ? THREE.HalfFloatType : THREE.UnsignedByteType,
  minFilter: THREE.LinearFilter,
  magFilter: THREE.LinearFilter,
};

export const comp = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, opts));
export let aa = null;
if (ms) {
  aa = new THREE.WebGLMultisampleRenderTarget(4, 4, opts);
  aa.samples = ms;
}

const draw = new ShaderPass(CopyShader);
draw.needsSwap = false;
const blit = draw.render.bind(draw);
draw.render = (rd, write, read) => {
  if (!aa) {
    rd.setRenderTarget(read);
    rd.render(scene, cam);
    return;
  }
  rd.setRenderTarget(aa);
  rd.render(scene, cam);
  blit(rd, read, aa);
};

comp.addPass(draw);
export const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.42, 0.55, 0.82);
comp.addPass(bloom);
comp.addPass(
  new ShaderPass(
    new THREE.ShaderMaterial({
      uniforms: { tDiffuse: { value: null }, uTime, uDim },
      vertexShader:
        'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 v;uniform sampler2D tDiffuse;uniform float uTime,uDim;void main(){vec3 c=max(texture2D(tDiffuse,v).rgb,0.);c*=mix(1.,mix(.20,1.,smoothstep(.85,1.25,max(c.r,c.g))),uDim);c=mix(c,.62+.38*(1.-exp(-(c-.62)/.38)),step(.62,c));
  c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)*.012;gl_FragColor=vec4(c,1.);}`,
    }),
  ),
);
