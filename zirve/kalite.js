/* görüntü düzeyi: 0 hafif, 1 orta, 2 yüksek. Telefonun gücüne göre kendisi seçer, kare hızı düşünce çözünürlüğü kısar. */
window.KAL=(()=>{const T=THREE,oku=k=>{try{return localStorage.getItem(k)}catch{return null}},yaz=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{}};
const tel=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||matchMedia('(pointer:coarse)').matches;let gpu='';
try{const g=document.createElement('canvas').getContext('webgl'),e=g.getExtension('WEBGL_debug_renderer_info');gpu=String(g.getParameter(e?e.UNMASKED_RENDERER_WEBGL:g.RENDERER));g.getExtension('WEBGL_lose_context')?.loseContext()}catch{}
const guclu=/Apple|Xclipse|Immortalis|Adreno.*\b(6[4-9]\d|7[2-9]\d|8\d\d)\b|Mali-G(7[6-9]|71\d|72\d|61\d|62\d)\b/i.test(gpu),zayif=/SwiftShader|llvmpipe|Intel.*(HD|UHD) Graphics(?! [67]\d\d)|Basic Render/i.test(gpu);
let K=tel?(guclu&&(navigator.deviceMemory||8)>=4?1:0):zayif?1:2;const s=oku('kalite'),q=/[?&]k=([012])/.exec(location.search);if(s!==null&&s!=='')K=Math.max(0,Math.min(2,+s|0));
/* geçen sefer açılırken kapandıysa bir düzey in */
if(oku('kalite-ac')&&K>0){K--;yaz('kalite',K)}if(q)K=+q[1];yaz('kalite-ac','1');setTimeout(()=>yaz('kalite-ac',null),12000);const sil=()=>yaz('kalite-ac',null);addEventListener('pagehide',sil);document.addEventListener('visibilitychange',()=>{if(document.hidden)sil()});
/* tek örnekle okunan pürüz dokusu: hesaplanan pürüzden çok daha ucuz */
const N=64,d=new Uint8Array(N*N*4);for(let i=0;i<d.length;i++)d[i]=i%4===3?255:Math.random()*256;const g=new T.DataTexture(d,N,N,T.RGBAFormat);g.wrapS=g.wrapT=T.RepeatWrapping;g.magFilter=T.LinearFilter;g.minFilter=T.LinearMipmapLinearFilter;g.generateMipmaps=true;g.needsUpdate=true;
const GU={value:g},NOISE='uniform sampler2D gurT;\nfloat h1(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}\nvec3 vn(vec3 x){return texture2D(gurT,(x.xz+x.y*vec2(.37,.73)+.5)/64.).xyz;}\n';
function sar(m){let u=null;const f=s=>{if(u)u.call(m,s);s.uniforms.gurT=GU;if(!K){s.fragmentShader=s.fragmentShader.split('( gl_FrontFacing )').join('( true )');if(/vViewPosition/.test(s.fragmentShader)){s.fragmentShader='varying vec3 vViewPosition;\n'+s.fragmentShader;s.vertexShader='varying vec3 vViewPosition;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvViewPosition=-mvPosition.xyz;')}if(/vNormal/.test(s.fragmentShader)){s.fragmentShader='varying vec3 vNormal;\n'+s.fragmentShader;s.vertexShader='varying vec3 vNormal;\n'+s.vertexShader.replace('#include <defaultnormal_vertex>','#include <defaultnormal_vertex>\nvNormal=normalize(transformedNormal);')}}};
 Object.defineProperty(m,'onBeforeCompile',{configurable:true,get:()=>f,set:v=>{u=v}});m.customProgramCacheKey=()=>u?u.toString():'';return m}
if(K===1)for(const n of['MeshStandardMaterial','MeshPhysicalMaterial']){const A=T[n];T[n]=class extends A{constructor(o){super(o);sar(this)}}}
if(!K){const yok=new Set(['roughness','metalness','envMapIntensity','normalMap','normalScale','bumpMap','bumpScale','clearcoat','clearcoatRoughness','roughnessMap','metalnessMap','flatShading']);T.MeshStandardMaterial=T.MeshPhysicalMaterial=function(o={}){const q={};for(const k in o)if(!yok.has(k))q[k]=o[k];return sar(new T.MeshLambertMaterial(q))}}
/* kare hızına göre çözünürlük */
const dp=devicePixelRatio||1,ust=Math.min(dp,K===2?2:1.5),alt=Math.min(.6,dp);let pr=Math.min(dp,[1,1.35,2][K]),n=-12,t=0,iyi=0,kotu=0,tavan=9;
return{K,gpu,tel,NOISE,GU,get pr(){return pr},sec(k){yaz('kalite',k);sil();location.reload()},ad:['Hafif','Orta','Yüksek'][K],
 /* f: çözünürlük değişince çağrılır; geriye 'agir' dönerse oyun bir şeyleri kapatır */
 olc(ham,f){if(ham>.6)return;if(++n<=0)return;t+=ham;if(n<30&&t<1.5)return;const o=t/n;n=0;t=0;if(o>1/27){iyi=0;tavan=Math.min(tavan,pr);if(pr>alt+.01){pr=Math.max(alt,pr*(o>1/15?.68:.84));f();n=-4;return}if(o>1/20&&++kotu>=2){kotu=0;return'agir'}}else{kotu=0;if(o<1/50&&pr<ust&&pr*1.12<tavan&&++iyi>=5){iyi=0;pr=Math.min(ust,pr*1.12);f();n=-4}}},
 dus(menude){if(K>0){yaz('kalite',K-1);if(menude){sil();location.reload()}}}}})();
