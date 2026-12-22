// The shadow is geometry, not a trick: every leather part is drawn once more, carried along straight lines from the flame
// onto the plane of the cloth, multiplying the light that gets through. The flame has a size, so a part far from the cloth
// is blurred by exactly the width its penumbra would have there. The result is one picture of the cloth; the cloth itself
// (from both sides), the small "audience" cloth and the replay all just read it.
import * as T from 'three';
export const CLOTH = { x: 1.55, y0: .66, y1: 2.46, cy: 1.56 };
export const LIGHT = { uL: { value: new T.Vector3(-.28, 1.78, .92) }, uI: { value: 1 }, uTex: { value: null }, uT: { value: null }, uTime: { value: 0 }, uAmb: { value: 1 }, uR: { value: new T.Vector2(.008, .013) }, uCl: { value: new T.Vector4(CLOTH.x, CLOTH.y0, CLOTH.y1, 0) } };
export const COMMON = `
const vec3 LAMP=vec3(1.,.55,.17); const vec3 NIGHT=vec3(.0036,.0105,.0115);
vec3 fin(vec3 c){ c=1.-exp(-c*1.35); return pow(c,vec3(1./2.2)); }
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
`;
// how bright the cloth is at P, given what the leather lets through. front 1: seen by the audience, 0: from the puppeteer's side
const CLOTHFN = `
uniform sampler2D uT; uniform vec3 uL; uniform float uI, uAmb; uniform vec4 uCl;
vec3 cloth(vec3 P, vec3 eye, float front, float bias){
  vec2 uv=vec2(P.x/uCl.x*.5+.5,(P.y-uCl.y)/(uCl.z-uCl.y)); vec3 q=texture(uT,uv,bias).rgb, Tr=q*q;
  vec3 d=uL-P; float r2=dot(d,d), cs=max(0.,uL.z)/sqrt(r2), E=uI*pow(cs/r2,.8)*.80;
  float ex=uCl.x-abs(P.x), ey=min(P.y-uCl.y,uCl.z-P.y), e=min(ex,ey);
  float fold=1.+.05*sin(P.x*7.+sin(P.y*3.)*.8)*sin(P.y*2.2+1.)+.05*(ns(P.xy*vec2(5.,2.))-.5); E*=fold*mix(.72,1.,smoothstep(0.,.35,e));
  float w=fwidth(P.x)*900.; float wv=mix(sin(P.x*2600.)*sin(P.y*2600.),0.,clamp(w*.55,0.,1.)); E*=1.+.09*wv;
  // seams where the widths of cloth are sewn together, and a printed border
  float sx=abs(abs(P.x)-.52); E*=1.-.2*smoothstep(.0032,.0012,sx)*step(.3,fract(P.y*55.)); vec3 tint=vec3(1.);
  if(e<.062){ float along=ex<ey?P.y:P.x; float u=fract(along/.045)-.5, v=(e-.031)/.031; float dia=step(abs(u)*2.+abs(v)*1.35,.8), ln=step(.82,abs(v)); tint=mix(vec3(.62,.035,.02),vec3(1.,.72,.25),dia); tint=mix(tint,vec3(.05,.02,.015),ln); dia=step(abs(u)*2.+abs(v)*1.35,.32); tint=mix(tint,vec3(.62,.035,.02),dia); }
  // near the flame the cloth is pale gold, far from it a deep red amber; a blue-dyed sheet keeps some of its blue
  vec3 lp=mix(vec3(1.,.27,.024),vec3(1.,.58,.17),smoothstep(.10,1.35,E)); float bl=max(0.,Tr.b-Tr.r); vec3 c;
  if(front>.5){ vec3 vd=normalize(P-eye), ld=normalize(d); float a=max(0.,dot(vd,ld)); float g=1.+1.5*pow(a,60.)+.45*pow(a,9.); c=(lp*pow(Tr,vec3(.9))+vec3(0.,.035,.30)*bl)*E*g*1.75; }
  else c=(lp*vec3(1.,.97,.9)*Tr+vec3(0.,.03,.26)*bl)*E*1.42;
  return c*tint+vec3(.003,.009,.010)*uAmb*(.6+.4*Tr);
}`;
const VIEWV = `
attribute vec3 aO,aX,aY; attribute vec4 aR,aB; attribute vec2 aF; varying vec2 vU; varying vec3 vP,vN; varying float vA;
void main(){ vec2 l=mix(aB.xy,aB.zw,position.xy); vec3 p=aO+aX*l.x+aY*l.y; vU=mix(aR.xy,aR.zw,position.xy); vP=p; vN=normalize(cross(aY,aX)); vA=aF.x; gl_Position=aF.x>0.?projectionMatrix*viewMatrix*vec4(p,1.):vec4(2.,2.,2.,1.); }`;
const VIEWF = COMMON + CLOTHFN + `
uniform sampler2D uTex; varying vec2 vU; varying vec3 vP,vN; varying float vA;
void main(){ vec4 t=texture(uTex,vU); float a=t.a, fa=fwidth(a); if(a<.01)discard; vec3 V=normalize(cameraPosition-vP), N=vN; if(dot(N,V)<0.)N=-N;
  vec3 pt=t.rgb/max(a,.02); vec3 alb=pow(pt,vec3(2.1)); vec3 d=uL-vP; float r2=dot(d,d); vec3 L=d/sqrt(r2); float nl=dot(N,L), E=uI/(.30+1.3*r2);
  float grain=.86+.28*ns(vU*900.); vec3 c=LAMP*E*alb*grain*(max(nl,0.)*.85+.10)*1.5;
  c+=LAMP*E*pow(pt,vec3(1.6))*max(-nl,0.)*1.25;                                   // light coming through the leather
  float toC=max(0.,-N.z)+.25; c+=LAMP*alb*uI*.20*toC;    // glow back from the cloth
  vec3 H=normalize(L+V); c+=LAMP*E*pow(max(dot(N,H),1e-4),46.)*.26*step(0.,nl)*(.6+.8*ns(vU*420.)); c+=alb*NIGHT*2.5*uAmb;
  if(vA<.9){ if(a<.01)discard; float sh=pow(max(dot(N,H),0.),30.); gl_FragColor=vec4(fin(vec3(.003,.016,.10)*(1.+E)+LAMP*sh*.05),a*.52); return; }   // the thin blue sheet: you see through it
  a=clamp((a-.5)/max(fa,.02)+.5,0.,1.); if(a<.02)discard; gl_FragColor=vec4(fin(c),a); }`;
