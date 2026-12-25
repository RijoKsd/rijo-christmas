/* The glass */
import * as THREE from 'three';
import { globe } from './globe.js';

/* glass: rim light and the reflection of a window, nothing else */
export const glass = new THREE.Mesh(
  new THREE.SphereGeometry(5, 72, 54),
  new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    vertexShader:
      'varying vec3 n,p;void main(){vec4 v=modelViewMatrix*vec4(position,1.);p=v.xyz;n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*v;}',
    fragmentShader: `varying vec3 n,p;
  float win(vec3 r,vec3 L,vec2 s,float bars){vec3 T=normalize(cross(vec3(0.,1.,0.),L)),B=cross(L,T);float k=dot(r,L);if(k<=0.)return 0.;
   vec2 q=vec2(dot(r,T),dot(r,B))/k/s;vec2 e=smoothstep(1.,.9,abs(q));float w=e.x*e.y;
   if(bars>0.)w*=smoothstep(.03,.07,abs(q.x))*smoothstep(.03,.07,abs(q.y+.15));return w;}
  void main(){vec3 N=normalize(n),V=normalize(-p),r=reflect(-V,N);float f=1.-max(dot(N,V),0.);
   float rim=pow(f,3.4);float w=win(r,normalize(vec3(-.80,.62,.42)),vec2(.42,.55),1.)*.50+win(r,normalize(vec3(.85,-.12,.35)),vec2(.13,.75),0.)*.16;
   float top=smoothstep(.55,1.,r.y)*pow(f,1.5)*.22;
   vec3 c=vec3(1.,.93,.88)*(w+top)+mix(vec3(1.,.42,.42),vec3(1.,.9,.86),smoothstep(-.4,.8,N.y))*rim*.75;
   gl_FragColor=vec4(c,clamp(w*.75+top+rim*.62,0.,1.));}`,
  }),
);
glass.renderOrder = 20;
globe.add(glass);
