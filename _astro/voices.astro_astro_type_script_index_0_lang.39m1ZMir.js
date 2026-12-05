import{g as e,i as t}from"./api.CWUr5Awq.js";import{t as n}from"./auth-guard.B8SdfO0o.js";n();var r=document.getElementById(`voices-status`),i=document.getElementById(`voices-grid`),a=await e(`/api/voices`);if(!a.ok)r.classList.remove(`animate-pulse`),r.innerHTML=`Voices are served live by the fleet API. The voices endpoint ({API_BASE}/api/voices) is not reachable right now (${t(a.error)}) — no voices are baked into this page. Conversions created via <a href="/create" class="text-primary hover:underline">Create</a> still run live against the fleet.`;else{let e=a.data?.voices||a.data||[];r.classList.add(`hidden`),e.length?i.innerHTML=e.map(e=>`<div class="glass rounded-2xl p-5">
            <div class="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-3">🎙</div>
            <div class="font-semibold">${t(e.name)}</div>
            <div class="text-xs text-muted-foreground mb-3">${t([e.gender,e.accent,e.language].filter(Boolean).join(` · `))}</div>
            ${e.previewUrl?`<audio controls preload="none" class="w-full" src="${t(e.previewUrl)}"></audio>`:``}
          </div>`).join(``):i.innerHTML=`<div class="glass rounded-2xl p-6 text-sm text-muted-foreground sm:col-span-2 lg:col-span-3">No voices available yet.</div>`}try{let n=await e(`/api/voice-clones/list`);if(n.ok){let e=(n.data?.clones||[]).filter(e=>e.status===`ready`);if(e.length){let n=document.createElement(`div`);n.className=`mt-10`,n.innerHTML=`
          <h2 class="font-display text-lg font-semibold mb-1">Cloned Voices — Real Scholar Profiles</h2>
          <p class="text-xs text-muted-foreground mb-4">Profiles built from real reciter reference audio · male · ready. Selectable in <a href="/create" class="text-primary hover:underline">Create</a>; clone renders run the fleet clone engines (neural attempt, then the honest documented fallback).</p>
          <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            ${e.map(e=>`<div class="glass rounded-2xl p-5">
                  <div class="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-3">🧬</div>
                  <div class="font-semibold">${t(e.name)}</div>
                  <div class="text-xs text-muted-foreground mb-3">${t([e.gender,e.language,e.qualityScore,e.status].filter(Boolean).join(` · `))}</div>
                  <a href="/create?clone=${encodeURIComponent(e.id)}" class="text-xs text-primary hover:underline">Use in Create →</a>
                </div>`).join(``)}
          </div>`,i.parentElement.appendChild(n),r.classList.add(`hidden`)}}}catch{}