import{l as e,r as t}from"./ui-BEF0c_DG.js";import{I as n}from"./index-D4pHJIyD.js";var r={map:`firstFriend`,difficulty:`easy`,skipTalk:!1,start:`asleep`,wake:7,calm:2,squad:`story`,fog:!0,speed:1,seed:null,tough:!1,panel:!0,friends:`none`,kit:`story`,guard:`grazing`,trial:`choose`},i={...r,skipTalk:!0},a={firstFriend:`First Friend (the Prologue)`,explore:`Exploring the woods (Act I)`,trial:`Old Mossheart's Trial (Act I)`,burrow:`Down the burrow (Act I, Holes in the Barley)`},o={asleep:`Asleep (as in the story)`,awake:`Awake and wandering`,alert:`Already spotted you`},s={story:`By the path (as in the story)`,near:`Behind the log, a few tiles away`,close:`Right next to it`},c={story:`By the path (as in the story)`,guard:`Near the guard's patch`,shrine:`At the shrine`,cave:`At the cave`,inCave:`Inside the cave`},l={story:`By the path (as in the story)`,altar:`By his altar`},u={story:`At the way down (as in the story)`,den:`Near the Burrowbun`},d={choose:`Let me choose`,calm:`Calm him`,battle:`Battle him`},f={none:`Just the Mayor and Juniper`,sprout:`+ a Sproutling`,thorn:`+ a Thornback`,bun:`+ a Burrowbun`,both:`+ a Sproutling and a Treeloper`},p={none:`Nothing`,story:`Offering, 2 treats, lantern`,battle:`2 teas, rattle, shield, 2 treats`,all:`Offering, lantern, tea, rattle, shield, treat`},m={none:{},story:{offering:1,treat:2,lantern:1},battle:{tea:2,rattle:1,shield:1,treat:2},all:{offering:1,lantern:1,tea:1,rattle:1,shield:1,treat:1}},h={grazing:`Grazing (as in the story)`,cross:`Already cross`},g=[1,2,4],_=`mythicdary.testAdventure`,v=(e,t,n,r)=>{let i=Number.parseInt(e,10);return Number.isFinite(i)?Math.max(t,Math.min(n,i)):r};function y(t={}){let n=i,r=a[t.map]?t.map:n.map,m=r===`explore`?c:r===`trial`?l:r===`burrow`?u:s;return{map:r,difficulty:e[t.difficulty]?t.difficulty:n.difficulty,skipTalk:t.skipTalk??n.skipTalk,start:o[t.start]?t.start:n.start,wake:t.wake===null||t.wake===`never`||t.wake===1/0?null:v(t.wake,1,30,n.wake),calm:v(t.calm,0,10,n.calm),squad:m[t.squad]?t.squad:n.squad,fog:t.fog??n.fog,speed:g.includes(Number(t.speed))?Number(t.speed):n.speed,seed:t.seed===null||t.seed===void 0||t.seed===``?null:v(t.seed,0,2**31-1,null),tough:!!(t.tough??n.tough),panel:t.panel??n.panel,friends:f[t.friends]?t.friends:n.friends,kit:p[t.kit]?t.kit:n.kit,guard:h[t.guard]?t.guard:n.guard,trial:d[t.trial]?t.trial:n.trial}}function b(e){e=y(e);let t=i,n=[`adventure`,`test`];return e.map!==t.map&&n.push(`map=${e.map}`),e.difficulty!==t.difficulty&&n.push(`difficulty=${e.difficulty}`),e.skipTalk!==t.skipTalk&&n.push(`talk=${+!e.skipTalk}`),e.start!==t.start&&n.push(`start=${e.start}`),e.wake!==t.wake&&n.push(`wake=${e.wake===null?`never`:e.wake}`),e.calm!==t.calm&&n.push(`calm=${e.calm}`),e.squad!==t.squad&&n.push(`squad=${e.squad}`),e.fog!==t.fog&&n.push(`fog=${e.fog?`on`:`off`}`),e.speed!==t.speed&&n.push(`speed=${e.speed}`),e.seed!==null&&n.push(`seed=${e.seed}`),e.tough&&n.push(`tough=1`),e.panel!==t.panel&&n.push(`panel=${+!!e.panel}`),e.map!==`firstFriend`&&(e.friends!==t.friends&&n.push(`friends=${e.friends}`),e.kit!==t.kit&&n.push(`kit=${e.kit}`)),e.map===`explore`&&e.guard!==t.guard&&n.push(`guard=${e.guard}`),e.map===`trial`&&e.trial!==t.trial&&n.push(`trial=${e.trial}`),`?${n.join(`&`)}`}var x=()=>1+Math.floor(Math.random()*99999);function S(e){try{localStorage.setItem(_,JSON.stringify(y(e)))}catch{}}function C(e){typeof history<`u`&&history.replaceState(null,``,e?b(e):location.pathname)}function w(i,{start:m,back:C}){let w=function(){try{return y(JSON.parse(localStorage.getItem(_)??`{}`))}catch{return y()}}(),T=t(`div`,`testsetup panel`);i.appendChild(T);let E=(e,t,n)=>`<div class="pick" data-pick="${e}">${Object.entries(t).map(([e,t])=>`<button class="btn small brown${e===String(n)?` on`:``}" data-v="${e}">${t}</button>`).join(``)}</div>`,D=()=>{let t=w.map===`explore`,i=w.map===`trial`,_=w.map===`burrow`;T.innerHTML=`<h2>🧪 Test an adventure</h2>
      <div class="hint small">For trying out the adventure. It uses its own save, so it never changes your game.</div>
      <h3>Which adventure?</h3>${E(`map`,a,w.map)}
      <h3>How hard?</h3>${E(`difficulty`,Object.fromEntries(Object.entries(e).map(([e,t])=>[e,t.name])),w.difficulty)}
      ${i?`
      <h3>How to meet him</h3>${E(`trial`,d,w.trial)}
      <h3>Who goes</h3>${E(`friends`,f,w.friends)}
      <h3>What they take</h3>${E(`kit`,p,w.kit)}
      <h3>The squad starts</h3>${E(`squad`,l,w.squad)}`:_?`
      <h3>Who goes</h3>${E(`friends`,f,w.friends)}
      <h3>What they take</h3>${E(`kit`,p,w.kit)}
      <h3>The squad starts</h3>${E(`squad`,u,w.squad)}`:t?`
      <h3>Who goes</h3>${E(`friends`,f,w.friends)}
      <h3>What they take</h3>${E(`kit`,p,w.kit)}
      <h3>The Treeloper guarding its patch</h3>${E(`guard`,h,w.guard)}
      <h3>The squad starts</h3>${E(`squad`,c,w.squad)}`:`
      <h3>The Sproutling</h3>${E(`start`,o,w.start)}
      <div class="row">
        <label title="Only while it's asleep">Wakes up on turn <input type="number" min="1" max="30" data-wake value="${w.wake??7}" ${w.wake===null||w.start!==`asleep`?`disabled`:``}></label>
        <label><input type="checkbox" data-never ${w.wake===null?`checked`:``} ${w.start===`asleep`?``:`disabled`}> never</label>
      </div>
      <div class="row"><label>Starting Calm <input type="range" min="0" max="10" data-calm value="${w.calm}"> <b data-calmv>${w.calm}</b> / 10</label></div>
      <h3>The squad starts</h3>${E(`squad`,s,w.squad)}`}
      <h3>Testing</h3>
      <div class="row">
        <label><input type="checkbox" data-talk ${w.skipTalk?`checked`:``}> Skip Juniper's talk and goal cards</label>
        <label><input type="checkbox" data-fog ${w.fog?``:`checked`}> No fog (see the animal all the time)</label>
        <label><input type="checkbox" data-tough ${w.tough?`checked`:``}> Tough squad (never worn out)</label>
        <label><input type="checkbox" data-panel ${w.panel?`checked`:``}> Live test panel and log</label>
      </div>
      <div class="row">Speed ${E(`speed`,Object.fromEntries(g.map(e=>[e,`${e}×`])),w.speed)}</div>
      <div class="row"><label title="The same seed, and the same moves, give the same dice rolls">Dice seed <input type="number" min="0" data-seed placeholder="a new one each time" value="${w.seed??``}"></label><button class="btn small brown" data-roll title="Pick a seed">🎲</button></div>
      <div class="row end">
        <button class="btn brown" data-back>◀ Back</button>
        <button class="btn small brown" data-story title="Everything as in the story">Story setup</button>
        <button class="btn small brown" data-link title="Copy the address of this setup">🔗 Copy link</button>
        <button class="btn big" data-go>Start test ▶</button>
      </div>`;for(let e of T.querySelectorAll(`[data-pick]`))for(let t of e.querySelectorAll(`button`))t.onclick=()=>{let r=e.dataset.pick;w[r]=r===`speed`?Number(t.dataset.v):t.dataset.v,r===`map`&&(w=y(w)),n(`select`),D()};let O=e=>T.querySelector(e),k=(e,t,n)=>{let r=O(e);r&&(r[t]=n)};k(`[data-wake]`,`onchange`,e=>{w.wake=v(e.target.value,1,30,7)}),k(`[data-never]`,`onchange`,e=>{w.wake=e.target.checked?null:7,D()}),k(`[data-calm]`,`oninput`,e=>{w.calm=Number(e.target.value),O(`[data-calmv]`).textContent=w.calm}),O(`[data-talk]`).onchange=e=>{w.skipTalk=e.target.checked},O(`[data-fog]`).onchange=e=>{w.fog=!e.target.checked},O(`[data-tough]`).onchange=e=>{w.tough=e.target.checked},O(`[data-panel]`).onchange=e=>{w.panel=e.target.checked},O(`[data-seed]`).onchange=e=>{w.seed=e.target.value===``?null:v(e.target.value,0,2**31-1,null)},O(`[data-roll]`).onclick=()=>{w.seed=x(),n(`click`),D()},O(`[data-story]`).onclick=()=>{w=y({...r,map:w.map,seed:w.seed}),n(`click`),D()},O(`[data-link]`).onclick=async()=>{let e=`${location.origin}${location.pathname}${b(w)}`;try{await navigator.clipboard.writeText(e),O(`[data-link]`).textContent=`✔ Copied`}catch{O(`[data-link]`).textContent=e}},O(`[data-back]`).onclick=()=>{n(`click`),T.remove(),C()},O(`[data-go]`).onclick=()=>{n(`done`),w=y(w),S(w),T.remove(),m(w)}};return D(),T}var T=class{constructor(e,n){this.actions=n,this.lines=[],this.box=t(`div`,`testpanel panel dark`),this.box.innerHTML=`<div class="tp-head"><b>🧪 Test</b> <span data-info></span><button class="btn small brown" data-fold title="Fold away">▾</button></div>
      <div class="tp-body">
        <div class="tp-state" data-state></div>
        <div class="tp-row">
          <button class="btn small" data-a="wake" title="Wake the nearest animal up now">⏰ Wake it</button>
          <button class="btn small" data-a="dizzy" title="Wear the nearest animal out: it sits down dizzy">💫 Dizzy</button>
          <span class="tp-label">Calm</span>
          ${[0,4,6,10].map(e=>`<button class="btn small brown" data-calm="${e}" title="Set its Calm to ${e}">${e}</button>`).join(``)}
        </div>
        <div class="tp-row">
          <button class="btn small" data-a="refill" title="Everyone back to full Energy, and back on their feet">💪 Refill Energy</button>
          <button class="btn small brown" data-a="fog" title="Fog on or off">🌫️ Fog</button>
        </div>
        <div class="tp-row">
          <button class="btn small brown" data-a="restart" title="Start again with the same dice">↻ Restart</button>
          <button class="btn small brown" data-a="newSeed" title="Start again with new dice">🎲 New seed</button>
          <button class="btn small brown" data-a="options" title="Change the setup">⚙ Options</button>
        </div>
        <div class="tp-loghead"><b>Log</b><button class="btn small brown" data-copy title="Copy the log">📋 Copy</button></div>
        <div class="tp-log" data-log></div>
      </div>`,e.appendChild(this.box),this.log_=this.box.querySelector(`[data-log]`),this.box.querySelector(`[data-fold]`).onclick=()=>{this.box.classList.toggle(`folded`),this.box.querySelector(`[data-fold]`).textContent=this.box.classList.contains(`folded`)?`▸`:`▾`};for(let e of this.box.querySelectorAll(`[data-a]`))e.onclick=()=>this.actions[e.dataset.a]?.();for(let e of this.box.querySelectorAll(`[data-calm]`))e.onclick=()=>this.actions.setCalm?.(Number(e.dataset.calm));this.box.querySelector(`[data-copy]`).onclick=async()=>{try{await navigator.clipboard.writeText(this.lines.join(`
`)),this.box.querySelector(`[data-copy]`).textContent=`✔ Copied`}catch{}}}log(e,n=``){this.lines.push(e);let r=t(`div`,`tp-line ${n}`);for(r.textContent=e,this.log_.appendChild(r);this.log_.children.length>400;)this.log_.firstChild.remove();this.log_.scrollTop=this.log_.scrollHeight}refresh({info:e,state:t,canAct:n}){let r=this.box.querySelector(`[data-info]`);r.textContent!==e&&(r.textContent=e);let i=this.box.querySelector(`[data-state]`);i.innerHTML!==t&&(i.innerHTML=t);for(let e of this.box.querySelectorAll(`[data-a="wake"], [data-a="dizzy"], [data-a="refill"], [data-calm]`))e.disabled=!n}dispose(){this.box.remove()}};export{f as a,y as c,C as d,w as f,o as i,x as l,m as n,p as o,s as r,T as s,c as t,S as u};