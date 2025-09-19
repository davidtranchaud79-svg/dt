/* Fouquet’s Suite — v9.3.3 */
const FIXED_CATEGORIES=["Entrée","Vinaigrette","Plat","Sauce","Pâte","Divers"];
const translations={
  fr:{accueil:"Accueil",pertes:"Pertes",journalier:"Journalier",mensuel:"Inventaire Mensuel",recettes:"Recettes",rapports:"Rapports",config:"Configuration",
      pwa_subtitle:"PWA connectée à Google Apps Script & Google Sheets.",kpi_pertes:"Pertes 7j (kg)",kpi_stock:"Valeur de stock",kpi_mensuel:"% Avancement mensuel",
      kpi_top:"Top produit perdu",decl_perte:"Déclarer une perte",produit:"Produit",quantite:"Quantité",unite:"Unité",motif:"Motif",zone:"Zone",
      enregistrer:"Enregistrer",mvt_journalier:"Mouvements journaliers",modele_mvt:"Modèle de mouvement",inv_mensuel:"Inventaire mensuel",mois:"Mois (AAAA-MM)",
      prix:"Prix (optionnel)",ajouter_ligne:"Ajouter la ligne",valider_zone:"Valider zone",lignes_enreg:"Lignes enregistrées",rechercher:"Rechercher",portions:"Portions (x)",
      periode:"Période (AAAA-MM)",type:"Type",generer:"Générer",ouvrir_rapport:"Ouvrir le rapport",cfg_hint:"Colle l’URL Apps Script (Web App /exec) et la clé API si activée.",
      langue:"Langue",annuler:"Annuler",tester_enregistrer:"Tester & Enregistrer",perteErr:"❌ Erreur de saisie",invValideOK:"✅ Zone validée",choisir_categorie:"— Choisir une catégorie —",choisir_recette:"— Choisir une recette —"},
  en:{accueil:"Home",pertes:"Losses",journalier:"Daily",mensuel:"Monthly Inventory",recettes:"Recipes",rapports:"Reports",config:"Settings",
      pwa_subtitle:"PWA connected to Google Apps Script & Google Sheets.",kpi_pertes:"7-day Losses (kg)",kpi_stock:"Stock value",kpi_mensuel:"% Monthly progress",
      kpi_top:"Top lost product",decl_perte:"Record a loss",produit:"Product",quantite:"Quantity",unite:"Unit",motif:"Reason",zone:"Area",
      enregistrer:"Save",mvt_journalier:"Daily movements",modele_mvt:"Movement template",inv_mensuel:"Monthly inventory",mois:"Month (YYYY-MM)",
      prix:"Price (optional)",ajouter_ligne:"Add line",valider_zone:"Validate area",lignes_enreg:"Recorded lines",rechercher:"Search",portions:"Servings (x)",
      periode:"Period (YYYY-MM)",type:"Type",generer:"Generate",ouvrir_rapport:"Open report",cfg_hint:"Paste Apps Script Web App URL (/exec) and API key if enabled.",
      langue:"Language",annuler:"Cancel",tester_enregistrer:"Test & Save",perteErr:"❌ Input error",invValideOK:"✅ Area validated",choisir_categorie:"— Choose a category —",choisir_recette:"— Choose a recipe —"},
  it:{accueil:"Home",pertes:"Perdite",journalier:"Giornaliero",mensuel:"Inventario Mensile",recettes:"Ricette",rapports:"Rapporti",config:"Configurazione",
      pwa_subtitle:"PWA connessa a Google Apps Script & Google Sheets.",kpi_pertes:"Perdite 7g (kg)",kpi_stock:"Valore magazzino",kpi_mensuel:"% Avanzamento mensile",
      kpi_top:"Prodotto più perso",decl_perte:"Registrare una perdita",produit:"Prodotto",quantite:"Quantità",unite:"Unità",motif:"Motivo",zone:"Zona",
      enregistrer:"Salva",mvt_journalier:"Movimenti giornalieri",modele_mvt:"Modello movimento",inv_mensuel:"Inventario mensile",mois:"Mese (AAAA-MM)",
      prix:"Prezzo (opzionale)",ajouter_ligne:"Aggiungi riga",valider_zone:"Convalida zona",lignes_enreg:"Righe registrate",rechercher:"Cerca",portions:"Porzioni (x)",
      periode:"Periodo (AAAA-MM)",type:"Tipo",generer:"Genera",ouvrir_rapport:"Apri rapporto",cfg_hint:"Incolla l’URL Apps Script Web App (/exec) e la chiave API se attiva.",
      langue:"Lingua",annuler:"Annulla",tester_enregistrer:"Testa & Salva",perteErr:"❌ Errore di inserimento",invValideOK:"✅ Zona convalidata",choisir_categorie:"— Scegli una categoria —",choisir_recette:"— Scegli una ricetta —"}
};
const state={
  apiBaseUrl:localStorage.getItem('fs_api')||'',
  apiKey:localStorage.getItem('fs_key')||'',
  lang:localStorage.getItem('fs_lang')||(navigator.language.startsWith('it')?'it':(navigator.language.startsWith('en')?'en':'fr')),
  whoami:{email:'-',role:'-'},
  kpi:{pertes7j:0,valeurStock:0,progressMensuel:0,topPerdu:'-',pertes7jSeries:[]},
  templates:[],zones:[],recettes:[],categories:FIXED_CATEGORIES.slice(),invLines:[],
  selectedCat:'',selectedRecipeId:''
};
function t(k){return (translations[state.lang]&&translations[state.lang][k])||k}
function $(s){return document.querySelector(s)}
function headers(){const h={};if(state.apiKey)h['X-API-Key']=state.apiKey;return h}
function applyI18n(){document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=t(el.getAttribute('data-i18n'))})}
function show(id){document.querySelectorAll('.view').forEach(v=>v.classList.add('hidden'));const sec=$(id);if(sec)sec.classList.remove('hidden');document.querySelectorAll('.nav-link').forEach(a=>a.classList.remove('active'));const link=document.querySelector('a[href="'+id+'"]');if(link)link.classList.add('active')}
async function fetchJSON(url,opts={},timeout=12000){const ctrl=new AbortController();const id=setTimeout(()=>ctrl.abort(),timeout);try{const res=await fetch(url,{...opts,signal:ctrl.signal});if(!res.ok)throw new Error(res.status+' '+res.statusText);return await res.json()}finally{clearTimeout(id)}}

