// Forgó diszkógömb: a fotó gömbje fölé rajzolt tükrös gömb (WebGL). Ha nem fut, a fotó marad.
{
const c=document.getElementById('gomb'),gl=c.getContext('webgl',{alpha:true,premultipliedAlpha:true});
const nyugi=matchMedia('(prefers-reduced-motion:reduce)').matches;
const fs=`precision highp float;uniform vec2 u;uniform float t;
const float PI=3.14159265;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float folt(vec3 r,vec3 l,float k){return pow(max(dot(r,normalize(l)),0.),k);}
vec3 szoba(vec3 r){
  vec3 k=mix(vec3(.05,.055,.085),vec3(.24,.27,.36),smoothstep(-.8,.9,r.y));
  k+=vec3(.26,.06,.10)*smoothstep(.0,-.95,r.y);
  float az=atan(r.x,r.z);
  float fe=pow(.5+.5*sin(az*7.+sin(r.y*5.)*1.6),7.);
  k+=vec3(.78,.84,1.)*1.1*fe*exp(-pow((r.y+.12)*2.6,2.));
  k+=vec3(.70,.78,1.)*.8*pow(.5+.5*sin(az*5.+2.),9.)*exp(-pow((r.y-.62)*3.4,2.));
  k+=vec3(1.,.82,.58)*1.1*folt(r,vec3(.85,.15,.45),30.);
  k+=vec3(1.,.78,.58)*.9*folt(r,vec3(-.45,-.75,.45),30.);
  k+=vec3(.92,.96,1.)*1.2*folt(r,vec3(-.05,.12,1.),14.);
  k+=vec3(1.)*5.*folt(r,vec3(-.05,.12,1.),160.);
  return k;}
void main(){
  vec2 p=(gl_FragCoord.xy/u*2.-1.)*1.02;float d=dot(p,p);
  float px=2.04/u.x;float a=1.-smoothstep(1.-2.5*px,1.,sqrt(d));if(a<=0.){gl_FragColor=vec4(0.);return;}
  vec3 n=vec3(p,sqrt(max(0.,1.-d)));
  float SOR=40.;float la=asin(clamp(n.y,-1.,1.)),v=(la/PI+.5)*SOR,s=floor(v);
  float lc=((s+.5)/SOR-.5)*PI;float db=max(6.,floor(2.*SOR*cos(lc)+.5));
  float lo=atan(n.x,n.z)+t,q=(lo/(2.*PI)+s*.37)*db,o=floor(q);
  vec2 id=vec2(mod(o,db),s);
  float hc=((o+.5)/db-s*.37)*2.*PI-t;
  hc+=(h(id)-.5)*.10;float vc=lc+(h(id+7.3)-.5)*.10;
  vec3 m=vec3(cos(vc)*sin(hc),sin(vc),cos(vc)*cos(hc));
  vec3 e=normalize(vec3(p*.22,-1.));
  vec3 k=szoba(reflect(e,m))*(.55+.9*h(id+3.1));
  vec2 f=vec2(fract(q),fract(v));vec2 g=min(f,1.-f);
  float w=.07;float lx=px*db/(2.*PI)/max(n.z,.18),ly=px*SOR/PI/max(n.z,.18);
  float el=smoothstep(w-lx,w+lx,g.x)*smoothstep(w-ly,w+ly,g.y);
  float fk=smoothstep(w*2.6,w*1.2,min(g.x,g.y));
  k+=vec3(.30,.33,.42)*fk*smoothstep(-.6,.7,n.y+.4*n.z)*.9;
  k=mix(vec3(.05,.05,.08),k,mix(.30,1.,el));
  k*=mix(.42,1.08,smoothstep(0.,.6,n.z));
  k=pow(k/(1.+k*.28),vec3(.80));
  gl_FragColor=vec4(k*a,a);}`;
const sh=(ty,src)=>{const s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);return s};
let ok=false;
if(gl){
  const p=gl.createProgram();
  gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
  gl.attachShader(p,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);
  if(gl.getProgramParameter(p,gl.LINK_STATUS)){
    ok=true;gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);gl.bindAttribLocation(p,0,'a');
    const loc=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
    const U=gl.getUniformLocation(p,'u'),T=gl.getUniformLocation(p,'t');
    let kep=0,lat=true,szog=0,elozo=0;
    const meret=()=>{const n=Math.min(720,Math.round(c.clientWidth*Math.min(devicePixelRatio||1,2)));if(n&&c.width!==n){c.width=c.height=n;gl.viewport(0,0,n,n)}};
    const rajz=()=>{gl.uniform2f(U,c.width,c.height);gl.uniform1f(T,szog);gl.drawArrays(gl.TRIANGLES,0,3)};
    const lep=m=>{kep=0;if(!lat||document.hidden)return;szog=(szog+Math.min(m-elozo,50)*.00035)%(Math.PI*2);elozo=m;rajz();kep=requestAnimationFrame(lep)};
    const indul=()=>{if(!kep&&!nyugi){elozo=performance.now();kep=requestAnimationFrame(lep)}};
    new ResizeObserver(()=>{meret();rajz()}).observe(c);meret();rajz();
    new IntersectionObserver(e=>{lat=e[e.length-1].isIntersecting;if(lat)indul()}).observe(c);
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)indul()});
    c.addEventListener('webglcontextlost',()=>c.remove());
  }
}
if(!ok)c.remove();
}