const SHV = `
attribute vec3 aO,aX,aY; attribute vec4 aR,aB; attribute vec2 aF; uniform vec3 uL; uniform vec2 uR; uniform vec4 uCl; varying vec2 vU; varying float vK,vS; varying vec2 vPx;
flat varying vec4 vR;
void main(){ vec2 mm=vec2(length(aX),length(aY)); float k=clamp(aO.z/uL.z,0.,1.); vec2 m=uR.y*k/mm*1.3; vec4 b=aB+vec4(-m,m); vec2 l=mix(b.xy,b.zw,position.xy); vec3 P=aO+aX*l.x+aY*l.y; P.z=max(P.z,.0004);
  vU=mix(aR.xy,aR.zw,(l-aB.xy)/(aB.zw-aB.xy)); vPx=(aR.zw-aR.xy)/(aB.zw-aB.xy)/mm; vR=aR; vK=P.z/uL.z; vS=aF.y;
  float w=uL.z-P.z; vec2 q=uL.xy*w+(P.xy-uL.xy)*uL.z; gl_Position=vec4(q.x/uCl.x,(q.y-uCl.y*w)/(uCl.z-uCl.y)*2.-w,0.,w); if(aF.y<=0.||w<.01)gl_Position=vec4(2.,2.,2.,1.); }`;
const SHF = `
uniform sampler2D uTex; uniform vec2 uR; uniform float uS; varying vec2 vU; varying float vK,vS; varying vec2 vPx; flat varying vec4 vR;
vec3 tr(vec2 u,float lod){ if(u.x<vR.x||u.y<vR.y||u.x>vR.z||u.y>vR.w)return vec3(1.); vec4 t=textureLod(uTex,u,lod); return 1.-t.a+pow(t.rgb,vec3(1.95)); }
void main(){ vec2 r=uR*vK*vPx; float px=max(r.x,r.y)*uS; vec2 dx=dFdx(vU)*uS, dy=dFdy(vU)*uS; float base=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy))+1e-6)-.35);
  vec3 c; if(px<1.2){ c=tr(vU,base); } else { float lod=max(base,log2(px*.62)); lod=min(lod,5.); c=vec3(0.); const int N=TAPS; for(int i=0;i<N;i++){ float a=float(i)*2.39996, q=sqrt((float(i)+.5)/float(N)); c+=tr(vU+vec2(cos(a),sin(a))*q*r,lod); } c/=float(N); }
  gl_FragColor=vec4(sqrt(mix(vec3(1.),c,vS)),1.); }`;