async function refreshAll(){
  applyI18n();
  try{
    const base=(state.apiBaseUrl||'').replace(/\/+$/,'');
    const j=await fetchJSON(base+'?path=initBundle',{headers:headers()});
    if(j.ok){
      state.whoami=j.whoami||state.whoami;
      state.kpi=j.kpi||state.kpi;
      state.templates=j.templates||[];
      state.zones=j.zones||[];
      state.recettes=j.recettes||[];
      if(Array.isArray(j.categories)&&j.categories.length){
        const allowed = FIXED_CATEGORIES.filter(c=>j.categories.includes(c));
        state.categories = allowed.length?allowed:FIXED_CATEGORIES.slice();
      }
    }
  }catch(e){ console.warn(e); }

  $('#whoamiBox').textContent='Utilisateur : '+(state.whoami.email||'-')+' | Rôle : '+(state.whoami.role||'-');
  ['kpiPertes','kpiStock','kpiMensuel','kpiTop'].forEach(id=>$('#'+id).classList.remove('skeleton'));
  $('#kpiPertes').textContent=state.kpi.pertes7j||0;
  $('#kpiStock').textContent=(state.kpi.valeurStock||0).toLocaleString('fr-FR')+' €';
  $('#kpiMensuel').textContent=(state.kpi.progressMensuel||0)+'%';
  $('#kpiTop').textContent=state.kpi.topPerdu||'-';

  const opts='<option value="">—</option>'+state.zones.map(z=>`<option value="${z}">${z}</option>`).join('');
  $('#perteZone').innerHTML=opts; $('#mensuelZone').innerHTML=opts;

  const catSel=document.getElementById('recetteCat');
  catSel.innerHTML=`<option value="">${t('choisir_categorie')}</option>`+state.categories.map(c=>`<option value="${c}">${c}</option>`).join('');
  populateRecipeSelect(); renderSelectedRecipe();
}

