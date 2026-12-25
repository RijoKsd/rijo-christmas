/* Sky painted on the far inside of the glass */
import * as THREE from 'three';
import { uTime } from '../scene/uniforms.js';
import { globe } from './globe.js';

/* sky painted on the far inside of the glass */
globe.add(
  new THREE.Mesh(
    new THREE.SphereGeometry(4.95, 64, 48),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      uniforms: { uTime },
      vertexShader:
        'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec3 d;uniform float uTime;
  float h1(float n){return fract(sin(n*127.1)*43758.5453);}
  float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
  float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
  float ridge(float a,float k,float s){float v=0.,w=.5;for(int i=0;i<4;i++){float m=mod(a*k,k*6.2831853);v+=w*(1.-abs(2.*n1(a*k+s)-1.));k*=2.1;w*=.5;}return v;}
  void main(){vec3 v=normalize(d);float h=v.y,a=atan(v.x,-v.z);
   vec3 c=mix(vec3(.95,.36,.25),vec3(.36,.17,.40),smoothstep(-.22,.10,h));
   c=mix(c,vec3(.055,.085,.30),smoothstep(.02,.42,h));c=mix(c,vec3(.010,.020,.105),smoothstep(.35,.95,h));
   vec3 g=v*34.,id=floor(g),f=fract(g)-.5;float r=h3(id);
   float st=smoothstep(.16,.0,length(f-(vec3(h3(id+3.),h3(id+7.),h3(id+11.))-.5)*.6))*step(.90,r);
   c+=vec3(1.,.95,.85)*st*smoothstep(.05,.45,h)*(.55+.45*sin(uTime*2.+r*400.))*1.5;
   for(int i=0;i<2;i++){float k=float(i),b=.34+.17*k+.07*sin(a*2.3+uTime*.16+k*2.)+.035*sin(a*6.-uTime*.23);
    float ray=.45+.55*n1(a*26.+uTime*.7+k*30.);float e=smoothstep(b-.015,b+.03,h)*exp(-(h-b)*(6.5+k*2.));
    c+=mix(vec3(.05,.85,.50),vec3(.55,.18,.75),clamp((h-b)*3.6,0.,1.))*e*ray*(.62-.22*k)*(.5+.5*n1(a*1.7+uTime*.1+k*9.));}
   vec3 M=normalize(vec3(-.47,.44,-.76));float m=dot(v,M);
   c+=vec3(1.,.86,.66)*(pow(max(m,0.),60.)*.30+pow(max(m,0.),900.)*.4);
   float disc=smoothstep(.9942,.9950,m);c=mix(c,vec3(1.25,1.12,.88)*(.82+.18*n1(v.x*40.)*n1(v.y*44.+3.)+.08),disc);
   float r1=-.30+.30*ridge(a,2.6,4.),r2=-.40+.31*ridge(a,4.2,19.);
   vec3 m1=mix(vec3(.17,.12,.33),vec3(.62,.42,.58),smoothstep(.10,.0,r1-h)*step(.44,n1(a*60.+h*50.)+.18));
   vec3 m2=mix(vec3(.10,.11,.29),vec3(.40,.42,.72),smoothstep(.07,.0,r2-h));
   c=mix(c,m1,smoothstep(.004,-.004,h-r1));c=mix(c,m2,smoothstep(.004,-.004,h-r2));
   gl_FragColor=vec4(c,1.);}`,
    }),
  ),
);
