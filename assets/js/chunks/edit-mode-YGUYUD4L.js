import"./chunk-3AXXN6QA.js";var I=`/* Bearbeitungsmodus – wird nur geladen, wenn der Modus eingeschaltet ist. */

.edit-mode {
  padding-bottom: 4.5rem;
}

.edit-block {
  position: relative;
  outline: 2px dashed rgb(240 140 20 / 55%);
  outline-offset: -2px;
}

.edit-block:hover,
.edit-block.is-selected {
  outline: 3px solid #f08c14;
  background-color: rgb(240 140 20 / 5%);
}

.edit-badge {
  position: absolute;
  top: 4px;
  left: 4px;
  z-index: 20;
  font: 600 12px/1.4 ui-monospace, Consolas, monospace;
  padding: 1px 6px;
  border-radius: 4px;
  background: #f08c14;
  color: #fff;
  pointer-events: none;
}

.edit-btn {
  position: absolute;
  top: 4px;
  right: 4px;
  z-index: 20;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  min-width: 34px;
  height: 30px;
  padding: 0 7px;
  border: 2px solid #f08c14;
  border-radius: 15px;
  background: #fff;
  color: #c06b00;
  font: 700 13px/1 system-ui, sans-serif;
  cursor: pointer;
  box-shadow: 0 2px 6px rgb(0 0 0 / 18%);
}

.edit-btn.has-comments {
  background: #f08c14;
  color: #fff;
}

.edit-btn:hover {
  transform: scale(1.08);
}

.edit-toolbar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1000;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem 0.6rem;
  padding: 0.6rem 1rem;
  background: #1d2050;
  color: #fff;
  font: 14px/1.3 system-ui, sans-serif;
  box-shadow: 0 -4px 16px rgb(0 0 0 / 25%);
}

.edit-count {
  margin-right: auto;
  opacity: 0.8;
}

.edit-ui button {
  font: 600 14px/1.2 system-ui, sans-serif;
  padding: 0.45rem 0.8rem;
  border-radius: 6px;
  border: 1px solid #9aa0c8;
  background: #fff;
  color: #1d2050;
  cursor: pointer;
}

.edit-ui button.edit-primary {
  background: #f08c14;
  border-color: #f08c14;
  color: #fff;
}

.edit-ui button.edit-danger {
  color: #b3261e;
  border-color: #b3261e;
}

.edit-panel {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 3.5rem;
  z-index: 1001;
  width: min(26rem, 100vw);
  overflow-y: auto;
  padding: 1rem 1.25rem;
  background: #fff;
  color: #1f2233;
  box-shadow: -6px 0 24px rgb(0 0 0 / 20%);
  font: 15px/1.45 system-ui, sans-serif;
}

.edit-panel header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.edit-panel h2 {
  font-size: 1.15rem;
  margin: 0;
  color: #1d2050;
}

.edit-panel h3 {
  font-size: 1rem;
  margin: 1rem 0 0.4rem;
}

.edit-ui .edit-close {
  font-size: 1.4rem;
  line-height: 1;
  padding: 0.1rem 0.6rem;
}

.edit-excerpt {
  margin: 0.75rem 0;
  padding: 0.5rem 0.75rem;
  background: #f6f4ee;
  border-left: 4px solid #f08c14;
  font-size: 0.9rem;
  color: #565b70;
}

.edit-list {
  padding-left: 1.2rem;
  margin: 0.5rem 0 1rem;
}

.edit-list li {
  margin-bottom: 0.75rem;
}

.edit-text {
  margin: 0 0 0.25rem;
  white-space: pre-wrap;
}

.edit-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
  margin-top: 0.4rem;
}

.edit-actions small {
  color: #565b70;
  margin-right: auto;
}

.edit-label {
  display: grid;
  gap: 0.3rem;
  font-weight: 600;
}

.edit-ui textarea {
  width: 100%;
  font: 15px/1.45 system-ui, sans-serif;
  padding: 0.5rem;
  border: 1px solid #9aa0c8;
  border-radius: 6px;
}

.edit-dialog {
  width: min(52rem, 94vw);
  border: 0;
  border-radius: 12px;
  padding: 1.25rem 1.5rem;
  box-shadow: 0 12px 48px rgb(0 0 0 / 35%);
  font: 15px/1.45 system-ui, sans-serif;
  color: #1f2233;
}

.edit-dialog::backdrop {
  background: rgb(29 32 80 / 45%);
}

.edit-dialog h2 {
  margin: 0 0 0.5rem;
  color: #1d2050;
}

.edit-protocol {
  font-family: ui-monospace, Consolas, monospace !important;
  font-size: 13px !important;
}

.edit-status {
  color: #4a7a17;
  font-weight: 600;
}

@media print {
  .edit-ui {
    display: none !important;
  }

  .edit-block {
    outline: 0;
  }
}
`;var U="einest-edit-comments",h="seite";function $(){return{format:"einest-edit-comments",version:1,comments:[]}}function M(n){let i=JSON.parse(n);if(i.format!=="einest-edit-comments"||!Array.isArray(i.comments))throw new Error("Keine Kommentar-Datei der eiNest-Website");return{format:"einest-edit-comments",version:1,comments:i.comments.filter(l=>!!l&&typeof l.id=="string"&&typeof l.block=="string"&&typeof l.text=="string"&&typeof l.page=="string")}}function q(n,i){let e=new Map(n.comments.map(s=>[s.id,s])),l=0,m=0;for(let s of i.comments){let y=e.get(s.id);y?s.updated>y.updated&&(m++,e.set(s.id,s)):(l++,e.set(s.id,s))}return{data:{...$(),comments:[...e.values()]},added:l,updated:m}}function R(n){let i=n.getItem(U);if(!i)return $();try{return M(i)}catch{return $()}}function W(n,i){n.setItem(U,JSON.stringify(i))}function G(n=new Date){return`${n.getTime().toString(36)}-${Math.random().toString(36).slice(2,8)}`}function L(n){return String(n).padStart(2,"0")}function N(n){return`${n.getFullYear()}-${L(n.getMonth()+1)}-${L(n.getDate())} ${L(n.getHours())}:${L(n.getMinutes())}`}function ee(n){return n.split(`
`).map(i=>`> ${i}`).join(`
`)}function te(n,i){return n===i?0:n===h?-1:i===h?1:n.localeCompare(i,"de",{numeric:!0})}function ne(n){if(n===h)return"### Seite allgemein";let[i,e]=n.split("/");return e?`### Block \`${i}\` → Detail \`${e}\``:`### Block \`${n}\``}function J(n,i){let e=["# Änderungswünsche eiNest-Website","",`- Erstellt: ${N(i.created)}`,`- Website-Stand: ${i.build}`,`- Website: ${i.origin}`,`- Kommentare: ${n.length}`,"","Hinweise zur Umsetzung: Jeder Kommentar gehört zu einem Inhaltsblock. Die Kennung (z. B. `funktion-03`) steht in","der Inhaltsdatei als `<!-- block: funktion-03 … -->` unter `content/<sprache>/`. „Seite allgemein“ betrifft die","ganze Seite. Der Auszug zeigt den Text des Blocks zum Zeitpunkt des Kommentars. Ein Detail (`→ Detail sd-karte`)","steht im selben Block als `<!-- detail: sd-karte … -->`."],l=[...new Set(n.map(m=>`${m.lang}\0${m.page}`))].sort((m,s)=>m.localeCompare(s,"de"));for(let m of l){let[s,y]=m.split("\0");e.push("",`## Seite \`${y}\` (${s})`);let v=n.filter(p=>p.lang===s&&p.page===y),w=[...new Set(v.map(p=>p.block))].sort(te);for(let p of w){let E=v.filter(b=>b.block===p).sort((b,k)=>b.created.localeCompare(k.created));e.push("",ne(p));let C=E[0]?.excerpt.trim();C&&p!==h&&e.push("",ee(`Auszug: ${C}`)),e.push(""),E.forEach((b,k)=>{let K=b.text.trim().replace(/\n/g,`
   `);e.push(`${k+1}. ${K}`)})}}return e.push(""),e.join(`
`)}var oe='<svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18"><path fill="currentColor" d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm3 5v2h10V8H7zm0 4v2h7v-2H7z"/></svg>';function t(n,i={},...e){let l=document.createElement(n);return Object.assign(l,i),l.append(...e),l}function ie(n){let i=n.cloneNode(!0);i.querySelectorAll(".edit-ui, svg, .anim__controls, .anim__bigplay, .anim__caption, .more, .hotspots, .art-tools, .app-embed__status, .app-embed__cover").forEach(l=>l.remove());let e=(i.textContent??"").replace(/\s+/g," ").trim();return e.length>160?`${e.slice(0,157)}…`:e}function V(n,i,e){let l=URL.createObjectURL(new Blob([i],{type:e})),m=t("a",{href:l,download:n});document.body.append(m),m.click(),m.remove(),setTimeout(()=>URL.revokeObjectURL(l),1e3)}function Y(n=new Date){return N(n).replace(/[: ]/g,"-")}function ge(n){if(document.body.classList.contains("edit-mode"))return;let i=t("style",{textContent:I});i.dataset.editUi="",document.head.append(i),document.body.classList.add("edit-mode"),document.querySelectorAll("details.more").forEach(o=>o.open=!0);let e={page:document.body.dataset.page??window.location.pathname,lang:document.documentElement.lang||"de",build:document.body.dataset.build??"",storage:window.localStorage,data:R(window.localStorage)},l=[...document.querySelectorAll("[data-block]")],m=new Map;for(let o of l){let r=o.dataset.block;o.classList.add("edit-block");let a=t("span",{className:"edit-ui edit-badge",textContent:r}),d=t("button",{className:"edit-ui edit-btn",type:"button",title:`Kommentare zu ${r}`});d.addEventListener("click",c=>{c.preventDefault(),c.stopPropagation(),k(r,o)}),m.set(r,d),o.prepend(a,d)}let s=t("aside",{className:"edit-ui edit-panel",hidden:!0});s.setAttribute("aria-label","Kommentare"),document.body.append(s);let y=t("span",{className:"edit-count"}),v=t("div",{className:"edit-ui edit-toolbar"},t("strong",{textContent:"Bearbeitungsmodus"}),y,w("Seite kommentieren",()=>k(h,void 0)),w("Alle Kommentare",K),w("Exportieren",Z),w("Importieren",F),w("Abschließen",Q,"edit-primary"),w("Beenden",()=>{sessionStorage.removeItem(n);let o=new URL(window.location.href);o.searchParams.delete("edit"),window.location.href=o.toString()}));v.setAttribute("role","toolbar"),v.setAttribute("aria-label","Bearbeitungsmodus"),document.body.append(v),C();function w(o,r,a=""){let d=t("button",{type:"button",textContent:o,className:a});return d.addEventListener("click",r),d}function p(){W(e.storage,e.data),C()}function E(o){return e.data.comments.filter(r=>r.page===e.page&&r.lang===e.lang&&r.block===o)}function C(){for(let[a,d]of m){let c=E(a).length;d.innerHTML=`${oe}${c?`<span>${c}</span>`:""}`,d.classList.toggle("has-comments",c>0),d.setAttribute("aria-label",c?`${c} Kommentar(e) zu ${a}`:`Kommentar zu ${a} hinzufügen`)}let o=e.data.comments.filter(a=>a.page===e.page&&a.lang===e.lang).length,r=e.data.comments.length;y.textContent=`${o} auf dieser Seite · ${r} insgesamt`}function b(){s.hidden=!0,s.replaceChildren(),document.querySelectorAll(".edit-block.is-selected").forEach(o=>o.classList.remove("is-selected"))}function k(o,r){b(),r?.classList.add("is-selected");let a=r?ie(r):"",d=o===h?"Seite allgemein":`Block ${o}`,c=t("ol",{className:"edit-list"}),f=()=>{c.replaceChildren(...E(o).map(g=>{let D=t("p",{className:"edit-text",textContent:g.text}),B=t("button",{type:"button",textContent:"Bearbeiten"}),T=t("button",{type:"button",textContent:"Löschen"}),O=t("li",{},D,t("div",{className:"edit-actions"},t("small",{textContent:N(new Date(g.updated))}),B,T));return B.addEventListener("click",()=>{let S=t("textarea",{value:g.text,rows:4}),H=t("button",{type:"button",textContent:"Speichern",className:"edit-primary"}),P=t("button",{type:"button",textContent:"Abbrechen"});O.replaceChildren(S,t("div",{className:"edit-actions"},H,P)),S.focus(),H.addEventListener("click",()=>{let _=S.value.trim();_&&(g.text=_,g.updated=new Date().toISOString(),p()),f()}),P.addEventListener("click",f)}),T.addEventListener("click",()=>{window.confirm("Diesen Kommentar löschen?")&&(e.data.comments=e.data.comments.filter(S=>S.id!==g.id),p(),f())}),O}))},x=t("textarea",{rows:4,placeholder:"Was soll hier geändert werden?"}),u=t("button",{type:"button",textContent:"Kommentar hinzufügen",className:"edit-primary"}),z=()=>{let g=x.value.trim();if(!g)return;let D=new Date().toISOString();e.data.comments.push({id:G(),page:e.page,lang:e.lang,block:o,excerpt:a,text:g,created:D,updated:D}),x.value="",p(),f()};u.addEventListener("click",z),x.addEventListener("keydown",g=>{g.key==="Enter"&&(g.ctrlKey||g.metaKey)&&z()});let A=t("button",{type:"button",textContent:"×",className:"edit-close",title:"Schließen"});A.addEventListener("click",b),s.append(t("header",{},t("h2",{textContent:d}),A),...a?[t("p",{className:"edit-excerpt",textContent:a})]:[],c,t("label",{className:"edit-label"},"Neuer Kommentar",x),t("div",{className:"edit-actions"},u,t("small",{textContent:"Strg+Enter fügt hinzu"}))),f(),s.hidden=!1,x.focus()}function K(){b();let o=new Map;for(let d of e.data.comments){let c=`${d.lang} ${d.page}`;o.set(c,[...o.get(c)??[],d])}let r=t("button",{type:"button",textContent:"×",className:"edit-close",title:"Schließen"});r.addEventListener("click",b);let a=[...o.entries()].sort(([d],[c])=>d.localeCompare(c)).map(([d,c])=>{let[,f]=d.split(" "),x=f===e.page;return t("section",{},t("h3",{},x?`${f} (diese Seite)`:f??""),t("ul",{className:"edit-list"},...c.map(u=>t("li",{},t("code",{textContent:u.block===h?"Seite":u.block})," ",u.text))))});s.append(t("header",{},t("h2",{textContent:`Alle Kommentare (${e.data.comments.length})`}),r),...a.length?a:[t("p",{textContent:"Noch keine Kommentare."})]),s.hidden=!1}function Z(){V(`einest-kommentare-${Y()}.json`,`${JSON.stringify(e.data,null,2)}
`,"application/json")}function F(){let o=t("input",{type:"file",accept:".json,application/json"});o.addEventListener("change",async()=>{let r=o.files?.[0];if(r)try{let a=q(e.data,M(await r.text()));e.data=a.data,p(),window.alert(`Import: ${a.added} neu, ${a.updated} aktualisiert.`)}catch(a){window.alert(`Import fehlgeschlagen: ${a.message}`)}}),o.click()}function Q(){b();let o=J(e.data.comments,{created:new Date,build:e.build,origin:document.querySelector("a.brand")?.href??window.location.origin}),r=t("textarea",{value:o,readOnly:!0,rows:18,className:"edit-protocol"}),a=t("span",{className:"edit-status"});a.setAttribute("aria-live","polite");let d=t("button",{type:"button",textContent:"In Zwischenablage kopieren",className:"edit-primary"}),c=t("button",{type:"button",textContent:"Als Datei speichern"}),f=t("button",{type:"button",textContent:"Alle Kommentare löschen",className:"edit-danger"}),x=t("button",{type:"button",textContent:"Schließen"}),u=t("dialog",{className:"edit-ui edit-dialog"},t("h2",{textContent:"Änderungsprotokoll"}),t("p",{textContent:`${e.data.comments.length} Kommentar(e). Geben Sie dieses Protokoll der KI, die die Website pflegt.`}),r,t("div",{className:"edit-actions"},d,c,a,f,x));d.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(o),a.textContent="Kopiert."}catch{r.select(),a.textContent="Bitte mit Strg+C kopieren."}}),c.addEventListener("click",()=>V(`einest-aenderungen-${Y()}.md`,o,"text/markdown")),f.addEventListener("click",()=>{window.confirm("Alle Kommentare auf allen Seiten löschen? Exportieren oder speichern Sie das Protokoll vorher.")&&(e.data=$(),p(),u.close())}),x.addEventListener("click",()=>u.close()),u.addEventListener("close",()=>u.remove()),document.body.append(u),u.showModal()}}export{ge as startEditMode};