function recipesByCategory(cat){
  return (state.recettes||[]).filter(r=>(!cat||r.categorie===cat));
}
function getRecipeById(id){return (state.recettes||[]).find(r=>r.id===id)}
function populateRecipeSelect(){
  const sel=document.getElementById('recetteSelect');
  const list=recipesByCategory(state.selectedCat);
  sel.innerHTML=`<option value="">${t('choisir_recette')}</option>`+list.map(r=>`<option value="${r.id}">${r.nom}</option>`).join('');
}
function renderSelectedRecipe(){
  const container=document.getElementById('recetteDetail');
  const mult=Number(document.getElementById('recetteMult')?.value||1);
  const r=getRecipeById(state.selectedRecipeId);
  if(!r){container.innerHTML='<div class="muted">—</div>';return}
  const ings=(r.ingredients||[]).map(i=>{
    const q=Math.round((Number(i.qte||0)*mult)*1000)/1000;
    return `<li>${i.nom} — ${q} ${i.unite||''}</li>`;
  }).join('');
  container.innerHTML=`<h3>${r.nom}</h3><ul>${ings}</ul>`;
}

async function submitPerte(){
  const produit=$('#perteProduit').value.trim(),qte=Number($('#perteQte').value||0),unite=$('#perteUnite').value,motif=$('#perteMotif').value.trim(),zone=$('#perteZone').value;
  const status=$('#perteStatus'); status.textContent='…';
  try{
    if(!produit||!(qte>0)||!unite) throw new Error(t('perteErr'));
    const base=(state.apiBaseUrl||'').replace(/\/+$/,'');
    const url=base+'?path=mouvement&type=PERTE&produit='+encodeURIComponent(produit)+'&qte='+qte+'&unite='+encodeURIComponent(unite)+'&motif='+encodeURIComponent(motif)+'&zone='+encodeURIComponent(zone);
    const j=await fetchJSON(url,{headers:headers()});
    if(!j.ok) throw new Error(j.error||'Erreur');
    status.textContent='✅';
    await refreshAll();
  }catch(e){ status.textContent='❌ '+(e.message||'Erreur') }
}

async function submitJournalier(){
  const code=$('#tmplSelect').value,qte=Number($('#journalierQte').value||0);
  const status=$('#journalierStatus');status.textContent='…';
  try{
    const tplt=state.templates.find(x=>x.code===code); if(!tplt||!(qte>0)) throw new Error('Données invalides');
    const base=(state.apiBaseUrl||'').replace(/\/+$/,'');
    const url=base+'?path=mouvement&type='+(tplt.flux||'MVT')+'&produit='+encodeURIComponent(tplt.produit)+'&qte='+qte+'&unite='+encodeURIComponent(tplt.unite||'kg')+'&motif='+encodeURIComponent(tplt.label||tplt.code)+'&zone='+encodeURIComponent(tplt.zone||'');
    const j=await fetchJSON(url,{headers:headers()});
    if(!j.ok) throw new Error(j.error||'Erreur');
    status.textContent='✅';
    await refreshAll();
  }catch(e){ status.textContent='❌ '+(e.message||'Erreur') }
}

async function addInvLine(){
  const mois=$('#mensuelPeriode').value.trim()||new Date().toISOString().slice(0,7);
  const zone=$('#mensuelZone').value,produit=$('#invProd').value.trim(),unite=$('#invUnite').value,qte=Number($('#invQte').value||0),prix=Number($('#invPrix').value||0);
  const status=$('#mensuelStatus');status.textContent='…';
  try{
    if(!mois||!zone||!produit||!unite||!(qte>0)) throw new Error('Données incomplètes');
    const base=(state.apiBaseUrl||'').replace(/\/+$/,'');
    const url=base+'?path=inventaire-ligne&mois='+encodeURIComponent(mois)+'&zone='+encodeURIComponent(zone)+'&produit='+encodeURIComponent(produit)+'&unite='+encodeURIComponent(unite)+'&qte='+qte+'&prix='+prix;
    const j=await fetchJSON(url,{headers:headers()});
    if(!j.ok) throw new Error(j.error||'Erreur');
    status.textContent='✅';
  }catch(e){ status.textContent='❌ '+(e.message||'Erreur') }
}

async function validateInvZone(){
  const zone=$('#mensuelZone').value; const status=$('#mensuelStatus');status.textContent='…';
  try{
    if(!zone) throw new Error('Choisir une zone');
    const base=(state.apiBaseUrl||'').replace(/\/+$/,'');
    const url=base+'?path=inventaire-mensuel&zone='+encodeURIComponent(zone);
    const j=await fetchJSON(url,{headers:headers()});
    if(!j.ok) throw new Error(j.error||'Erreur validation');
    status.textContent=t('invValideOK');
    await refreshAll();
  }catch(e){ status.textContent='❌ '+(e.message||'Erreur') }
}

