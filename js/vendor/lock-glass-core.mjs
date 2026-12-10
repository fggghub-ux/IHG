/*!
MIT License

Copyright (c) 2026 Andras Prifer

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

*/
var Le=3.3333333333333335;function Ie(t){return Number.isFinite(t)?Math.max(t,0):0}function He(t){return Number.isFinite(t)?Math.min(Math.max(t,0),1):.6}function de(){return{a:1,b:0,c:0,d:1,e:0,f:0}}function L(t,e){return{a:t.a*e.a+t.c*e.b,b:t.b*e.a+t.d*e.b,c:t.a*e.c+t.c*e.d,d:t.b*e.c+t.d*e.d,e:t.a*e.e+t.c*e.f+t.e,f:t.b*e.e+t.d*e.f+t.f}}function ce(t,e){return{a:1,b:0,c:0,d:1,e:t,f:e}}function ft(t,e){return{a:t,b:0,c:0,d:e,e:0,f:0}}function mt(t){let e=Math.cos(t),r=Math.sin(t);return{a:e,b:r,c:-r,d:e,e:0,f:0}}function Ue(t){return L(ce(t.x,t.y),L(ce(t.origin.x,t.origin.y),L(mt(t.rotation),L(ft(t.scaleX,t.scaleY),ce(-t.origin.x,-t.origin.y)))))}function M(t,e){return L(t,e)}function q(t){let e=t.a*t.d-t.b*t.c;if(Math.abs(e)<1e-6)return null;let r=1/e;return{a:t.d*r,b:-t.b*r,c:-t.c*r,d:t.a*r,e:(t.c*t.f-t.d*t.e)*r,f:(t.b*t.e-t.a*t.f)*r}}function pe(t,e){return{a:t.a*e,b:t.b*e,c:t.c*e,d:t.d*e,e:t.e*e,f:t.f*e}}function S(t,e,r){return{x:t.a*e+t.c*r+t.e,y:t.b*e+t.d*r+t.f}}function Ne(t){let e=Math.hypot(t.a,t.b),r=Math.hypot(t.c,t.d);return Math.max(Math.min(e,r),1e-4)}var Z={enabled:!0},fe={acceleration:.35},I={enabled:!0,cellSize:100};function gt(t){return Math.min(Math.max(t,0),1)}function j(t){return t===void 0?{...Z}:t===!1?{...Z,enabled:!1}:{enabled:t.enabled??!0}}function ze(t){return{acceleration:t?.acceleration??fe.acceleration}}function We(t){return t===void 0?{...I}:typeof t=="boolean"?{...I,enabled:t}:{enabled:t.enabled??!0,cellSize:t.cellSize??I.cellSize}}function bt(t){return Math.max(t.maxX-t.minX,0)*Math.max(t.maxY-t.minY,0)}function vt(t,e){let r={minX:Math.max(t.minX,e.minX),minY:Math.max(t.minY,e.minY),maxX:Math.min(t.maxX,e.maxX),maxY:Math.min(t.maxY,e.maxY)};return bt(r)>1e-4?r:null}function Ye(t){let e=0;for(let r=0;r<t.length;r+=1){let n=t[r],s=t[(r+1)%t.length];e+=n.x*s.y-s.x*n.y}return e*.5}function H(t){return Math.abs(Ye(t))}function he(t,e,r,n){return t*n-e*r}function ke(t,e,r,n){let s=he(r.x-e.x,r.y-e.y,t.x-e.x,t.y-e.y);return n>=0?s>=-1e-4:s<=1e-4}function xt(t,e,r,n){let s=e.x-t.x,i=e.y-t.y,o=n.x-r.x,a=n.y-r.y,l=he(s,i,o,a);if(Math.abs(l)<=1e-4)return e;let d=he(r.x-t.x,r.y-t.y,o,a)/l;return{x:t.x+s*d,y:t.y+i*d}}function St(t,e,r,n){let s=[];if(t.length===0)return s;let i=t[t.length-1],o=ke(i,e,r,n);for(let a of t){let l=ke(a,e,r,n);l!==o&&s.push(xt(i,a,e,r)),l&&s.push(a),i=a,o=l}return s}function Xe(t,e){let r=t,n=Ye(e);for(let s=0;s<e.length&&r.length>=3;s+=1)r=St(r,e[s],e[(s+1)%e.length],n);return r.length>=3?r:[]}function yt(t,e){if(t.length===0)return 0;if(t.length>8)return Math.min(t.reduce((s,i)=>s+H(i),0),e);let r=0,n=(s,i,o)=>{for(let a=s;a<t.length;a+=1){let l=i?Xe(i,t[a]):t[a],d=H(l);if(d<=1e-4)continue;let h=o+1;r+=h%2===1?d:-d,n(a+1,l,h)}};return n(0,null,0),Math.min(Math.max(r,0),e)}function Fe(t,e,r){if(r.area<=1e-4)return 0;let n=t.flatMap(s=>{if(s===e)return[];if(!vt(r.aabb,s.bounds.aabb))return[];let i=Xe(r.polygon,s.bounds.polygon);return H(i)>1e-4?[i]:[]});return gt(yt(n,r.area)/r.area)}function Ve(t,e){let r=e.submersionGrid;return r?{columns:r.columns,rows:r.rows,values:r.cells.map(n=>Fe(t,e,n.bounds))}:{columns:1,rows:1,values:[Fe(t,e,e.bounds)]}}function Pt(t){return t?{x:t.x,y:t.y}:{x:0,y:0}}function $e(t){return t?{r:t.r,g:t.g,b:t.b,a:t.a}:{r:0,g:0,b:0,a:0}}function Q(t,e){e&&(e.x!==void 0&&(t.x=e.x),e.y!==void 0&&(t.y=e.y),e.scaleX!==void 0&&(t.scaleX=e.scaleX),e.scaleY!==void 0&&(t.scaleY=e.scaleY),e.rotation!==void 0&&(t.rotation=e.rotation),e.origin!==void 0&&(t.origin=Pt(e.origin)))}function Ke(t){let e=t instanceof A?t:t?._parent??null;for(;e;){if(e instanceof A)return e;e=e._parent}return null}function m(t){Ke(t)?._notifyMutation()}function R(t){let e=t._parent;if(!e)return;let r=Ke(t);e._children=e._children.filter(n=>n!==t),t._parent=null,r?._notifyMutation()}function J(t,e){if(t===e)throw new Error("A Group cannot be added to itself.");let r=t;for(;r;){if(r===e)throw new Error("A Group cannot be added to one of its descendants.");r="_parent"in r?r._parent:null}}function Tt(t){let e=t;for(;e instanceof y;)e=e._parent;return e}function qe(t,e){if(!(!e||t instanceof y)&&!(e instanceof A&&(t instanceof G||t instanceof P))&&!(e instanceof G&&t instanceof _)&&!(e instanceof _&&t instanceof P))throw new Error("A Group child must match the node type accepted by its nearest non-group parent.")}function N(t,e){for(let r of t._children)qe(r,e),r instanceof y&&N(r,e)}var P=class{x=0;y=0;scaleX=1;scaleY=1;rotation=0;origin={x:0,y:0};host;_width=0;_height=0;_opacity=1;_blur=0;_zIndex=0;_element=null;_elementVersion=0;_parent=null;constructor(e={}){this.host=document.createElement("div"),this.host.style.position="absolute",this.host.style.left="0",this.host.style.top="0",this.host.style.display="block",this.host.style.overflow="hidden",this.host.style.transformOrigin="0 0",Q(this,e),e.width!==void 0?this.width=e.width:this.syncHostSize(),e.height!==void 0?this.height=e.height:this.syncHostSize(),e.opacity!==void 0&&(this.opacity=e.opacity),e.blur!==void 0&&(this.blur=e.blur),e.zIndex!==void 0&&(this.zIndex=e.zIndex),e.element!==void 0&&this.setElement(e.element)}get width(){return this._width}set width(e){this._width!==e&&(this._width=e,this.syncHostSize(),m(this))}get height(){return this._height}set height(e){this._height!==e&&(this._height=e,this.syncHostSize(),m(this))}get opacity(){return this._opacity}set opacity(e){this._opacity!==e&&(this._opacity=e,m(this))}get blur(){return this._blur}set blur(e){this._blur!==e&&(this._blur=e,m(this))}get zIndex(){return this._zIndex}set zIndex(e){this._zIndex!==e&&(this._zIndex=e,m(this))}get element(){return this._element}setElement(e){this._element!==e&&(this._element=e,this._elementVersion+=1,this.host.replaceChildren(),e&&this.host.append(e),m(this))}remove(){R(this)}syncHostSize(){this.host.style.width=`${this._width}px`,this.host.style.height=`${this._height}px`}},_=class extends EventTarget{x=0;y=0;scaleX=1;scaleY=1;rotation=0;origin={x:0,y:0};_width=0;_height=0;get width(){return this._width}set width(e){this._width!==e&&(this._width=e,m(this))}get height(){return this._height}set height(e){this._height!==e&&(this._height=e,m(this))}_cornerRadius=0;_cornerSmoothing=.6;get cornerRadius(){return this._cornerRadius}set cornerRadius(e){let r=Ie(e);this._cornerRadius!==r&&(this._cornerRadius=r,m(this))}get cornerSmoothing(){return this._cornerSmoothing}set cornerSmoothing(e){let r=He(e);this._cornerSmoothing!==r&&(this._cornerSmoothing=r,m(this))}_pointerEvents=!1;_zIndex=0;get pointerEvents(){return this._pointerEvents}set pointerEvents(e){this._pointerEvents!==e&&(this._pointerEvents=e,m(this))}get zIndex(){return this._zIndex}set zIndex(e){this._zIndex!==e&&(this._zIndex=e,m(this))}_parent=null;_children=[];constructor(e={}){super(),Q(this,e),e.width!==void 0&&(this.width=e.width),e.height!==void 0&&(this.height=e.height),e.cornerRadius!==void 0&&(this.cornerRadius=e.cornerRadius),e.cornerSmoothing!==void 0&&(this.cornerSmoothing=e.cornerSmoothing),e.pointerEvents!==void 0&&(this.pointerEvents=e.pointerEvents),e.zIndex!==void 0&&(this.zIndex=e.zIndex)}add(e){return e instanceof y&&(J(this,e),N(e,this)),R(e),this._children.push(e),e._parent=this,m(e),e}remove(){R(this)}addEventListener(e,r,n){super.addEventListener(e,r,n)}removeEventListener(e,r,n){super.removeEventListener(e,r,n)}},G=class{x=0;y=0;scaleX=1;scaleY=1;rotation=0;origin={x:0,y:0};opacity=1;spacing=12;blur=8;bezelWidth=14;thickness=90;displacementFactor=1;displacementBlur=6;_normalGating={...Z};get normalGating(){return this._normalGating}set normalGating(e){this._normalGating=j(e)}_blendSupportGating={...I};get blendSupportGating(){return this._blendSupportGating}set blendSupportGating(e){this._blendSupportGating=We(e)}_smoothUnion={...fe};get smoothUnion(){return this._smoothUnion}set smoothUnion(e){this._smoothUnion=ze(e)}ior=1.5;contentIor=1;contentDepth=0;dispersion=0;surfaceProfile="convex";lightDirection=-Math.PI/4;specularStrength=1;specularWidth=1;specularFalloff=1;oppositeSpecularStrength=1;specularSharpness=2;specularOpacity=.45;reflectionOffset=18;tint={r:1,g:1,b:1,a:.15};shadowColor={r:0,g:0,b:0,a:.12};shadowOffsetX=0;shadowOffsetY=10;shadowBlur=24;shadowSpread=0;debugDisplacement=!1;zIndex=0;_parent=null;_children=[];constructor(e={}){Q(this,e),e.opacity!==void 0&&(this.opacity=e.opacity),e.spacing!==void 0&&(this.spacing=e.spacing),e.blur!==void 0&&(this.blur=e.blur),e.bezelWidth!==void 0&&(this.bezelWidth=e.bezelWidth),e.thickness!==void 0&&(this.thickness=e.thickness),e.displacementFactor!==void 0&&(this.displacementFactor=e.displacementFactor),e.displacementBlur!==void 0&&(this.displacementBlur=e.displacementBlur),e.normalGating!==void 0&&(this.normalGating=e.normalGating),e.blendSupportGating!==void 0&&(this.blendSupportGating=e.blendSupportGating),e.smoothUnion!==void 0&&(this.smoothUnion=e.smoothUnion),e.ior!==void 0&&(this.ior=e.ior),e.contentIor!==void 0&&(this.contentIor=e.contentIor),e.contentDepth!==void 0&&(this.contentDepth=e.contentDepth),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.surfaceProfile!==void 0&&(this.surfaceProfile=e.surfaceProfile),e.lightDirection!==void 0&&(this.lightDirection=e.lightDirection),e.specularStrength!==void 0&&(this.specularStrength=e.specularStrength),e.specularWidth!==void 0&&(this.specularWidth=e.specularWidth),e.specularFalloff!==void 0&&(this.specularFalloff=e.specularFalloff),this.oppositeSpecularStrength=e.oppositeSpecularStrength??this.specularStrength,e.specularSharpness!==void 0&&(this.specularSharpness=e.specularSharpness),e.specularOpacity!==void 0&&(this.specularOpacity=e.specularOpacity),e.reflectionOffset!==void 0&&(this.reflectionOffset=e.reflectionOffset),e.tint!==void 0&&(this.tint=$e(e.tint)),e.shadowColor!==void 0&&(this.shadowColor=$e(e.shadowColor)),e.shadowOffsetX!==void 0&&(this.shadowOffsetX=e.shadowOffsetX),e.shadowOffsetY!==void 0&&(this.shadowOffsetY=e.shadowOffsetY),e.shadowBlur!==void 0&&(this.shadowBlur=e.shadowBlur),e.shadowSpread!==void 0&&(this.shadowSpread=e.shadowSpread),e.debugDisplacement!==void 0&&(this.debugDisplacement=e.debugDisplacement),e.zIndex!==void 0&&(this.zIndex=e.zIndex)}add(e){return e instanceof y&&(J(this,e),N(e,this)),R(e),this._children.push(e),e._parent=this,m(e),e}remove(){R(this)}},y=class t{x=0;y=0;scaleX=1;scaleY=1;rotation=0;origin={x:0,y:0};_parent=null;_children=[];constructor(e={}){Q(this,e)}add(e){e instanceof t&&J(this,e);let r=Tt(this);return qe(e,r),e instanceof t&&N(e,r),R(e),this._children.push(e),e._parent=this,m(e),e}remove(){R(this)}},U=class extends y{_zIndex=0;constructor(e={}){super(e),e.zIndex!==void 0&&(this._zIndex=e.zIndex)}get zIndex(){return this._zIndex}set zIndex(e){this._zIndex!==e&&(this._zIndex=e,m(this))}},A=class{_children=[];_listeners=new Set;add(e){return e instanceof y&&(J(this,e),N(e,this)),R(e),this._children.push(e),e._parent=this,this._notifyMutation(),e}_subscribe(e){return this._listeners.add(e),()=>{this._listeners.delete(e)}}_notifyMutation(){for(let e of this._listeners)e()}};function Ze(t){let e=[];function r(n,s){let i={value:0},o=[];ge(n,s,i,(a,l)=>{(a instanceof G||a instanceof P)&&(o.push({child:a,transform:l,zIndex:a.zIndex,order:i.value}),i.value+=1)},(a,l)=>{o.push({child:a,transform:l,zIndex:a.zIndex,order:i.value}),i.value+=1}),o.sort((a,l)=>a.zIndex-l.zIndex||a.order-l.order);for(let a of o){if(a.child instanceof U){r(a.child._children,a.transform);continue}e.push({child:a.child,transform:a.transform,traversalIndex:e.length})}}return r(t._children,de()),e}function me(t){let e=[];function r(n,s){let i={value:0},o=[];ge(n,s,i,(a,l)=>{a instanceof _&&(o.push({child:a,transform:l,zIndex:a.zIndex,order:i.value}),i.value+=1)},(a,l)=>{o.push({child:a,transform:l,zIndex:a.zIndex,order:i.value}),i.value+=1}),o.sort((a,l)=>a.zIndex-l.zIndex||a.order-l.order);for(let a of o){if(a.child instanceof U){r(a.child._children,a.transform);continue}e.push({glass:a.child,transform:a.transform,traversalIndex:e.length})}}return r(t._children,de()),e}function ge(t,e,r,n,s){for(let i of t){let o=M(e,Ue(i));if(i instanceof U){s(i,o);continue}if(i instanceof y){ge(i._children,o,r,n,s);continue}n(i,o)}}var g={MAP_READ:1,UNIFORM:64,STORAGE:128,COPY_DST:8},T={COPY_SRC:1,TEXTURE_BINDING:4,COPY_DST:2,RENDER_ATTACHMENT:16};function Et(t,e,r){return Math.min(Math.max(t,e),r)}function ve(){return{minX:Number.POSITIVE_INFINITY,minY:Number.POSITIVE_INFINITY,maxX:Number.NEGATIVE_INFINITY,maxY:Number.NEGATIVE_INFINITY}}function ee(t,e,r){t.minX=Math.min(t.minX,e),t.minY=Math.min(t.minY,r),t.maxX=Math.max(t.maxX,e),t.maxY=Math.max(t.maxY,r)}function je(t){return Number.isFinite(t.minX)&&Number.isFinite(t.minY)&&Number.isFinite(t.maxX)&&Number.isFinite(t.maxY)&&t.maxX>t.minX&&t.maxY>t.minY}function be(t,e){if(t.length===0)return 0;if(t.length===1)return t[0];let r=Et((t.length-1)*e,0,t.length-1),n=Math.floor(r),s=Math.ceil(r),i=r-n;return t[n]+(t[s]-t[n])*i}function Qe(t){let e=new Uint8Array(t.getMappedRange()),r=[],n=0,s=0,i=0;for(let a=0;a<32;a+=1){let l=a*256;for(let d=0;d<32;d+=1){let h=l+d*4;if(e[h+3]/255<=.5)continue;let u=e[h]/255,c=e[h+1]/255,b=e[h+2]/255,C=u*.2126+c*.7152+b*.0722;n+=u,s+=c,i+=b,r.push(C)}}if(r.length===0)return null;r.sort((a,l)=>a-l);let o=r.length;return{averageLinearColor:{r:n/o,g:s/o,b:i/o},averageLuminance:r.reduce((a,l)=>a+l,0)/o,luminanceP10:be(r,.1),luminanceP50:be(r,.5),luminanceP90:be(r,.9)}}var te=class{constructor(e){this.isDestroyed=e}isDestroyed;device=null;stateByContainer=new WeakMap;trackedContainers=new Set;pendingStates=new Set;setDevice(e){this.device=e;for(let r of this.trackedContainers){let n=this.stateByContainer.get(r);n&&this.ensureResources(n)}}setTracking(e,r){if(r){let s=this.getOrCreateState(e);s.cleanupAfterPending=!1,this.trackedContainers.add(e),this.ensureResources(s);return}this.trackedContainers.delete(e);let n=this.stateByContainer.get(e);if(n){if(n.metrics=null,n.inScene=!1,n.pendingReadback){n.cleanupAfterPending=!0;return}this.cleanupState(n)}}getMetrics(e){if(!this.trackedContainers.has(e))return null;let r=this.stateByContainer.get(e);return!r||!r.inScene?null:r.metrics}getTrackedState(e){return this.trackedContainers.has(e)?this.getOrCreateState(e):null}ensureResources(e){!this.device||e.readbackBuffer||(e.readbackBuffer=this.device.createBuffer({size:8192,usage:g.MAP_READ|g.COPY_DST}))}markSceneMembership(e){for(let r of this.trackedContainers){let n=this.stateByContainer.get(r);n&&(n.inScene=e.has(r),n.inScene||(n.metrics=null))}}scheduleReadback(e){let r=e.readbackBuffer;!r||e.pendingReadback||(e.pendingReadback=!0,this.pendingStates.add(e),r.mapAsync(GPUMapMode.READ).then(()=>{if(this.isDestroyed()||!this.trackedContainers.has(e.container)||!e.inScene){e.metrics=null;return}let n=Qe(r);if(!n){e.metrics=null;return}e.metrics=n}).catch(n=>{!this.isDestroyed()&&!e.cleanupAfterPending&&console.error(n),e.metrics=null}).finally(()=>{r.mapState==="mapped"&&r.unmap(),e.pendingReadback=!1,this.pendingStates.delete(e),(this.isDestroyed()||e.cleanupAfterPending)&&this.cleanupState(e)}))}destroy(){for(let e of this.trackedContainers){let r=this.stateByContainer.get(e);r&&(r.pendingReadback?r.cleanupAfterPending=!0:this.cleanupState(r))}this.trackedContainers.clear();for(let e of this.pendingStates)e.cleanupAfterPending=!0}getOrCreateState(e){let r=this.stateByContainer.get(e);return r||(r={container:e,readbackBuffer:null,metrics:null,pendingReadback:!1,inScene:!1,cleanupAfterPending:!1},this.stateByContainer.set(e,r),r)}cleanupState(e){if(e.pendingReadback){e.cleanupAfterPending=!0;return}e.metrics=null,e.inScene=!1,e.cleanupAfterPending=!1,this.pendingStates.delete(e),e.readbackBuffer?.destroy(),e.readbackBuffer=null}};var Dt=Float32Array.BYTES_PER_ELEMENT;function p(...t){if(t.length>4)throw new Error("A vec4 layout lane cannot contain more than four fields.");return{type:"vec4f",fields:t}}function D(t){let e=Object.keys(t),r=e.length*4,n=r*Dt,s=(i,o,a)=>{let l=o*r;if(l<0||l+r>i.length)throw new RangeError("GPU struct write is outside the target buffer.");i.fill(0,l,l+r);for(let d=0;d<e.length;d+=1){let h=e[d],f=t[h].fields,u=a[h],c=l+d*4;for(let b=0;b<f.length;b+=1)i[c+b]=u[f[b]]}};return{floatCount:r,byteSize:n,createArray(i=1){return new Float32Array(Math.max(i,1)*r)},wgsl(i){let o=e.map(a=>`  ${a}: vec4f,`).join(`
`);return`struct ${i} {
${o}
};`},write(i,o){s(i,0,o)},writeAt:s}}var E=class{constructor(e,r,n){this.device=e;this.layout=r;this.data=r.createArray(),this.buffer=e.createBuffer({size:r.byteSize,usage:n})}device;layout;data;buffer;get bindingResource(){return{buffer:this.buffer}}write(e){this.layout.write(this.data,e),this.device.queue.writeBuffer(this.buffer,0,this.data)}destroy(){this.buffer.destroy()}},B=class{constructor(e,r,n){this.device=e;this.layout=r;this.usage=n;this.data=r.createArray()}device;layout;usage;data;buffer=null;capacity=0;get bindingResource(){if(!this.buffer)throw new Error("GPU struct array buffer has not been allocated.");return{buffer:this.buffer}}ensureCapacity(e){let r=Math.max(e,1);this.buffer&&r<=this.capacity||(this.buffer?.destroy(),this.buffer=this.device.createBuffer({size:r*this.layout.byteSize,usage:this.usage}),this.data=this.layout.createArray(r),this.capacity=r)}writeAt(e,r){this.layout.writeAt(this.data,e,r)}upload(e){this.buffer&&this.device.queue.writeBuffer(this.buffer,0,this.data,0,Math.max(e,1)*this.layout.floatCount)}destroy(){this.buffer?.destroy(),this.buffer=null,this.capacity=0}};var k=D({params:p("directionX","directionY","radius")}),F=D({canvas:p("width","height"),container:p("opacity"),shape:p("smoothing","bezelWidth","shapeCount","surfaceProfile"),sdf:p("normalGatingEnabled"),sdfParams0:p("blendSupportGatingEnabled","smoothUnionAcceleration"),glass:p("thickness","displacementFactor","ior","dispersion"),content:p("ior","depth"),lighting:p("x","y"),specular:p("strength","width","sharpness","opacity"),specularSecondary:p("oppositeStrength","falloff","reflectionOffset"),tint:p("r","g","b","a"),shadow:p("offsetX","offsetY","spread","blur"),shadowColor:p("r","g","b","a"),debug:p("displacement")}),re=D({inverse0:p("a","c","e","minimumScale"),inverse1:p("b","d","f","cornerRadius"),geometry:p("halfWidth","halfHeight","cornerSmoothing"),contentRange:p("start","count"),submersionGrid:p("offset","columns","rows")}),ne=D({values:p("x","y","z","w")}),z=D({inverse0:p("a","c","e","copiedWidth"),inverse1:p("b","d","f","copiedHeight"),atlasRect:p("u","v","uScale","vScale"),opacity:p("value")}),ie=D({bounds:p("minX","minY","maxX","maxY")}),se=D({canvas:p("width","height","uScale","vScale"),inverse0:p("a","c","e","copiedWidth"),inverse1:p("b","d","f","copiedHeight"),opacity:p("value")});var W=`
struct VertexOutput {
  @builtin(position) position: vec4f,
  @location(0) uv: vec2f,
};

@vertex
fn vertexMain(@builtin(vertex_index) vertexIndex: u32) -> VertexOutput {
  var positions = array<vec2f, 3>(
    vec2f(-1.0, -3.0),
    vec2f(-1.0, 1.0),
    vec2f(3.0, 1.0),
  );

  let position = positions[vertexIndex];
  var output: VertexOutput;
  output.position = vec4f(position, 0.0, 1.0);
  output.uv = vec2f(position.x * 0.5 + 0.5, 0.5 - position.y * 0.5);
  return output;
}
`,Je=`
${W}

@group(0) @binding(0) var downsampleSampler: sampler;
@group(0) @binding(1) var inputTexture: texture_2d<f32>;

@fragment
fn fragmentMain(in: VertexOutput) -> @location(0) vec4f {
  let textureSize = vec2f(textureDimensions(inputTexture));
  let texel = 1.0 / max(textureSize, vec2f(1.0));
  let clampedUv = clamp(in.uv, vec2f(0.0), vec2f(1.0));

  return (
    textureSampleLevel(inputTexture, downsampleSampler, clampedUv + texel * vec2f(-0.5, -0.5), 0.0) +
    textureSampleLevel(inputTexture, downsampleSampler, clampedUv + texel * vec2f(0.5, -0.5), 0.0) +
    textureSampleLevel(inputTexture, downsampleSampler, clampedUv + texel * vec2f(-0.5, 0.5), 0.0) +
    textureSampleLevel(inputTexture, downsampleSampler, clampedUv + texel * vec2f(0.5, 0.5), 0.0)
  ) * 0.25;
}
`,et=`
${W}

@group(0) @binding(0) var upsampleSampler: sampler;
@group(0) @binding(1) var inputTexture: texture_2d<f32>;

@fragment
fn fragmentMain(in: VertexOutput) -> @location(0) vec4f {
  return textureSampleLevel(inputTexture, upsampleSampler, in.uv, 0.0);
}
`,xe=`
${W}

@group(0) @binding(0) var blitSampler: sampler;
@group(0) @binding(1) var inputTexture: texture_2d<f32>;

@fragment
fn fragmentMain(in: VertexOutput) -> @location(0) vec4f {
  return textureSampleLevel(inputTexture, blitSampler, in.uv, 0.0);
}
`,tt=`
${k.wgsl("BlurParams")}
${W}

@group(0) @binding(0) var blurSampler: sampler;
@group(0) @binding(1) var inputTexture: texture_2d<f32>;
@group(0) @binding(2) var<uniform> blurParams: BlurParams;

const ADAPTIVE_BLUR_TAP_RADIUS: f32 = 6.0;
const ADAPTIVE_BLUR_CENTER_WEIGHT: f32 = 0.13702282;
const ADAPTIVE_BLUR_PAIR_OFFSETS: array<f32, 3> = array<f32, 3>(
  1.4584295,
  3.4039848,
  5.3518057,
);
const ADAPTIVE_BLUR_PAIR_WEIGHTS: array<f32, 3> = array<f32, 3>(
  0.23933733,
  0.1394403,
  0.052710965,
);

@fragment
fn fragmentMain(in: VertexOutput) -> @location(0) vec4f {
  let textureSize = vec2f(textureDimensions(inputTexture));
  let blurStep =
    blurParams.params.xy /
    max(textureSize, vec2f(1.0)) *
    (blurParams.params.z / ADAPTIVE_BLUR_TAP_RADIUS);
  let clampedUv = clamp(in.uv, vec2f(0.0), vec2f(1.0));

  var color = textureSampleLevel(inputTexture, blurSampler, clampedUv, 0.0) * ADAPTIVE_BLUR_CENTER_WEIGHT;

  for (var i = 0u; i < 3u; i = i + 1u) {
    let offset = blurStep * ADAPTIVE_BLUR_PAIR_OFFSETS[i];
    let weight = ADAPTIVE_BLUR_PAIR_WEIGHTS[i];
    color =
      color +
      (
        textureSampleLevel(inputTexture, blurSampler, clamp(clampedUv + offset, vec2f(0.0), vec2f(1.0)), 0.0) +
        textureSampleLevel(inputTexture, blurSampler, clamp(clampedUv - offset, vec2f(0.0), vec2f(1.0)), 0.0)
      ) *
      weight;
  }

  return color;
}
`,ae=`
${F.wgsl("Globals")}

${re.wgsl("ShapeData")}

${ne.wgsl("SubmersionCellData")}

struct VertexOutput {
  @builtin(position) position: vec4f,
  @location(0) uv: vec2f,
};

// Smooth union applies a conservative finite-band smooth-min profile after a normal gate.
// Nearly aligned normals are treated as duplicate or nested boundaries and fall
// back toward a hard union; diverging normals get the full blend radius so real
// corners can form a rounded transition. A per-shape submerged-area estimate can
// further scale that blend radius when one shape is mostly inside another
// shape's submersion region.
// globals.sdf.x toggles that normal gate; when disabled, every pair receives
// the full configured smoothing distance.
const SDF_EPSILON: f32 = 0.0001;
const SDF_GRADIENT_STEP_PX: f32 = 1.0;
const SDF_NORMAL_ANGLE_INV_PI: f32 = 0.3183098861837907;
const SDF_SMOOTH_UNION_DEPTH: f32 = 0.25;
const SDF_BLEND_SUPPORT_KERNEL_RADIUS: i32 = 2;
const DEBUG_DISPLACEMENT_ENCODE_SCALE: f32 = 0.01;
// Smooth blending can flatten the fused SDF so one distance unit covers
// more than one screen pixel. Specular is a screen-space rim effect, so it
// converts SDF distance back to pixels with derivatives and caps the correction
// when the local field becomes nearly flat.
const SPECULAR_DISTANCE_SCALE_FLOOR: f32 = 0.25;
// Width of the antialiased feather around the specular band edge in device
// pixels. This is separate from the configured specular band width.
const SPECULAR_EDGE_FEATHER_PX: f32 = 1.0;
const CIRCULAR_CORNER_EXPONENT: f32 = ${2 .toFixed(8)};
const CORNER_SMOOTHING_EXPONENT_DELTA: f32 = ${Le.toFixed(8)};

// Keep the SDF value and its local normal together. The normal is used to decide
// when smoothing is a real edge-to-edge blend instead of an overlap artifact.
struct SdfSample {
  distance: f32,
  gradient: vec2f,
  submergedArea: f32,
};

struct SmoothUnionResult {
  distance: f32,
  leftWeight: f32,
  rightWeight: f32,
};

fn normalizeSdfGradient(gradient: vec2f) -> vec2f {
  let magnitude = length(gradient);
  if (magnitude < SDF_EPSILON) {
    return vec2f(0.0, -1.0);
  }
  return gradient / magnitude;
}

fn hardUnion(left: SdfSample, right: SdfSample) -> SdfSample {
  if (left.distance <= right.distance) {
    return left;
  }
  return right;
}

fn normalAngleGate(value: f32) -> f32 {
  let x = clamp(value, 0.0, 1.0);
  return clamp(x + x * x - x * x * x, 0.0, 1.0);
}

fn shapeLocalPos(shape: ShapeData, pos: vec2f) -> vec2f {
  return vec2f(
    shape.inverse0.x * pos.x + shape.inverse0.y * pos.y + shape.inverse0.z,
    shape.inverse1.x * pos.x + shape.inverse1.y * pos.y + shape.inverse1.z,
  );
}

fn superellipseLength(v: vec2f, exponent: f32) -> f32 {
  let a = abs(v);
  return pow(pow(a.x, exponent) + pow(a.y, exponent), 1.0 / exponent);
}

// CPU hit testing mirrors this in renderer/interaction.ts. If this p-norm
// approximation changes, update that path at the same time.
fn sdSmoothRoundRect(localPos: vec2f, halfSize: vec2f, radius: f32, cornerSmoothing: f32) -> f32 {
  let cornerLimit = min(halfSize.x, halfSize.y);
  let clampedRadius = min(max(radius, 0.0), cornerLimit);
  let q = abs(localPos) - halfSize + vec2f(clampedRadius);
  let maxSmoothingThatFits = select(
    0.0,
    max(cornerLimit / max(radius, SDF_EPSILON) - 1.0, 0.0),
    radius > SDF_EPSILON,
  );
  let effectiveSmoothing = min(clamp(cornerSmoothing, 0.0, 1.0), maxSmoothingThatFits);
  let exponent = CIRCULAR_CORNER_EXPONENT + effectiveSmoothing * CORNER_SMOOTHING_EXPONENT_DELTA;
  let cornerDistance = superellipseLength(max(q, vec2f(0.0)), exponent);
  return cornerDistance + min(max(q.x, q.y), 0.0) - clampedRadius;
}

fn shapeDistanceFromLocal(shape: ShapeData, localPos: vec2f) -> f32 {
  let halfSize = shape.geometry.xy;
  let localDistance = sdSmoothRoundRect(
    localPos - halfSize,
    halfSize,
    shape.inverse1.w,
    shape.geometry.z,
  );
  return localDistance * shape.inverse0.w;
}

fn shapeDistance(shape: ShapeData, pos: vec2f) -> f32 {
  return shapeDistanceFromLocal(shape, shapeLocalPos(shape, pos));
}

fn shapeGradient(shape: ShapeData, pos: vec2f) -> vec2f {
  let eps = SDF_GRADIENT_STEP_PX;
  return normalizeSdfGradient(vec2f(
    shapeDistance(shape, pos + vec2f(eps, 0.0)) - shapeDistance(shape, pos - vec2f(eps, 0.0)),
    shapeDistance(shape, pos + vec2f(0.0, eps)) - shapeDistance(shape, pos - vec2f(0.0, eps)),
  ));
}

fn submersionGridValue(shape: ShapeData, x: i32, y: i32, columns: u32, rows: u32) -> f32 {
  let clampedX = u32(clamp(x, 0, i32(columns) - 1));
  let clampedY = u32(clamp(y, 0, i32(rows) - 1));
  let cellIndex = u32(round(shape.submersionGrid.x)) + clampedY * columns + clampedX;
  let packedValues = submersionCells[cellIndex / 4u].values;
  return packedValues[cellIndex % 4u];
}

fn submersionGridCutoffWeight(offset: f32, kernelRadius: i32) -> f32 {
  let radius = f32(kernelRadius) + 0.5;
  let t = clamp((radius - abs(offset)) * 2.0, 0.0, 1.0);
  return t * t * (3.0 - 2.0 * t);
}

fn submersionGridGaussianWeight(offset: vec2f, kernelRadius: i32) -> f32 {
  return exp(-0.5 * dot(offset, offset)) *
    submersionGridCutoffWeight(offset.x, kernelRadius) *
    submersionGridCutoffWeight(offset.y, kernelRadius);
}

fn shapeSubmergedArea(shape: ShapeData, localPos: vec2f) -> f32 {
  if (globals.sdfParams0.x <= 0.5) {
    return 0.0;
  }

  let size = max(shape.geometry.xy * 2.0, vec2f(SDF_EPSILON));
  let uv = clamp(localPos / size, vec2f(0.0), vec2f(1.0));
  let columns = max(u32(round(shape.submersionGrid.y)), 1u);
  let rows = max(u32(round(shape.submersionGrid.z)), 1u);
  let gridCoord = uv * vec2f(f32(columns), f32(rows)) - vec2f(0.5);
  let center = vec2i(floor(gridCoord + vec2f(0.5)));
  let kernelRadius = SDF_BLEND_SUPPORT_KERNEL_RADIUS;
  var weightedSum = 0.0;
  var weightSum = 0.0;

  for (var offsetY = -2; offsetY <= 2; offsetY += 1) {
    for (var offsetX = -2; offsetX <= 2; offsetX += 1) {
      if (abs(offsetX) > kernelRadius || abs(offsetY) > kernelRadius) {
        continue;
      }
      let cell = center + vec2i(offsetX, offsetY);
      let offset = vec2f(cell) - gridCoord;
      let weight = submersionGridGaussianWeight(offset, kernelRadius);
      weightedSum += submersionGridValue(shape, cell.x, cell.y, columns, rows) * weight;
      weightSum += weight;
    }
  }

  if (weightSum <= SDF_EPSILON) {
    return submersionGridValue(shape, center.x, center.y, columns, rows);
  }

  return weightedSum / weightSum;
}

fn shapeSdfSample(shape: ShapeData, pos: vec2f) -> SdfSample {
  let localPos = shapeLocalPos(shape, pos);
  return SdfSample(
    shapeDistanceFromLocal(shape, localPos),
    shapeGradient(shape, pos),
    shapeSubmergedArea(shape, localPos),
  );
}

fn normalGateForSamples(left: SdfSample, right: SdfSample) -> f32 {
  let normalAlignment = clamp(dot(left.gradient, right.gradient), -1.0, 1.0);
  var normalGate = 1.0;
  if (globals.sdf.x > 0.5) {
    let normalizedAngle = acos(normalAlignment) * SDF_NORMAL_ANGLE_INV_PI;
    normalGate = normalAngleGate(normalizedAngle);
  }
  return normalGate;
}

fn smoothUnionWeight(left: SdfSample, right: SdfSample, blendDistance: f32) -> f32 {
  return clamp(0.5 + 0.5 * (right.distance - left.distance) / max(blendDistance, SDF_EPSILON), 0.0, 1.0);
}

fn hardUnionResult(leftDistance: f32, rightDistance: f32) -> SmoothUnionResult {
  if (leftDistance <= rightDistance) {
    return SmoothUnionResult(leftDistance, 1.0, 0.0);
  }

  return SmoothUnionResult(rightDistance, 0.0, 1.0);
}

fn finiteSmoothUnionResult(
  leftDistance: f32,
  rightDistance: f32,
  correction: f32,
  correctionDerivative: f32,
) -> SmoothUnionResult {
  let leftIsMin = leftDistance <= rightDistance;
  let leftWeight = select(correctionDerivative, 1.0 - correctionDerivative, leftIsMin);
  return SmoothUnionResult(
    min(leftDistance, rightDistance) - correction,
    leftWeight,
    1.0 - leftWeight,
  );
}

fn conservativeSmoothUnionResult(leftDistance: f32, rightDistance: f32, blendDistance: f32) -> SmoothUnionResult {
  let k = max(blendDistance, SDF_EPSILON);
  let progress = clamp(1.0 - abs(leftDistance - rightDistance) / k, 0.0, 1.0);
  if (progress <= SDF_EPSILON) {
    return hardUnionResult(leftDistance, rightDistance);
  }

  let acceleration = clamp(globals.sdfParams0.y, 0.0, 1.0);
  let inverseProgress = 1.0 - progress;
  let remappedProgress = clamp(
    progress - acceleration * progress * inverseProgress * inverseProgress,
    0.0,
    1.0,
  );
  let remapDerivative = 1.0 - acceleration * (
    inverseProgress * inverseProgress -
    2.0 * progress * inverseProgress
  );
  let correction = k * SDF_SMOOTH_UNION_DEPTH * remappedProgress * remappedProgress;
  let derivative = clamp(2.0 * SDF_SMOOTH_UNION_DEPTH * remappedProgress * remapDerivative, 0.0, 1.0);
  return finiteSmoothUnionResult(leftDistance, rightDistance, correction, derivative);
}

fn smoothUnionResult(leftDistance: f32, rightDistance: f32, blendDistance: f32) -> SmoothUnionResult {
  return conservativeSmoothUnionResult(leftDistance, rightDistance, blendDistance);
}

fn smoothstep01(value: f32) -> f32 {
  let x = clamp(value, 0.0, 1.0);
  return x * x * (3.0 - 2.0 * x);
}

fn submergedAreaKScale(submergedArea: f32) -> f32 {
  if (globals.sdfParams0.x <= 0.5) {
    return 1.0;
  }

  let area = clamp(submergedArea, 0.0, 1.0);
  return 1.0 - smoothstep01(area);
}

fn smoothUnion(
  left: SdfSample,
  right: SdfSample,
  smoothing: f32,
  normalGate: f32,
) -> SdfSample {
  let baseBlendDistance = smoothing * normalGate;

  if (baseBlendDistance <= SDF_EPSILON) {
    return hardUnion(left, right);
  }

  let baseH = smoothUnionWeight(left, right, baseBlendDistance);
  let submergedArea = mix(right.submergedArea, left.submergedArea, baseH);
  let kScale = submergedAreaKScale(submergedArea);
  let blendDistance = baseBlendDistance * kScale;

  if (blendDistance <= SDF_EPSILON) {
    return hardUnion(left, right);
  }

  let unionResult = smoothUnionResult(left.distance, right.distance, blendDistance);
  return SdfSample(
    unionResult.distance,
    normalizeSdfGradient(left.gradient * unionResult.leftWeight + right.gradient * unionResult.rightWeight),
    submergedArea,
  );
}

fn sceneSdfSample(pos: vec2f, shapeCount: u32, smoothing: f32) -> SdfSample {
  var result = SdfSample(1e5, vec2f(0.0, -1.0), 0.0);
  var found = false;

  for (var i = 0u; i < shapeCount; i = i + 1u) {
    let nextSample = shapeSdfSample(shapes[i], pos);
    if (!found) {
      result = nextSample;
      found = true;
    } else {
      let centerNormalGate = normalGateForSamples(result, nextSample);
      result = smoothUnion(result, nextSample, smoothing, centerNormalGate);
    }
  }

  return result;
}

fn smootherstep(value: f32) -> f32 {
  let x = clamp(value, 0.0, 1.0);
  return x * x * x * (x * (x * 6.0 - 15.0) + 10.0);
}

fn smootherstepDerivative(value: f32) -> f32 {
  let x = clamp(value, 0.0, 1.0);
  return 30.0 * x * x * (x * (x - 2.0) + 1.0);
}

fn convexSquircle(x: f32) -> vec2f {
  let u = 1.0 - clamp(x, 0.0, 1.0);
  let inside = max(1.0 - pow(u, 4.0), 0.0001);
  let height = sqrt(inside);
  let derivative = 2.0 * pow(u, 3.0) / sqrt(inside);
  return vec2f(height, derivative);
}

fn concaveCircle(x: f32) -> vec2f {
  let squircle = convexSquircle(x);
  return vec2f(1.0 - squircle.x, -squircle.y);
}

fn evaluateHeightProfile(profileIndex: f32, x: f32) -> vec2f {
  if (profileIndex < 0.5) {
    return convexSquircle(x);
  }

  if (profileIndex < 1.5) {
    return concaveCircle(x);
  }

  let convex = convexSquircle(x);
  let concave = concaveCircle(x);
  let blend = smootherstep(x);
  let blendDerivative = smootherstepDerivative(x);
  let height = mix(convex.x, concave.x, blend);
  let derivative = mix(convex.y, concave.y, blend) + (concave.x - convex.x) * blendDerivative;
  return vec2f(height, derivative);
}

@vertex
fn vertexMain(@builtin(vertex_index) vertexIndex: u32) -> VertexOutput {
  var positions = array<vec2f, 3>(
    vec2f(-1.0, -3.0),
    vec2f(-1.0, 1.0),
    vec2f(3.0, 1.0),
  );

  let position = positions[vertexIndex];
  var output: VertexOutput;
  output.position = vec4f(position, 0.0, 1.0);
  output.uv = vec2f(position.x * 0.5 + 0.5, 0.5 - position.y * 0.5);
  return output;
}
`,Se=`
${ae}

@group(0) @binding(0) var<uniform> globals: Globals;
@group(0) @binding(1) var<storage, read> shapes: array<ShapeData>;
@group(0) @binding(2) var<storage, read> submersionCells: array<SubmersionCellData>;

@fragment
fn fragmentMain(in: VertexOutput) -> @location(0) vec4f {
  let shapeCount = u32(globals.shape.z);
  let fragCoord = in.uv * globals.canvas.xy;
  let sdfSample = sceneSdfSample(fragCoord, shapeCount, globals.shape.x);
  let distance = sdfSample.distance;
  let fillMask = 1.0 - smoothstep(0.0, 1.4, distance);
  let pixelWidth = max(fwidth(distance), 0.75);
  let bezelWidth = max(globals.shape.y, pixelWidth * 2.0);
  let inwardDistance = max(-distance, 0.0);
  let bezelProgress = clamp(inwardDistance / bezelWidth, 0.0, 1.0);
  let surfaceDerivative = select(
    evaluateHeightProfile(globals.shape.w, bezelProgress).y,
    0.0,
    inwardDistance > bezelWidth,
  );
  let clampedSlope = min(surfaceDerivative, tan(1.4835298));
  let surfaceSlope = sdfSample.gradient * clampedSlope;

  return vec4f(surfaceSlope * fillMask, 0.0, fillMask);
}
`,ye=`
${ae}

@group(0) @binding(0) var<uniform> globals: Globals;
@group(0) @binding(1) var<storage, read> shapes: array<ShapeData>;
@group(0) @binding(2) var<storage, read> submersionCells: array<SubmersionCellData>;

@fragment
fn fragmentMain(in: VertexOutput) -> @location(0) vec4f {
  let shapeCount = u32(globals.shape.z);
  let fragCoord = in.uv * globals.canvas.xy;
  let shadowCoord = fragCoord - globals.shadow.xy;
  let distance = sceneSdfSample(shadowCoord, shapeCount, globals.shape.x).distance - globals.shadow.z;
  let pixelWidth = max(fwidth(distance), 0.75);
  let alpha = 1.0 - smoothstep(0.0, pixelWidth, distance);

  return vec4f(0.0, 0.0, 0.0, alpha);
}
`,Ce=`
${F.wgsl("Globals")}
${W}

@group(0) @binding(0) var shadowSampler: sampler;
@group(0) @binding(1) var sceneTexture: texture_2d<f32>;
@group(0) @binding(2) var shadowMaskTexture: texture_2d<f32>;
@group(0) @binding(3) var<uniform> globals: Globals;

@fragment
fn fragmentMain(in: VertexOutput) -> @location(0) vec4f {
  let sceneColor = textureSampleLevel(sceneTexture, shadowSampler, in.uv, 0.0);
  let shadowMask = textureSampleLevel(shadowMaskTexture, shadowSampler, in.uv, 0.0).a;
  let containerOpacity = clamp(globals.container.x, 0.0, 1.0);
  let shadowOpacity = clamp(shadowMask * globals.shadowColor.a * containerOpacity, 0.0, 1.0);
  let color = mix(sceneColor.rgb, globals.shadowColor.rgb, shadowOpacity);

  return vec4f(color, sceneColor.a);
}
`,Pe=`
${ae}

@group(0) @binding(0) var<uniform> globals: Globals;
@group(0) @binding(1) var<storage, read> shapes: array<ShapeData>;
@group(0) @binding(2) var<storage, read> submersionCells: array<SubmersionCellData>;
@group(0) @binding(3) var backgroundSampler: sampler;
@group(0) @binding(4) var backgroundTextureSharp: texture_2d<f32>;
@group(0) @binding(5) var backgroundTextureBlurred: texture_2d<f32>;
@group(0) @binding(6) var glassContentTexture: texture_2d<f32>;

${z.wgsl("ContentData")}

@group(0) @binding(7) var<storage, read> contentEntries: array<ContentData>;
@group(0) @binding(8) var displacementFieldTexture: texture_2d<f32>;

fn sampleBackgroundSharp(uv: vec2f) -> vec3f {
  return textureSampleLevel(backgroundTextureSharp, backgroundSampler, uv, 0.0).rgb;
}

fn sampleBackgroundBlurred(uv: vec2f) -> vec3f {
  return textureSampleLevel(backgroundTextureBlurred, backgroundSampler, uv, 0.0).rgb;
}

fn sampleSurfaceSlope(uv: vec2f) -> vec2f {
  let field = textureSampleLevel(displacementFieldTexture, backgroundSampler, uv, 0.0);
  return select(vec2f(0.0), field.xy / max(field.a, SDF_EPSILON), field.a > SDF_EPSILON);
}

fn contentLocalPos(content: ContentData, glassLocalPos: vec2f) -> vec2f {
  return vec2f(
    content.inverse0.x * glassLocalPos.x + content.inverse0.y * glassLocalPos.y + content.inverse0.z,
    content.inverse1.x * glassLocalPos.x + content.inverse1.y * glassLocalPos.y + content.inverse1.z,
  );
}

fn sampleGlassContentAtlas(content: ContentData, localPos: vec2f) -> vec4f {
  let copiedSize = vec2f(content.inverse0.w, content.inverse1.w);
  if (
    any(copiedSize <= vec2f(0.0)) ||
    any(content.atlasRect.zw <= vec2f(0.0)) ||
    any(localPos < vec2f(0.0)) ||
    any(localPos > copiedSize)
  ) {
    return vec4f(0.0);
  }

  let atlasUv = content.atlasRect.xy + localPos * content.atlasRect.zw;
  let contentColor = textureSampleLevel(glassContentTexture, backgroundSampler, atlasUv, 0.0);
  return vec4f(contentColor.rgb, contentColor.a * clamp(content.opacity.x, 0.0, 1.0));
}

fn sampleGlassContentEntry(
  content: ContentData,
  glassLocalRed: vec2f,
  glassLocalGreen: vec2f,
  glassLocalBlue: vec2f,
  contentMask: f32,
) -> vec4f {
  if (contentMask <= 0.0) {
    return vec4f(0.0);
  }

  let contentRed = sampleGlassContentAtlas(content, contentLocalPos(content, glassLocalRed));
  let contentGreen = sampleGlassContentAtlas(content, contentLocalPos(content, glassLocalGreen));
  let contentBlue = sampleGlassContentAtlas(content, contentLocalPos(content, glassLocalBlue));
  let alpha = max(contentGreen.a, max(contentRed.a, contentBlue.a)) * contentMask;
  return vec4f(vec3f(contentRed.r, contentGreen.g, contentBlue.b), alpha);
}

@fragment
fn fragmentMain(in: VertexOutput) -> @location(0) vec4f {
  let shapeCount = u32(globals.shape.z);
  let fragCoord = in.uv * globals.canvas.xy;
  let background = sampleBackgroundSharp(in.uv);
  let containerOpacity = clamp(globals.container.x, 0.0, 1.0);

  let sdfSample = sceneSdfSample(fragCoord, shapeCount, globals.shape.x);
  let distance = sdfSample.distance;
  let fillMask = 1.0 - smoothstep(0.0, 1.4, distance);
  let gradient = sdfSample.gradient;
  let pixelWidth = max(fwidth(distance), 0.75);
  let specularDistanceUnitsPerPx = max(
    length(vec2f(dpdx(distance), dpdy(distance))),
    SPECULAR_DISTANCE_SCALE_FLOOR,
  );
  let specularDistancePx = distance / specularDistanceUnitsPerPx;
  let specularInwardDistancePx = max(-specularDistancePx, 0.0);
  let rimWidthPx = max(globals.specular.y, 0.0001);
  let specularOuterMask = 1.0 - smoothstep(0.0, SPECULAR_EDGE_FEATHER_PX, specularDistancePx);
  let specularInnerMask = 1.0 - smoothstep(
    rimWidthPx,
    rimWidthPx + SPECULAR_EDGE_FEATHER_PX,
    specularInwardDistancePx,
  );
  let rimBandMask = specularOuterMask * specularInnerMask;
  let rimNormal = gradient;
  let lightDir = normalize(
    select(vec2f(1.0, 0.0), globals.lighting.xy, dot(globals.lighting.xy, globals.lighting.xy) > 0.0001),
  );
  let mirroredLightDir = -lightDir;

  let bezelWidth = max(globals.shape.y, pixelWidth * 2.0);
  let inwardDistance = max(-distance, 0.0);
  let bezelProgress = clamp(inwardDistance / bezelWidth, 0.0, 1.0);
  let profileResult = evaluateHeightProfile(globals.shape.w, bezelProgress);
  let profileHeight = profileResult.x * bezelWidth;
  let flatHeight = evaluateHeightProfile(globals.shape.w, 1.0).x * bezelWidth;
  let surfaceHeight = globals.glass.x + select(profileHeight, flatHeight, inwardDistance > bezelWidth);
  let surfaceSlope = sampleSurfaceSlope(in.uv);

  // The displacement prepass filters the 2D bevel slope before we rebuild the
  // 3D surface normal. Keeping this as a surface field, rather than a final
  // pixel displacement, lets the glass and content refraction paths still use
  // their own IOR, depth, and dispersion settings.
  let surfaceNormal = normalize(vec3f(surfaceSlope, 1.0));
  let dispersion = max(globals.glass.w, 0.0);
  let baseIor = max(globals.glass.z, 1.0001);
  let refractedRayRed = refract(
    vec3f(0.0, 0.0, -1.0),
    surfaceNormal,
    1.0 / max(baseIor + dispersion, 1.0001),
  );
  let refractedRayGreen = refract(vec3f(0.0, 0.0, -1.0), surfaceNormal, 1.0 / baseIor);
  let refractedRayBlue = refract(
    vec3f(0.0, 0.0, -1.0),
    surfaceNormal,
    1.0 / max(baseIor - dispersion, 1.0001),
  );
  let displacementPxRed = select(
    refractedRayRed.xy / max(-refractedRayRed.z, 0.0001) * surfaceHeight * globals.glass.y,
    vec2f(0.0),
    fillMask <= 0.0,
  );
  let displacementPxGreen = select(
    refractedRayGreen.xy / max(-refractedRayGreen.z, 0.0001) * surfaceHeight * globals.glass.y,
    vec2f(0.0),
    fillMask <= 0.0,
  );
  let displacementPxBlue = select(
    refractedRayBlue.xy / max(-refractedRayBlue.z, 0.0001) * surfaceHeight * globals.glass.y,
    vec2f(0.0),
    fillMask <= 0.0,
  );
  if (globals.debug.x > 0.5) {
    // Signed pixel displacement is centered at 0.5 for display in the color target:
    // red/green hold x/y displacement, blue stays zero.
    let debugDisplacement = displacementPxGreen * DEBUG_DISPLACEMENT_ENCODE_SCALE + vec2f(0.5);
    let debugColor = mix(background, vec3f(debugDisplacement, 0.0), fillMask);
    return vec4f(mix(background, debugColor, containerOpacity), 1.0);
  }
  let contentBaseIor = max(globals.content.x, 1.0001);
  let contentRefractedRayRed = refract(
    vec3f(0.0, 0.0, -1.0),
    surfaceNormal,
    1.0 / max(contentBaseIor + dispersion, 1.0001),
  );
  let contentRefractedRayGreen = refract(vec3f(0.0, 0.0, -1.0), surfaceNormal, 1.0 / contentBaseIor);
  let contentRefractedRayBlue = refract(
    vec3f(0.0, 0.0, -1.0),
    surfaceNormal,
    1.0 / max(contentBaseIor - dispersion, 1.0001),
  );
  let contentDisplacementPxRed = select(
    contentRefractedRayRed.xy /
      max(-contentRefractedRayRed.z, 0.0001) *
      globals.content.y *
      globals.glass.y,
    vec2f(0.0),
    fillMask <= 0.0,
  );
  let contentDisplacementPxGreen = select(
    contentRefractedRayGreen.xy /
      max(-contentRefractedRayGreen.z, 0.0001) *
      globals.content.y *
      globals.glass.y,
    vec2f(0.0),
    fillMask <= 0.0,
  );
  let contentDisplacementPxBlue = select(
    contentRefractedRayBlue.xy /
      max(-contentRefractedRayBlue.z, 0.0001) *
      globals.content.y *
      globals.glass.y,
    vec2f(0.0),
    fillMask <= 0.0,
  );
  let refractedUvRed = in.uv + displacementPxRed / globals.canvas.xy;
  let refractedUvGreen = in.uv + displacementPxGreen / globals.canvas.xy;
  let refractedUvBlue = in.uv + displacementPxBlue / globals.canvas.xy;
  let refractedColor = vec3f(
    sampleBackgroundBlurred(refractedUvRed).r,
    sampleBackgroundBlurred(refractedUvGreen).g,
    sampleBackgroundBlurred(refractedUvBlue).b,
  );
  let reflectedUv = in.uv + rimNormal * globals.specularSecondary.z / globals.canvas.xy;
  let reflectedColor = sampleBackgroundBlurred(reflectedUv);
  let glass = mix(refractedColor, globals.tint.rgb, globals.tint.a);
  let refractedLuma = dot(refractedColor, vec3f(0.2126, 0.7152, 0.0722));
  let reflectedLuma = dot(reflectedColor, vec3f(0.2126, 0.7152, 0.0722));

  // Reflection only shows when the reflected sample is bright enough and the refracted sample
  // underneath is dark enough to accept it.
  let reflectionPresence = smoothstep(0.2, 0.85, reflectedLuma);
  let refractionAcceptance = 1.0 - smoothstep(0.35, 0.85, refractedLuma);
  let reflectionBlend = reflectionPresence * refractionAcceptance;
  let edgeSpecularColor = mix(refractedColor, reflectedColor, reflectionBlend);

  // Content rendered into per-glass canvas children is sampled from its own sharp atlas,
  // refracted with the same displacement field, and then layered over the tinted backdrop
  // before any specular contributions are applied.
  var glassInterior = glass;
  for (var i = 0u; i < shapeCount; i = i + 1u) {
    let shape = shapes[i];
    let contentStart = u32(shape.contentRange.x);
    let contentCount = u32(shape.contentRange.y);
    let shapeDistanceAtFrag = shapeDistance(shape, fragCoord);
    let contentBand = max(globals.shape.x, pixelWidth);
    let contentMask = 1.0 - smoothstep(contentBand, contentBand + pixelWidth, shapeDistanceAtFrag);
    let glassLocalRed = shapeLocalPos(shape, fragCoord + contentDisplacementPxRed);
    let glassLocalGreen = shapeLocalPos(shape, fragCoord + contentDisplacementPxGreen);
    let glassLocalBlue = shapeLocalPos(shape, fragCoord + contentDisplacementPxBlue);

    for (var contentOffset = 0u; contentOffset < contentCount; contentOffset = contentOffset + 1u) {
      let contentLayer = sampleGlassContentEntry(
        contentEntries[contentStart + contentOffset],
        glassLocalRed,
        glassLocalGreen,
        glassLocalBlue,
        contentMask,
      );
      glassInterior = mix(glassInterior, contentLayer.rgb, contentLayer.a);
    }
  }

  // White specular is a separate rim-only highlight driven by 2D normal/light alignment and
  // then masked back to the configured rim band. The mask uses derivative-scaled
  // screen-pixel distance so smooth SDF blends do not stretch hairline highlights.
  let primaryBandProgress = clamp(
    specularInwardDistancePx / max(rimWidthPx, SPECULAR_EDGE_FEATHER_PX),
    0.0,
    1.0,
  );
  let oppositeBandProgress = primaryBandProgress;
  let primaryStrength = globals.specular.x - globals.specularSecondary.y * primaryBandProgress * primaryBandProgress;
  let oppositeStrength =
    globals.specularSecondary.x - globals.specularSecondary.y * oppositeBandProgress * oppositeBandProgress;
  let oppositeRimBandMask = rimBandMask;
  let rimSpecular = pow(max(dot(rimNormal, lightDir), 0.0), globals.specular.z);
  let mirroredRimSpecular = pow(max(dot(rimNormal, mirroredLightDir), 0.0), globals.specular.z);
  let primarySpecularOpacity = clamp(rimSpecular * primaryStrength, 0.0, 1.0);
  let oppositeSpecularOpacity = clamp(mirroredRimSpecular * oppositeStrength, 0.0, 1.0);
  let combinedRimSpecularOpacity = clamp(
    primarySpecularOpacity * rimBandMask + oppositeSpecularOpacity * oppositeRimBandMask,
    0.0,
    1.0,
  );
  let whiteSpecularOpacity = combinedRimSpecularOpacity * globals.specular.w;
  let coloredEdgeOpacity = combinedRimSpecularOpacity;
  let whiteSpecular = vec3f(1.0) * whiteSpecularOpacity;

  var color = background;
  if (fillMask > 0.0) {
    color = mix(color, glassInterior, fillMask);
    color = mix(color, edgeSpecularColor, coloredEdgeOpacity);
    color = color + whiteSpecular;
  }

  return vec4f(mix(background, color, containerOpacity), 1.0);
}
`,Te=`
${ae}

${ie.wgsl("MetricsBounds")}

@group(0) @binding(0) var<uniform> globals: Globals;
@group(0) @binding(1) var<storage, read> shapes: array<ShapeData>;
@group(0) @binding(2) var<storage, read> submersionCells: array<SubmersionCellData>;
@group(0) @binding(3) var metricsSampler: sampler;
@group(0) @binding(4) var blurredBackdrop: texture_2d<f32>;
@group(0) @binding(5) var<uniform> metricsBounds: MetricsBounds;

@fragment
fn fragmentMain(in: VertexOutput) -> @location(0) vec4f {
  let shapeCount = u32(globals.shape.z);
  let positionPx = mix(metricsBounds.bounds.xy, metricsBounds.bounds.zw, in.uv);
  let insideCanvas =
    all(positionPx >= vec2f(0.0)) &&
    all(positionPx <= globals.canvas.xy);
  let distance = sceneSdfSample(positionPx, shapeCount, globals.shape.x).distance;
  // This uses bezel width as the interior cutoff. For heavily fused shapes with
  // spacing wider than the bezel, the transition band can extend past this threshold,
  // but we accept that simplification for now because it does not occur in our target use cases.
  let isInterior = insideCanvas && distance <= -globals.shape.y;
  let color = textureSampleLevel(blurredBackdrop, metricsSampler, positionPx / globals.canvas.xy, 0.0).rgb;
  return vec4f(color, select(0.0, 1.0, isInterior));
}
`,Ee=`
${se.wgsl("HtmlCompositeParams")}

@group(0) @binding(0) var compositeSampler: sampler;
@group(0) @binding(1) var sceneTexture: texture_2d<f32>;
@group(0) @binding(2) var htmlTexture: texture_2d<f32>;
@group(0) @binding(3) var<uniform> params: HtmlCompositeParams;

struct VertexOutput {
  @builtin(position) position: vec4f,
  @location(0) uv: vec2f,
};

@vertex
fn vertexMain(@builtin(vertex_index) vertexIndex: u32) -> VertexOutput {
  var positions = array<vec2f, 3>(
    vec2f(-1.0, -3.0),
    vec2f(-1.0, 1.0),
    vec2f(3.0, 1.0),
  );

  let position = positions[vertexIndex];
  var output: VertexOutput;
  output.position = vec4f(position, 0.0, 1.0);
  output.uv = vec2f(position.x * 0.5 + 0.5, 0.5 - position.y * 0.5);
  return output;
}

@fragment
fn fragmentMain(in: VertexOutput) -> @location(0) vec4f {
  let sceneColor = textureSampleLevel(sceneTexture, compositeSampler, in.uv, 0.0);
  let fragCoord = in.uv * params.canvas.xy;
  let localPos = vec2f(
    params.inverse0.x * fragCoord.x + params.inverse0.y * fragCoord.y + params.inverse0.z,
    params.inverse1.x * fragCoord.x + params.inverse1.y * fragCoord.y + params.inverse1.z,
  );
  let copiedSize = vec2f(params.inverse0.w, params.inverse1.w);

  if (
    any(params.canvas.zw <= vec2f(0.0)) ||
    any(copiedSize <= vec2f(0.0)) ||
    any(localPos < vec2f(0.0)) ||
    any(localPos > copiedSize)
  ) {
    return sceneColor;
  }

  let htmlColor = textureSampleLevel(htmlTexture, compositeSampler, localPos * params.canvas.zw, 0.0);
  let htmlAlpha = htmlColor.a * clamp(params.opacity.x, 0.0, 1.0);
  return vec4f(mix(sceneColor.rgb, htmlColor.rgb, htmlAlpha), 1.0);
}
`;var rt={r:0,g:0,b:0,a:1};function v(t,e,r){return t.createBindGroup({layout:e.getBindGroupLayout(0),entries:r})}function Bt(t,e,r=rt){t.beginRenderPass({colorAttachments:[{clearValue:r,loadOp:"clear",storeOp:"store",view:e.createView()}]}).end()}function x(t,{pipeline:e,bindGroup:r,target:n,clearValue:s=rt}){let i=t.beginRenderPass({colorAttachments:[{clearValue:s,loadOp:"clear",storeOp:"store",view:n.createView()}]});i.setPipeline(e),i.setBindGroup(0,r),i.draw(3),i.end()}var oe=class{constructor(e,r){this.device=e;this.encoder=e.createCommandEncoder(),this.currentTexture=r.sceneA,this.nextTexture=r.sceneB,Bt(this.encoder,this.currentTexture)}device;encoder;currentTexture;nextTexture;get current(){return this.currentTexture}get next(){return this.nextTexture}submitAndSwap(){this.device.queue.submit([this.encoder.finish()]),this.encoder=this.device.createCommandEncoder();let e=this.currentTexture;this.currentTexture=this.nextTexture,this.nextTexture=e}submit(){this.device.queue.submit([this.encoder.finish()])}};var Mt=6,le={r:0,g:0,b:0,a:0};function _t(t,e){let r=Number.isFinite(e)?Math.max(0,Math.floor(e)):0,n=Number.isFinite(t)?Math.max(t,0):0;if(n<=0)return{skip:!0,level:0,scale:1,effectiveRadius:0};let s=Math.ceil(Math.log2(n/Mt)),i=Math.min(Math.max(s,0),r),o=2**i;return{skip:!1,level:i,scale:o,effectiveRadius:n/o}}function Y(t,e){let r=t.createShaderModule({code:Je}),n=t.createShaderModule({code:tt}),s=t.createShaderModule({code:et}),i=g.UNIFORM|g.COPY_DST;return{pipelines:{downsample:Re(t,e,r),blur:Re(t,e,n),upsample:Re(t,e,s)},horizontalBuffer:new E(t,k,i),verticalBuffer:new E(t,k,i)}}function X(t){t?.horizontalBuffer.destroy(),t?.verticalBuffer.destroy()}function V({device:t,sampler:e,encoder:r,source:n,radiusPx:s,chain:i,resources:o}){if(i.levels.length===0)return n;let a=_t(s,i.levels.length-1);if(a.skip)return n;let l=n;for(let u=1;u<=a.level;u+=1){let c=i.levels[u],b=v(t,o.pipelines.downsample,[{binding:0,resource:e},{binding:1,resource:l.createView()}]);x(r,{pipeline:o.pipelines.downsample,bindGroup:b,target:c.ping,clearValue:le}),l=c.ping}let d=i.levels[a.level];At(a.effectiveRadius,o.horizontalBuffer,o.verticalBuffer);let h=v(t,o.pipelines.blur,[{binding:0,resource:e},{binding:1,resource:l.createView()},{binding:2,resource:o.horizontalBuffer.bindingResource}]);x(r,{pipeline:o.pipelines.blur,bindGroup:h,target:d.pong,clearValue:le});let f=v(t,o.pipelines.blur,[{binding:0,resource:e},{binding:1,resource:d.pong.createView()},{binding:2,resource:o.verticalBuffer.bindingResource}]);x(r,{pipeline:o.pipelines.blur,bindGroup:f,target:d.ping,clearValue:le}),l=d.ping;for(let u=a.level-1;u>=0;u-=1){let c=i.levels[u],b=v(t,o.pipelines.upsample,[{binding:0,resource:e},{binding:1,resource:l.createView()}]);x(r,{pipeline:o.pipelines.upsample,bindGroup:b,target:c.pong,clearValue:le}),l=c.pong}return l}function Re(t,e,r){return t.createRenderPipeline({layout:"auto",vertex:{module:r,entryPoint:"vertexMain"},fragment:{module:r,entryPoint:"fragmentMain",targets:[{format:e}]},primitive:{topology:"triangle-list"}})}function At(t,e,r){let n=Math.max(t,0);e.write({params:{directionX:1,directionY:0,radius:n}}),r.write({params:{directionX:0,directionY:1,radius:n}})}function w(t,e,r,n){return t.createTexture({size:{width:r,height:n,depthOrArrayLayers:1},format:e,usage:T.COPY_SRC|T.TEXTURE_BINDING|T.RENDER_ATTACHMENT|T.COPY_DST})}function $(t,e,r,n){let s=[],i=Math.max(Math.floor(r),1),o=Math.max(Math.floor(n),1);for(;s.push({ping:w(t,e,i,o),pong:w(t,e,i,o),width:i,height:o}),!(i===1&&o===1);)i=Math.max(Math.ceil(i/2),1),o=Math.max(Math.ceil(o/2),1);return{format:e,levels:s}}function ue(t){if(t)for(let e of t.levels)e.ping.destroy(),e.pong.destroy()}function De(t){t&&(ue(t.backdropBlur),ue(t.displacementBlur),ue(t.shadowBlur),t.sceneA.destroy(),t.sceneB.destroy())}function nt(t){return Ze(t)}function Ge(t){return me(t)}function Be(t,e,r){return t<=0||e<=0||r<=0?0:t/e*r}function Me(t,e,r){return t<=0||e<=0||r<=0?0:t/e/r}function Ot(t,e){return t==="hairline"?1:t*e}var _e="rgba16float",Ae="rgba8unorm",Lt=1,It=12,st=1;function Ht(t){return t==="convex"?0:t==="concave"?1:2}function Ut(){return{cells:[],columns:1,rows:1}}function Nt(t,e,r){return Math.min(Math.max(t,e),r)}function at(t){let e=ve();for(let r of t)ee(e,r.x,r.y);return{aabb:e,area:H(t),polygon:t}}function it(t,e){return Math.min(Math.max(Math.ceil(t/Math.max(e,st)),Lt),It)}function kt(t,e,r,n){let s=it(e,n),i=it(r,n),o=e/s,a=r/i,l=[],d=(h,f,u,c)=>at([S(t,h,f),S(t,u,f),S(t,u,c),S(t,h,c)]);for(let h=0;h<i;h+=1)for(let f=0;f<s;f+=1){let u=f*o,c=h*a;l.push({bounds:d(u,c,u+o,c+a)})}return{cells:l,columns:s,rows:i}}var we=class{backdropMetrics=new te(()=>this.destroyed);destroyed=!1;currentDpr=1;width=1;height=1;contentSource=null;device;format;globalsBuffer;shapesBuffer=null;submersionCellsBuffer;backdropMetricsBoundsBuffer;htmlCompositeParamsBuffer;emptyContentEntriesBuffer;sampler;backdropBlurResources;displacementBlurResources;shadowBlurResources;displacementFieldPipeline;shadowMaskPipeline;shadowCompositePipeline;glassPipeline;htmlCompositePipeline;backdropMetricsPipeline;blitPipeline;targets=null;backdropMetricsTarget;constructor({device:e,format:r}){this.device=e,this.format=r,this.sampler=e.createSampler({magFilter:"linear",minFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"});let n=g.UNIFORM|g.COPY_DST;this.globalsBuffer=new E(e,F,n),this.submersionCellsBuffer=new B(e,ne,g.STORAGE|g.COPY_DST),this.submersionCellsBuffer.ensureCapacity(0),this.backdropMetricsBoundsBuffer=new E(e,ie,n),this.htmlCompositeParamsBuffer=new E(e,se,n),this.emptyContentEntriesBuffer=new B(e,z,g.STORAGE|g.COPY_DST),this.emptyContentEntriesBuffer.ensureCapacity(0),this.backdropBlurResources=Y(e,r),this.displacementBlurResources=Y(e,_e),this.shadowBlurResources=Y(e,Ae),this.displacementFieldPipeline=e.createRenderPipeline({layout:"auto",vertex:{module:e.createShaderModule({code:Se}),entryPoint:"vertexMain"},fragment:{module:e.createShaderModule({code:Se}),entryPoint:"fragmentMain",targets:[{format:_e}]},primitive:{topology:"triangle-list"}}),this.glassPipeline=e.createRenderPipeline({layout:"auto",vertex:{module:e.createShaderModule({code:Pe}),entryPoint:"vertexMain"},fragment:{module:e.createShaderModule({code:Pe}),entryPoint:"fragmentMain",targets:[{format:r}]},primitive:{topology:"triangle-list"}}),this.shadowMaskPipeline=e.createRenderPipeline({layout:"auto",vertex:{module:e.createShaderModule({code:ye}),entryPoint:"vertexMain"},fragment:{module:e.createShaderModule({code:ye}),entryPoint:"fragmentMain",targets:[{format:Ae}]},primitive:{topology:"triangle-list"}}),this.shadowCompositePipeline=e.createRenderPipeline({layout:"auto",vertex:{module:e.createShaderModule({code:Ce}),entryPoint:"vertexMain"},fragment:{module:e.createShaderModule({code:Ce}),entryPoint:"fragmentMain",targets:[{format:r}]},primitive:{topology:"triangle-list"}}),this.htmlCompositePipeline=e.createRenderPipeline({layout:"auto",vertex:{module:e.createShaderModule({code:Ee}),entryPoint:"vertexMain"},fragment:{module:e.createShaderModule({code:Ee}),entryPoint:"fragmentMain",targets:[{format:r}]},primitive:{topology:"triangle-list"}}),this.backdropMetricsPipeline=e.createRenderPipeline({layout:"auto",vertex:{module:e.createShaderModule({code:Te}),entryPoint:"vertexMain"},fragment:{module:e.createShaderModule({code:Te}),entryPoint:"fragmentMain",targets:[{format:"rgba8unorm"}]},primitive:{topology:"triangle-list"}}),this.blitPipeline=e.createRenderPipeline({layout:"auto",vertex:{module:e.createShaderModule({code:xe}),entryPoint:"vertexMain"},fragment:{module:e.createShaderModule({code:xe}),entryPoint:"fragmentMain",targets:[{format:r}]},primitive:{topology:"triangle-list"}}),this.backdropMetricsTarget=e.createTexture({size:{width:32,height:32,depthOrArrayLayers:1},format:"rgba8unorm",usage:T.RENDER_ATTACHMENT|T.COPY_SRC}),this.backdropMetrics.setDevice(e)}setBackdropMetricsTracking(e,r){this.backdropMetrics.setTracking(e,r)}getBackdropMetrics(e){return this.backdropMetrics.getMetrics(e)}render(e){if(this.destroyed)return;this.width=Math.max(1,Math.floor(e.width)),this.height=Math.max(1,Math.floor(e.height)),this.currentDpr=Math.max(e.dpr,1e-4),this.contentSource=e.contentSource??null,this.syncTargets();let r=e.layers??(e.scene?nt(e.scene):[]);try{this.drawFrame(r,e.outputTexture,e.backdropTexture??null)}finally{this.contentSource=null}}destroy(){this.destroyed||(this.destroyed=!0,De(this.targets),this.targets=null,this.backdropMetricsTarget.destroy(),this.globalsBuffer.destroy(),this.shapesBuffer?.destroy(),this.submersionCellsBuffer.destroy(),this.emptyContentEntriesBuffer.destroy(),X(this.backdropBlurResources),X(this.displacementBlurResources),X(this.shadowBlurResources),this.backdropMetricsBoundsBuffer.destroy(),this.htmlCompositeParamsBuffer.destroy(),this.backdropMetrics.destroy())}syncTargets(){this.targets&&this.targets.backdropBlur.levels[0]?.width===this.width&&this.targets.backdropBlur.levels[0]?.height===this.height||(De(this.targets),this.targets={backdropBlur:$(this.device,this.format,this.width,this.height),displacementBlur:$(this.device,_e,this.width,this.height),shadowBlur:$(this.device,Ae,this.width,this.height),sceneA:w(this.device,this.format,this.width,this.height),sceneB:w(this.device,this.format,this.width,this.height)})}ensureShapesBuffer(e){this.shapesBuffer||(this.shapesBuffer=new B(this.device,re,g.STORAGE|g.COPY_DST)),this.shapesBuffer.ensureCapacity(e)}uploadSubmersionCells(e){let r=Math.ceil(e.length/4);this.submersionCellsBuffer.ensureCapacity(r);for(let n=0;n<Math.max(r,1);n+=1){let s=n*4;this.submersionCellsBuffer.writeAt(n,{values:{x:e[s]??0,y:e[s+1]??0,z:e[s+2]??0,w:e[s+3]??0}})}this.submersionCellsBuffer.upload(r)}resolveBlendSupportCellSize(e){return Math.max(e.blendSupportGating.cellSize,st)}writeGlobals(e,r){let n=this.currentDpr,s=j(e.normalGating),i=r>1;this.globalsBuffer.write({canvas:{width:this.width,height:this.height},container:{opacity:e.opacity},shape:{smoothing:e.spacing*n,bezelWidth:e.bezelWidth*n,shapeCount:r,surfaceProfile:Ht(e.surfaceProfile)},sdf:{normalGatingEnabled:s.enabled&&i?1:0},sdfParams0:{blendSupportGatingEnabled:e.blendSupportGating.enabled&&i?1:0,smoothUnionAcceleration:Nt(e.smoothUnion.acceleration,0,1)},glass:{thickness:e.thickness*n,displacementFactor:e.displacementFactor,ior:e.ior,dispersion:e.dispersion},content:{ior:e.contentIor,depth:e.contentDepth*n},lighting:{x:Math.sin(e.lightDirection),y:-Math.cos(e.lightDirection)},specular:{strength:e.specularStrength,width:Ot(e.specularWidth,n),sharpness:e.specularSharpness,opacity:e.specularOpacity},specularSecondary:{oppositeStrength:e.oppositeSpecularStrength,falloff:e.specularFalloff,reflectionOffset:e.reflectionOffset*n},tint:{r:e.tint.r,g:e.tint.g,b:e.tint.b,a:e.tint.a},shadow:{offsetX:e.shadowOffsetX*n,offsetY:e.shadowOffsetY*n,spread:e.shadowSpread*n,blur:e.shadowBlur*n},shadowColor:{r:e.shadowColor.r,g:e.shadowColor.g,b:e.shadowColor.b,a:e.shadowColor.a},debug:{displacement:e.debugDisplacement?1:0}})}writeBackdropMetricsBounds(e){this.backdropMetricsBoundsBuffer.write({bounds:{minX:e.minX,minY:e.minY,maxX:e.maxX,maxY:e.maxY}})}packShapes(e,r){let n=this.currentDpr,s=Ge(e),i=ve(),o=this.resolveBlendSupportCellSize(e),a=0;this.ensureShapesBuffer(s.length);let l=this.shapesBuffer,d=[];for(let u of s){let c=u.glass;if(c.width<=0||c.height<=0)continue;let b=M(r,u.transform),C=pe(b,n),Oe=q(C);if(!Oe)continue;let ot=S(C,0,0),lt=S(C,c.width,0),ut=S(C,0,c.height),ct=S(C,c.width,c.height),O=at([ot,lt,ct,ut]);ee(i,O.aabb.minX,O.aabb.minY),ee(i,O.aabb.maxX,O.aabb.maxY);let dt=this.contentSource?.getGlassContentRange?.(c),pt=c.width*.5,ht=c.height*.5;d.push({bounds:O,contentRange:dt??void 0,cornerRadius:c.cornerRadius,cornerSmoothing:c.cornerSmoothing,halfHeight:ht,halfWidth:pt,inverse:Oe,minimumScale:Ne(C),submersionCellOffset:0,submersionGrid:Ut(),worldDevice:C}),a+=1}let h=e.blendSupportGating.enabled&&a>1;if(h)for(let u of d)u.submersionGrid=kt(u.worldDevice,u.halfWidth*2,u.halfHeight*2,o);let f=[];for(let u of d){let c=h?Ve(d,u).values:Array.from({length:u.submersionGrid.cells.length},()=>0);u.submersionCellOffset=f.length,f.push(...c)}return this.uploadSubmersionCells(f),d.forEach((u,c)=>{l?.writeAt(c,{inverse0:{a:u.inverse.a,c:u.inverse.c,e:u.inverse.e,minimumScale:u.minimumScale},inverse1:{b:u.inverse.b,d:u.inverse.d,f:u.inverse.f,cornerRadius:u.cornerRadius},geometry:{halfWidth:u.halfWidth,halfHeight:u.halfHeight,cornerSmoothing:u.cornerSmoothing},contentRange:{start:u.contentRange?.start??0,count:u.contentRange?.count??0},submersionGrid:{offset:u.submersionCellOffset,columns:u.submersionGrid.columns,rows:u.submersionGrid.rows}})}),l?.upload(a),{shapeCount:a,bounds:je(i)?i:null}}renderDisplacementField(e,r){if(!this.shapesBuffer?.buffer||!this.targets)return null;let n=this.targets.displacementBlur.levels[0],s=v(this.device,this.displacementFieldPipeline,[{binding:0,resource:this.globalsBuffer.bindingResource},{binding:1,resource:this.shapesBuffer.bindingResource},{binding:2,resource:this.submersionCellsBuffer.bindingResource}]);return x(e,{pipeline:this.displacementFieldPipeline,bindGroup:s,target:n.ping,clearValue:{r:0,g:0,b:0,a:0}}),V({device:this.device,sampler:this.sampler,encoder:e,source:n.ping,radiusPx:r.displacementBlur*this.currentDpr,chain:this.targets.displacementBlur,resources:this.displacementBlurResources})}renderShadow(e,r,n,s){if(s.opacity<=0||s.shadowColor.a<=0||!this.shapesBuffer?.buffer||!this.targets)return!1;let i=this.targets.shadowBlur.levels[0],o=v(this.device,this.shadowMaskPipeline,[{binding:0,resource:this.globalsBuffer.bindingResource},{binding:1,resource:this.shapesBuffer.bindingResource},{binding:2,resource:this.submersionCellsBuffer.bindingResource}]);x(e,{pipeline:this.shadowMaskPipeline,bindGroup:o,target:i.ping,clearValue:{r:0,g:0,b:0,a:0}});let a=V({device:this.device,sampler:this.sampler,encoder:e,source:i.ping,radiusPx:s.shadowBlur*this.currentDpr,chain:this.targets.shadowBlur,resources:this.shadowBlurResources}),l=v(this.device,this.shadowCompositePipeline,[{binding:0,resource:this.sampler},{binding:1,resource:r.createView()},{binding:2,resource:a.createView()},{binding:3,resource:this.globalsBuffer.bindingResource}]);return x(e,{pipeline:this.shadowCompositePipeline,bindGroup:l,target:n}),!0}shouldRenderShadow(e){return e.opacity>0&&e.shadowColor.a>0&&!!this.shapesBuffer?.buffer&&!!this.targets}renderBackdropMetrics(e,r,n,s){if(!this.shapesBuffer?.buffer||!n||r.pendingReadback)return!n&&!r.pendingReadback&&(r.metrics=null),!1;if(this.backdropMetrics.ensureResources(r),!r.readbackBuffer)return!1;this.writeBackdropMetricsBounds(n);let i=v(this.device,this.backdropMetricsPipeline,[{binding:0,resource:this.globalsBuffer.bindingResource},{binding:1,resource:this.shapesBuffer.bindingResource},{binding:2,resource:this.submersionCellsBuffer.bindingResource},{binding:3,resource:this.sampler},{binding:4,resource:s.createView()},{binding:5,resource:this.backdropMetricsBoundsBuffer.bindingResource}]);return x(e,{pipeline:this.backdropMetricsPipeline,bindGroup:i,target:this.backdropMetricsTarget,clearValue:{r:0,g:0,b:0,a:0}}),e.copyTextureToBuffer({texture:this.backdropMetricsTarget},{buffer:r.readbackBuffer,bytesPerRow:256,rowsPerImage:32},{width:32,height:32,depthOrArrayLayers:1}),!0}renderContainer(e,r,n,s,i){if(!this.shapesBuffer?.buffer)return;let o=this.contentSource?.contentEntriesBindingResource??this.emptyContentEntriesBuffer.bindingResource,a=this.contentSource?.atlasTexture??r,l=v(this.device,this.glassPipeline,[{binding:0,resource:this.globalsBuffer.bindingResource},{binding:1,resource:this.shapesBuffer.bindingResource},{binding:2,resource:this.submersionCellsBuffer.bindingResource},{binding:3,resource:this.sampler},{binding:4,resource:r.createView()},{binding:5,resource:n.createView()},{binding:6,resource:a.createView()},{binding:7,resource:o},{binding:8,resource:s.createView()}]);x(e,{pipeline:this.glassPipeline,bindGroup:l,target:i})}writeHtmlCompositeParams(e){if(!e.inverseTransform)return;let r=e.inverseTransform;this.htmlCompositeParamsBuffer.write({canvas:{width:this.width,height:this.height,uScale:Me(e.deviceWidth,e.width,e.textureWidth),vScale:Me(e.deviceHeight,e.height,e.textureHeight)},inverse0:{a:r.a,c:r.c,e:r.e,copiedWidth:Be(e.copiedDeviceWidth,e.deviceWidth,e.width)},inverse1:{b:r.b,d:r.d,f:r.f,copiedHeight:Be(e.copiedDeviceHeight,e.deviceHeight,e.height)},opacity:{value:e.html.opacity}})}compositeHtmlLayer(e,r,n,s){if(!s.filteredTexture&&!s.texture||!s.inverseTransform)return;this.writeHtmlCompositeParams(s);let i=v(this.device,this.htmlCompositePipeline,[{binding:0,resource:this.sampler},{binding:1,resource:r.createView()},{binding:2,resource:(s.filteredTexture??s.texture).createView()},{binding:3,resource:this.htmlCompositeParamsBuffer.bindingResource}]);x(e,{pipeline:this.htmlCompositePipeline,bindGroup:i,target:n})}blitTexture(e,r,n){let s=v(this.device,this.blitPipeline,[{binding:0,resource:this.sampler},{binding:1,resource:r.createView()}]);x(e,{pipeline:this.blitPipeline,bindGroup:s,target:n})}drawFrame(e,r,n){if(this.destroyed||!this.targets)return;let s=new Set,i=new oe(this.device,this.targets);n&&this.blitTexture(i.encoder,n,i.current);for(let o of e){if(o.child instanceof P){if(o.child.opacity<=0)continue;let c=this.contentSource?.getSceneHtmlEntry?.(o.child);if(!c||!c.texture||!c.inverseTransform)continue;this.compositeHtmlLayer(i.encoder,i.current,i.next,c),i.submitAndSwap();continue}if(o.child.opacity<=0)continue;let a=this.packShapes(o.child,o.transform);this.writeGlobals(o.child,a.shapeCount);let l=o.child.blur*this.currentDpr,d=V({device:this.device,sampler:this.sampler,encoder:i.encoder,source:i.current,radiusPx:l,chain:this.targets.backdropBlur,resources:this.backdropBlurResources});l<=0&&this.shouldRenderShadow(o.child)&&(d=this.targets.backdropBlur.levels[0].pong,this.blitTexture(i.encoder,i.current,d));let h=this.renderDisplacementField(i.encoder,o.child);if(!h)continue;let f=this.backdropMetrics.getTrackedState(o.child),u=!1;f&&(s.add(o.child),u=this.renderBackdropMetrics(i.encoder,f,a.bounds,d)),this.renderShadow(i.encoder,i.current,i.next,o.child)&&i.submitAndSwap(),this.renderContainer(i.encoder,i.current,d,h,i.next),i.submitAndSwap(),f&&u&&this.backdropMetrics.scheduleReadback(f)}this.backdropMetrics.markSceneMembership(s),this.blitTexture(i.encoder,i.current,r),i.submit()}};export{G as Container,_ as Glass,A as Scene,we as WebGpuGlassCore};