export function makeShadow(rd, troupe, { lite } = {}) {
  const tex = new T.CanvasTexture(troupe.atlas.canvas); tex.flipY = false; tex.premultiplyAlpha = true; tex.colorSpace = T.NoColorSpace; tex.generateMipmaps = true; tex.minFilter = T.LinearMipmapLinearFilter; tex.anisotropy = lite ? 2 : 8; LIGHT.uTex.value = tex;
  const W = lite ? 1536 : 2048, H = Math.round(W * (CLOTH.y1 - CLOTH.y0) / (2 * CLOTH.x)), rt = new T.WebGLRenderTarget(W, H, { depthBuffer: false, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter, colorSpace: T.NoColorSpace }); LIGHT.uT.value = rt.texture;
  const mS = new T.ShaderMaterial({ uniforms: { ...pick('uL', 'uTex', 'uR', 'uCl'), uS: { value: troupe.atlas.size } }, defines: { TAPS: lite ? 6 : 9 }, vertexShader: SHV, fragmentShader: SHF, depthTest: false, depthWrite: false, side: T.DoubleSide, transparent: true, blending: T.CustomBlending, blendEquation: T.AddEquation, blendSrc: T.DstColorFactor, blendDst: T.ZeroFactor });
  const sS = new T.Scene(), cS = new T.Camera(), q = new T.Mesh(troupe.geo, mS); q.frustumCulled = false; sS.add(q); const col = new T.Color();
  return { rt, tex, render() { const old = rd.getRenderTarget(), x = rd.xr.enabled, ac = rd.autoClear; rd.getClearColor(col); const a = rd.getClearAlpha(); rd.xr.enabled = false; rd.setRenderTarget(rt); rd.setClearColor(0xffffff, 1); rd.autoClear = true; rd.render(sS, cS); rd.setRenderTarget(old); rd.setClearColor(col, a); rd.autoClear = ac; rd.xr.enabled = x; } };
}
export const pick = (...k) => Object.fromEntries(k.map(n => [n, LIGHT[n]]));
export function puppetMesh(troupe, msaa = true) { const m = new T.ShaderMaterial({ uniforms: pick('uL', 'uI', 'uTex', 'uT', 'uAmb', 'uCl'), vertexShader: VIEWV, fragmentShader: VIEWF, side: T.DoubleSide, transparent: true, depthWrite: true, blending: T.CustomBlending, blendSrc: T.SrcAlphaFactor, blendDst: T.OneMinusSrcAlphaFactor, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneFactor }); void msaa; const q = new T.Mesh(troupe.geo, m); q.frustumCulled = false; q.renderOrder = 3; return q; }
export function clothMesh() { const g = new T.PlaneGeometry(CLOTH.x * 2, CLOTH.y1 - CLOTH.y0).translate(0, CLOTH.cy, 0), m = new T.ShaderMaterial({ uniforms: pick('uL', 'uI', 'uT', 'uAmb', 'uCl'), side: T.DoubleSide, vertexShader: 'varying vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: COMMON + CLOTHFN + 'varying vec3 vP; void main(){ gl_FragColor=vec4(fin(cloth(vP,cameraPosition,cameraPosition.z<0.?1.:0.,-.4)),1.); }' }); return new T.Mesh(g, m); }
// the small cloth beside you: what the audience sees, turned round as they see it
export function audienceMesh(w = .52) { const h = w * (CLOTH.y1 - CLOTH.y0) / (2 * CLOTH.x), g = new T.PlaneGeometry(w + .03, h + .03), m = new T.ShaderMaterial({ uniforms: { ...pick('uL', 'uI', 'uT', 'uAmb', 'uCl'), uD: { value: new T.Vector2((w + .03) / w, (h + .03) / h) }, uA: { value: 1 } }, transparent: true, depthTest: true, vertexShader: 'varying vec2 vV; uniform vec2 uD; void main(){ vV=(uv-.5)*uD+.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: COMMON + CLOTHFN + 'varying vec2 vV; uniform float uA; void main(){ vec2 u=vV; vec3 P=vec3((.5-u.x)*2.*uCl.x,mix(uCl.y,uCl.z,u.y),0.); vec3 c=cloth(P,vec3(.2,1.5,-3.),1.,0.); vec2 o=max(-u,u-1.); if(max(o.x,o.y)>0.){ float k=step(.5,fract((u.x+u.y)*22.)); c=mix(vec3(.30,.02,.012),vec3(.62,.32,.05),k); } gl_FragColor=vec4(fin(c),uA); }' }); const q = new T.Mesh(g, m); q.userData.h = h; return q; }
