import"./chunk-3AXXN6QA.js";var M=`
.app-guide {
  position: absolute;
  top: 0;
  left: 0;
  width: 0;
  height: 0;
  z-index: 900; /* über der App (Kopfzeile: 30), unter Dialogen (1000), Tooltips (1100) und Menüs */
  pointer-events: none;
  color: var(--text, #1f2233);
  font: 15px/1.4 var(--font, system-ui, sans-serif);
}

.app-guide [hidden] {
  display: none !important;
}

.app-guide__info {
  position: absolute;
  width: 22px;
  height: 22px;
  margin: -11px 0 0 -11px;
  padding: 0;
  border: 2px solid #fff;
  border-radius: 50%;
  background: var(--navy-700, #3b4183);
  color: #fff;
  font: italic 700 13px/1 Georgia, "Times New Roman", serif;
  box-shadow: 0 2px 8px rgb(29 32 80 / 40%);
  cursor: pointer;
  pointer-events: auto;
  animation: guide-pop 0.3s ease-out;
}

.app-guide__info:hover,
.app-guide__info:focus-visible,
.app-guide__info[aria-expanded="true"] {
  background: var(--green-700, #4a7a17);
}

.app-guide__info:focus-visible {
  outline: 3px solid var(--green, #7cb935);
  outline-offset: 2px;
}

.app-guide__ring {
  position: absolute;
  border: 3px solid var(--green, #7cb935);
  border-radius: 8px;
  animation: guide-pulse 1.5s ease-out infinite;
}

.app-guide__hand,
.app-guide__cursor {
  position: absolute;
  width: 26px;
  height: 26px;
  margin: -3px 0 0 -5px;
  transform-origin: 5px 3px;
}

.app-guide__hand {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2.5 L4 19.5 L8.6 15.2 L11.6 22 L14.4 20.8 L11.4 14.2 L17.8 14 Z' fill='%23fff' stroke='%231d2050' stroke-width='1.6' stroke-linejoin='round'/%3E%3C/svg%3E") no-repeat center / contain;
  animation: guide-tap 1.6s ease-in-out infinite;
}

.app-guide__hand::after,
.app-guide__cursor::after {
  content: "";
  position: absolute;
  top: 3px;
  left: 5px;
  width: 8px;
  height: 8px;
  border: 2px solid var(--green, #7cb935);
  border-radius: 50%;
  opacity: 0;
  transform: translate(-50%, -50%);
}

.app-guide__hand::after {
  animation: guide-ripple 1.6s ease-out infinite;
}

.app-guide__cursor {
  z-index: 2;
  filter: drop-shadow(1px 2px 2px rgb(0 0 0 / 35%));
  transition: transform 0.09s ease-out;
}

.app-guide__cursor.is-press {
  transform: scale(0.84);
}

.app-guide__cursor.is-click::after {
  animation: guide-click 0.45s ease-out;
}

.app-guide__hint {
  position: absolute;
  width: 300px;
  max-width: calc(var(--view-w, 400px) - 16px);
  box-sizing: border-box;
  padding: 9px 13px 11px;
  border: 2px solid var(--navy-700, #3b4183);
  border-radius: 6px;
  background: #fff;
  box-shadow: 0 10px 30px rgb(29 32 80 / 30%);
  pointer-events: auto;
  animation: guide-pop 0.25s ease-out;
}

.app-guide__hint--arrow::before {
  content: "";
  position: absolute;
  top: -9px;
  left: var(--arrow-x, 50%);
  width: 14px;
  height: 14px;
  border: 2px solid var(--navy-700, #3b4183);
  border-right: 0;
  border-bottom: 0;
  background: inherit;
  transform: translateX(-50%) rotate(45deg);
}

.app-guide__hint--above::before {
  top: auto;
  bottom: -9px;
  transform: translateX(-50%) rotate(225deg);
}

.app-guide__hint.is-done,
.app-guide__hint.is-final,
.app-guide__hint.is-done::before {
  border-color: var(--green-700, #4a7a17);
}

.app-guide__hint.is-done .app-guide__count::after {
  content: " ✓";
  color: var(--green-700, #4a7a17);
}

/* Vorführung: Erzähltext statt Anleitung */
.app-guide__hint.is-demo {
  border-color: var(--navy-900, #1d2050);
  background: var(--navy-900, #1d2050);
  color: #fff;
}

.app-guide__hint.is-demo::before {
  border-color: var(--navy-900, #1d2050);
}

.is-demo .app-guide__count {
  color: var(--green, #7cb935);
}

.is-demo .app-guide__close {
  color: #fff;
}

.is-demo .app-guide__close:hover,
.is-demo .app-guide__close:focus-visible {
  background: rgb(255 255 255 / 15%);
  color: #fff;
}

.app-guide__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.app-guide__count {
  color: var(--muted, #565b70);
  font-size: 12px;
  font-weight: 600;
}

.is-final .app-guide__count {
  color: var(--green-700, #4a7a17);
  font-size: 15px;
}

.app-guide__close {
  width: 27px;
  height: 27px;
  margin: -3px -6px 0 0;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--muted, #565b70);
  font: 21px/1 system-ui, sans-serif;
  cursor: pointer;
}

.app-guide__close:hover,
.app-guide__close:focus-visible {
  background: var(--navy-100, #e6e8f4);
  color: var(--navy-900, #1d2050);
}

.app-guide__text {
  margin: 4px 0 0;
}

.app-guide__text .nowrap {
  white-space: nowrap;
}

.app-guide__text code {
  font-size: 0.92em;
}

.app-guide__buttons {
  display: flex;
  justify-content: flex-end;
  gap: 6px;
  margin-top: 10px;
}

.app-guide__btn {
  padding: 5px 12px;
  border: 1px solid var(--line, #dcd8cc);
  border-radius: 999px;
  background: #fff;
  color: var(--navy-900, #1d2050);
  font: 600 13.5px/1.2 var(--font, system-ui, sans-serif);
  cursor: pointer;
}

.app-guide__btn:hover,
.app-guide__btn:focus-visible {
  border-color: var(--navy-700, #3b4183);
}

.app-guide__btn--primary {
  border-color: var(--navy-900, #1d2050);
  background: var(--navy-900, #1d2050);
  color: #fff;
}

.app-guide__btn--primary:hover,
.app-guide__btn--primary:focus-visible {
  background: var(--navy-700, #3b4183);
}

@keyframes guide-pulse {
  0% { box-shadow: 0 0 0 0 rgb(124 185 53 / 55%); }
  100% { box-shadow: 0 0 0 14px rgb(124 185 53 / 0%); }
}

@keyframes guide-tap {
  0%, 50%, 80%, 100% { transform: none; }
  62% { transform: scale(0.84); }
}

@keyframes guide-ripple {
  0%, 58% { opacity: 0; width: 6px; height: 6px; }
  64% { opacity: 1; width: 8px; height: 8px; }
  100% { opacity: 0; width: 40px; height: 40px; }
}

@keyframes guide-click {
  0% { opacity: 1; width: 8px; height: 8px; }
  100% { opacity: 0; width: 44px; height: 44px; }
}

@keyframes guide-pop {
  from { opacity: 0; transform: scale(0.94); }
  to { opacity: 1; transform: none; }
}

@media (prefers-reduced-motion: reduce) {
  .app-guide__ring,
  .app-guide__hand,
  .app-guide__hand::after {
    animation: none;
  }
}
`;var E={de:{step:(n,t)=>`Schritt ${n} von ${t}`,demo:(n,t)=>`Vorführung · ${n}/${t}`,next:"Weiter",skip:"Überspringen",showMe:"▶ Zeig es mir",end:"Tour beenden",doneTitle:"Geschafft!",doneText:"Probieren Sie weiter selbst – die ⓘ-Punkte erklären mehr.",info:n=>`Erklärung: ${n}`,close:"Schließen"},en:{step:(n,t)=>`Step ${n} of ${t}`,demo:(n,t)=>`Demo · ${n}/${t}`,next:"Next",skip:"Skip",showMe:"▶ Show me",end:"End tour",doneTitle:"Well done!",doneText:"Keep trying it yourself – the ⓘ points explain more.",info:n=>`Explanation: ${n}`,close:"Close"},fr:{step:(n,t)=>`Étape ${n} sur ${t}`,demo:(n,t)=>`Démonstration · ${n}/${t}`,next:"Suivant",skip:"Passer",showMe:"▶ Montrez-moi",end:"Terminer la visite",doneTitle:"Bravo !",doneText:"Continuez à essayer – les points ⓘ en disent plus.",info:n=>`Explication : ${n}`,close:"Fermer"}},l=n=>new Promise(t=>setTimeout(t,n)),u=(n,t)=>n+Math.random()*(t-n),H=900,I=1500,B=700,L=7;function P(n,t){if(!t||t.width<=0||t.height<=0)return null;let e={x:t.left-n.left+n.x,y:t.top-n.top+n.y,w:t.width,h:t.height},i=e.x+e.w/2,s=e.y+e.h/2;return i>=n.x&&i<=n.x+n.w&&s>=n.y&&s<=n.y+n.h?e:null}function A(n,t,e,i=14,s=8){let o=(x,b,T)=>Math.max(b,Math.min(T,x)),r=e.y+s,h=e.y+e.h-s,a=e.x+s,p=Math.max(a,e.x+e.w-t.w-s);if(!n)return{x:o(e.x+(e.w-t.w)/2,a,p),y:o(h-t.h-16,r,h),above:!1,arrow:null};let v=n.y+n.h+i,g=v+t.h<=h,c=!g&&n.y-i-t.h>=r,y=g?v:c?n.y-i-t.h:o(n.y+n.h/2-t.h/2,r,h-t.h),f=n.x+n.w/2,m=o(f-t.w/2,a,p);if(!g&&!c){let x=n.x+n.w+i,b=n.x-i-t.w;x<=p?m=x:b>=a&&(m=b)}return{x:m,y,above:c,arrow:g||c?o(f-m,16,t.w-16):null}}function S(n,t,e,i,s){let o=1-s;return o*o*o*n+3*o*o*s*t+3*o*s*s*e+s*s*s*i}var k=n=>n*n*n*(10-15*n+6*n*n);function d(n,t,e=""){let i=document.createElement(n);return i.className=t,e&&(i.textContent=e),i}function C(n){let t=document.createElement("template");return t.innerHTML=n,[...t.content.childNodes]}var D=class{o;t;host;style=document.createElement("style");layer=d("div","app-guide");ring=d("div","app-guide__ring");hand=d("div","app-guide__hand");cursor=d("div","app-guide__cursor");hint=d("div","app-guide__hint");infos=[];frame=0;index=-1;finished=!1;stepDone=!1;missingSince=0;lastInput=0;token=0;hintTimer=0;pos=null;playing=!1;demo=!1;rewound=!1;steps;listeners=[];constructor(t){this.o=t,this.steps=t.tour.filter(e=>e.text),this.host=t.root.host,this.t=E[document.documentElement.lang]??E.de,this.style.textContent=M,this.hint.setAttribute("role","status"),this.hint.hidden=!0,this.ring.hidden=this.hand.hidden=this.cursor.hidden=!0,this.cursor.innerHTML='<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M4 2.5 L4 19.5 L8.6 15.2 L11.6 22 L14.4 20.8 L11.4 14.2 L17.8 14 Z" fill="#fff" stroke="#1d2050" stroke-width="1.6" stroke-linejoin="round"/></svg>',this.layer.append(this.ring,this.hand,...this.makeInfos(),this.hint,this.cursor)}get touring(){return this.index>=0&&!this.finished}get list(){return this.demo?this.o.tour:this.steps}start(){if(this.layer.isConnected)return;let t=this.o.root.querySelector(".app-layer");this.o.root.insertBefore(this.style,t),this.o.root.insertBefore(this.layer,t);for(let i of["click","change","input","keydown"]){let s=o=>this.onAppEvent(o);this.o.root.addEventListener(i,s,!0),this.listeners.push([i,s])}let e=()=>{this.tick(),this.frame=requestAnimationFrame(e)};e()}stop(){this.token++,this.leaveDemo(),this.playing=!1,cancelAnimationFrame(this.frame),window.clearTimeout(this.hintTimer);for(let[t,e]of this.listeners.splice(0))this.o.root.removeEventListener(t,e,!0);this.o.closeBubble(),this.layer.remove(),this.style.remove(),this.index=-1,this.pos=null,this.cursor.hidden=!0,this.hint.hidden=!0,this.o.onChange?.()}startTour(){this.steps.length&&(this.token++,this.leaveDemo(),this.playing=!1,this.o.handle.resetView(),this.finished=!1,this.cursor.hidden=!0,this.show(0))}endTour(){this.token++,this.leaveDemo(),this.playing=!1,this.index=-1,this.finished=!1,this.hint.hidden=this.ring.hidden=this.hand.hidden=this.cursor.hidden=!0,this.o.onChange?.()}async play(){if(!this.o.tour.length)return;let t=++this.token;this.playing=!0,this.demo=!0,this.finished=!1,this.o.handle.resetView();let e=this.o.tour[0];this.rewound=e?.action==="click"&&e.target==="sd-card"&&this.o.handle.rewindImport(),this.o.onChange?.(),this.hand.hidden=this.ring.hidden=!0,await l(500);for(let i=0;i<this.o.tour.length;i++){if(t!==this.token)return;let s=this.o.tour[i];this.index=i,this.stepDone=!1,this.renderHint(s,!0);let o=Date.now();if(await this.perform(s,t),t!==this.token)return;let r=(s.demo??s.text??"").replace(/<[^>]+>/g,"").split(/\s+/).length;await l(Math.max(900,r*280-(Date.now()-o)))}t===this.token&&(this.playing=!1,this.rewound=!1,await this.parkCursor(t),this.finish(),this.demo=!1)}leaveDemo(){this.rewound&&this.o.handle.cancelRewind(),this.rewound=!1,this.demo=!1}stopPlaying(){this.playing&&(this.token++,this.playing=!1,this.cursor.hidden=!0,this.pos=null,this.endTour())}makeInfos(){return this.o.info.map(t=>{let e=d("button","app-guide__info","i");return e.type="button",e.hidden=!0,e.setAttribute("aria-label",this.t.info(t.title)),e.setAttribute("aria-expanded","false"),e.addEventListener("click",()=>{let i=d("p","");i.append(...C(t.text)),this.o.showBubble(e,t.title,[i])}),this.infos.push({button:e,point:t}),e})}view(){let t=this.host.getBoundingClientRect();return{left:t.left+this.host.clientLeft,top:t.top+this.host.clientTop,x:this.host.scrollLeft,y:this.host.scrollTop,w:this.host.clientWidth,h:this.host.clientHeight}}boxOf(t,e=this.view()){return P(e,t?.getBoundingClientRect()??null)}usable(t){return!!(t&&t.isConnected&&!t.disabled&&this.boxOf(t))}show(t){window.clearTimeout(this.hintTimer),this.index=t,this.stepDone=!1,this.missingSince=0;let e=this.steps[t];this.o.handle.find(e.target)?.scrollIntoView({block:"nearest",inline:"nearest"}),this.renderHint(e,!1),this.place(),this.o.onChange?.()}renderHint(t,e){let i=this.list.length,s=d("div","app-guide__head");s.append(d("span","app-guide__count",e?this.t.demo(this.index+1,i):this.t.step(this.index+1,i)));let o=d("button","app-guide__close","×");o.type="button",o.setAttribute("aria-label",e?this.t.close:this.t.end),o.addEventListener("click",()=>this.playing?this.stopPlaying():this.endTour()),s.append(o);let r=d("p","app-guide__text");r.append(...C(e?t.demo??t.text??"":t.text??""));let h=d("div","app-guide__buttons");if(!e){if(t.action!=="show"){let p=d("button","app-guide__btn",this.t.showMe);p.type="button",p.addEventListener("click",()=>{this.demoStep()}),h.append(p)}let a=d("button","app-guide__btn app-guide__btn--primary",t.action==="show"?this.t.next:this.t.skip);a.type="button",a.addEventListener("click",()=>this.advance()),h.append(a)}this.hint.replaceChildren(s,r,...h.childElementCount?[h]:[]),this.hint.classList.remove("is-done","is-final"),this.hint.classList.toggle("is-demo",e),this.hint.hidden=!1,this.hint.style.animation="none",this.hint.offsetWidth,this.hint.style.animation="",this.place()}finish(){this.finished=!0,this.index=-1,this.ring.hidden=this.hand.hidden=!0;let t=d("div","app-guide__head");t.append(d("strong","app-guide__count",this.t.doneTitle));let e=d("button","app-guide__close","×");e.type="button",e.setAttribute("aria-label",this.t.close),e.addEventListener("click",()=>this.endTour()),t.append(e),this.hint.replaceChildren(t,d("p","app-guide__text",this.t.doneText)),this.hint.classList.remove("is-demo","is-done"),this.hint.classList.add("is-final"),this.hint.hidden=!1,this.place(),this.o.onChange?.(),this.hintTimer=window.setTimeout(()=>this.endTour(),6e3)}advance(){this.index<0||(this.index>=this.list.length-1?this.finish():this.show(this.index+1))}markDone(){if(this.stepDone||this.playing)return;this.stepDone=!0,this.hint.classList.add("is-done");let t=this.token,e=this.index;window.setTimeout(()=>{t===this.token&&this.index===e&&this.advance()},B)}onAppEvent(t){let e=this.list[this.index];if(!e||!this.touring||this.playing||this.stepDone)return;let i=this.o.handle.find(e.target);!i||!t.composedPath().includes(i)||(e.action==="click"&&t.type==="click"?this.markDone():e.action==="select"&&t.type==="change"?(!e.value||i.value===e.value)&&this.markDone():e.action==="type"&&(t.type==="input"&&(this.lastInput=Date.now()),t.type==="keydown"&&t.key==="Enter"&&this.markDone()))}tick(){let t=this.list[this.index];if(t&&this.touring&&!this.playing&&!this.stepDone){let e=this.o.handle.find(t.target);t.action==="type"&&e&&e.value?.trim()&&this.lastInput&&Date.now()-this.lastInput>H&&(this.lastInput=0,this.markDone()),t.action!=="show"&&!this.usable(e)?(this.missingSince||=Date.now(),Date.now()-this.missingSince>I&&this.advance()):this.missingSince=0}this.place()}place(){let t=this.view();if(!t.w)return;this.layer.style.setProperty("--view-w",`${t.w}px`);for(let{button:r,point:h}of this.infos){let a=this.boxOf(this.o.handle.find(h.at),t);r.hidden=!a,a&&(r.style.left=`${Math.min(t.x+t.w-12,Math.max(t.x+12,a.x+a.w+L))}px`,r.style.top=`${Math.min(t.y+t.h-12,Math.max(t.y+12,a.y-L))}px`)}if(this.hint.hidden)return;let e=this.index>=0?this.list[this.index]:void 0,i=e?this.boxOf(this.o.handle.find(e.target),t):null,s=!!i&&!this.stepDone&&!this.playing;this.ring.hidden=!s,this.hand.hidden=!s||e?.action==="show",i&&s&&(Object.assign(this.ring.style,{left:`${i.x-5}px`,top:`${i.y-5}px`,width:`${i.w+10}px`,height:`${i.h+10}px`}),Object.assign(this.hand.style,{left:`${i.x+Math.min(i.w/2,70)}px`,top:`${i.y+i.h/2}px`}));let o=A(i,{w:this.hint.offsetWidth,h:this.hint.offsetHeight},t);Object.assign(this.hint.style,{left:`${o.x}px`,top:`${o.y}px`}),this.hint.classList.toggle("app-guide__hint--above",o.above),this.hint.classList.toggle("app-guide__hint--arrow",o.arrow!==null),o.arrow!==null&&this.hint.style.setProperty("--arrow-x",`${o.arrow}px`)}async demoStep(){if(!this.touring||this.playing)return;let t=this.token,e=this.steps[this.index];this.playing=!0,await this.perform(e,t),t===this.token&&(await l(500),this.playing=!1,this.cursor.hidden=!0,this.pos=null,this.advance())}animate(t,e,i){return new Promise(s=>{let o=performance.now(),r=h=>{if(e!==this.token)return s(!1);let a=Math.min(1,(h-o)/t);i(a),a<1?requestAnimationFrame(r):s(!0)};requestAnimationFrame(r)})}setCursor(t,e){this.cursor.style.left=`${t}px`,this.cursor.style.top=`${e}px`,this.pos={x:t,y:e}}async moveCursor(t,e){let i=this.boxOf(t);if(!i)return;let s=this.view(),o={x:i.x+Math.min(i.w*u(.35,.6),90),y:i.y+i.h*u(.4,.6)},r=this.pos??{x:s.x+s.w*.86,y:s.y+s.h*.92};this.cursor.hidden&&(this.setCursor(r.x,r.y),this.cursor.hidden=!1);let h=o.x-r.x,a=o.y-r.y,p=Math.hypot(h,a);if(p<2)return;let v=-a/p,g=h/p,c=u(-.18,.18)*p,y=p>220?u(4,9):0,f={x:o.x+h/p*y,y:o.y+a/p*y},m={x:r.x+h*.3+v*c,y:r.y+a*.3+g*c},x={x:r.x+h*.78+v*c*.35,y:r.y+a*.78+g*c*.35},b=Math.min(1250,Math.max(380,260+p*.8));await this.animate(b,e,_=>{let w=k(_);this.setCursor(S(r.x,m.x,x.x,f.x,w),S(r.y,m.y,x.y,f.y,w))})&&y&&await this.animate(140,e,_=>{let w=k(_);this.setCursor(f.x+(o.x-f.x)*w,f.y+(o.y-f.y)*w)})}async parkCursor(t){if(this.cursor.hidden||!this.pos)return;let e=this.view(),i={...this.pos},s={x:Math.min(e.x+e.w-30,i.x+60),y:Math.min(e.y+e.h-30,i.y+50)};await this.animate(500,t,o=>{let r=k(o);this.setCursor(i.x+(s.x-i.x)*r,i.y+(s.y-i.y)*r)}),this.cursor.hidden=!0,this.pos=null}async press(t){this.cursor.classList.add("is-press"),await l(u(80,120)),this.cursor.classList.remove("is-press","is-click"),this.cursor.offsetWidth,this.cursor.classList.add("is-click"),t()}async perform(t,e){let i=this.o.handle.find(t.target);if(i||(await l(500),i=this.o.handle.find(t.target)),!i||e!==this.token||(this.boxOf(i)||(i.scrollIntoView({block:"nearest",inline:"nearest",behavior:"smooth"}),await l(450)),await this.moveCursor(i,e),e!==this.token))return;if(i=this.o.handle.find(t.target)??i,t.action==="show"){let o=this.pos;o&&await this.animate(900,e,r=>this.setCursor(o.x+Math.sin(r*Math.PI)*26,o.y+Math.sin(r*Math.PI*2)*3));return}if(await l(u(160,320)),e!==this.token)return;let s=i;if(t.action==="click")await this.press(()=>s.click()),await this.o.handle.whenIdle();else if(t.action==="select"&&s instanceof HTMLSelectElement){if(await this.press(()=>s.focus()),await l(u(450,650)),e!==this.token)return;s.value=t.value??s.value,s.dispatchEvent(new Event("change",{bubbles:!0}))}else if(t.action==="type"&&s instanceof HTMLInputElement){await this.press(()=>s.focus()),await l(u(250,400)),s.value="";for(let o of t.value??""){if(e!==this.token)return;s.value+=o,s.dispatchEvent(new Event("input",{bubbles:!0})),await l(/[-\s]/.test(o)?u(180,320):u(70,170))}}await l(u(250,400))}};export{D as Guide,P as boxIn,k as minimumJerk,A as placeHint};