async function genererRapport(){
  const periode=$('#rPeriode').value.trim()||new Date().toISOString().slice(0,7);
  const type=$('#rType').value; const status=$('#rapportStatus'); status.textContent='…';
  try{
    const base=(state.apiBaseUrl||'').replace(/\/+$/,'');
    const url=base+'?path=rapport&periode='+encodeURIComponent(periode)+'&type='+encodeURIComponent(type);
    const j=await fetchJSON(url,{headers:headers()});
    if(!j.ok) throw new Error(j.error||'Erreur');
    status.textContent='✅';
    if(j.data&&j.data.url){ const a=document.getElementById('rapportA'); a.href=j.data.url; document.getElementById('rapportLink').classList.remove('hidden'); }
  }catch(e){ status.textContent='❌ '+(e.message||'Erreur') }
}

function initNav(){document.querySelectorAll('nav a.nav-link').forEach(a=>{a.addEventListener('click',e=>{e.preventDefault();show(a.getAttribute('href'))})})}
function initEvents(){
  document.getElementById('btnSettings').addEventListener('click',()=>{document.getElementById('cfgUrl').value=state.apiBaseUrl||'';document.getElementById('cfgKey').value=state.apiKey||'';document.getElementById('cfgLang').value=state.lang;document.getElementById('cfgMsg').textContent='';document.getElementById('settingsModal').classList.remove('hidden')});
  document.getElementById('btnCfgCancel').addEventListener('click',()=>document.getElementById('settingsModal').classList.add('hidden'));
  document.getElementById('btnCfgSave').addEventListener('click',testAndSave);
  document.getElementById('btnPerte').addEventListener('click',submitPerte);
  document.getElementById('btnJournalier').addEventListener('click',submitJournalier);
  document.getElementById('btnInvAdd').addEventListener('click',addInvLine);
  document.getElementById('btnInvValider').addEventListener('click',validateInvZone);
  document.getElementById('recetteCat').addEventListener('change',e=>{state.selectedCat=e.target.value;populateRecipeSelect();state.selectedRecipeId='';renderSelectedRecipe()});
  document.getElementById('recetteSelect').addEventListener('change',e=>{state.selectedRecipeId=e.target.value;renderSelectedRecipe()});
  document.getElementById('recetteMult').addEventListener('input',()=>renderSelectedRecipe());
}

async function testAndSave(){
  const url=(document.getElementById('cfgUrl').value||'').trim();
  const key=(document.getElementById('cfgKey').value||'').trim();
  const lang=document.getElementById('cfgLang').value||'fr';
  const msg=document.getElementById('cfgMsg');
  msg.textContent='…';
  try{
    if(!url) throw new Error('URL requise');
    const j=await fetchJSON(url.replace(/\/+$/,'')+'?path=whoami',{headers:key?{'X-API-Key':key}:{}}); if(!j.ok) throw new Error(j.error||'API invalide');
    state.apiBaseUrl=url; state.apiKey=key; state.lang=lang;
    localStorage.setItem('fs_api',url); localStorage.setItem('fs_key',key); localStorage.setItem('fs_lang',lang);
    msg.textContent='✓ OK'; document.getElementById('settingsModal').classList.add('hidden'); await refreshAll();
  }catch(e){ msg.textContent='❌ '+(e.message||'Erreur') }
}

function registerSW(){ if('serviceWorker' in navigator){ navigator.serviceWorker.register('./sw.js').catch(()=>{}) } }
window.addEventListener('load',async()=>{
  applyI18n(); initNav(); initEvents(); registerSW(); show('#home');
  if(!(state.apiBaseUrl||'')){ document.getElementById('settingsModal').classList.remove('hidden'); return; }
  try{ const j=await fetchJSON(state.apiBaseUrl.replace(/\/+$/,'')+'?path=whoami',{headers:headers()}); if(!j.ok) throw new Error('API invalide'); await refreshAll(); }
  catch(e){ document.getElementById('settingsModal').classList.remove('hidden'); const m=document.querySelector('#cfgMsg'); if(m) m.textContent='❌ Connexion API : '+(e.message||'Erreur'); }
});
