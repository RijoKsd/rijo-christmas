/* The red backdrop, the floor and the shadow on it */
import * as THREE from 'three';
import { scene } from './stage.js';
import { uLit, uMid, uRes } from './uniforms.js';

const RED = `uniform vec2 uRes,uMid;vec3 red(){vec2 p=gl_FragCoord.xy/uRes-uMid;p.x*=uRes.x/uRes.y;float d=length(p*vec2(.9,1.));
 vec3 c=mix(vec3(.60,.021,.055),vec3(.30,.006,.024),smoothstep(0.,.62,d));return mix(c,vec3(.105,.002,.011),smoothstep(.5,1.5,d));}`;
const back = new THREE.Mesh(
  new THREE.SphereGeometry(110, 24, 16),
  new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: { uRes, uMid },
    vertexShader: 'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: RED + 'void main(){gl_FragColor=vec4(red(),1.);}',
  }),
);
scene.add(back);
export const FLOOR = -6;
const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(90, 90),
  new THREE.ShaderMaterial({
    uniforms: { uRes, uMid, uLit },
    vertexShader:
      'varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:
      RED +
      `varying vec2 q;uniform float uLit;void main(){float d=length(q);float ao=smoothstep(3.6,8.5,d);
  vec3 c=red()*mix(.16,1.,ao);c+=vec3(.5,.13,.05)*uLit*.32*smoothstep(4.,5.2,d)*smoothstep(11.,4.6,d);gl_FragColor=vec4(c,1.);}`,
  }),
);
floor.rotation.x = -Math.PI / 2;
floor.position.y = FLOOR;
scene.add(floor);
const sh = new THREE.Mesh(
  new THREE.PlaneGeometry(40, 40),
  new THREE.ShadowMaterial({ opacity: 0.42 }),
);
sh.rotation.x = -Math.PI / 2;
sh.position.y = FLOOR + 0.01;
sh.receiveShadow = true;
scene.add(sh);
