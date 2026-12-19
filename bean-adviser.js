/* Baristiq – Persönlicher Bohnen-Einkaufsberater
   Lokale, regelbasierte Erstversion. Keine externen KI-Dienste. */
function ensureBeanAdviserData(){
 if(!db.beanAdviser||typeof db.beanAdviser!=='object')db.beanAdviser={};
 if(!db.beanAdviser.profile)db.beanAdviser.profile={};
 if(!Array.isArray(db.beanAdviser.coffees))db.beanAdviser.coffees=[];
 return db.beanAdviser;
}
function baEsc(value){return esc(String(value??''));}
function baSelect(name,label,options,value=''){
 return '<label>'+label+'<select name="'+name+'"><option value="">Bitte auswählen</option>'+options.map(x=>'<option value="'+baEsc(x)+'"'+(value===x?' selected':'')+'>'+baEsc(x)+'</option>').join('')+'</select></label>';
}
function beanHubView(){
 return '<h1>Einkaufsberater & Kaffeewissen</h1>'+
 '<p class="m">Wähle, womit du dich beschäftigen möchtest. Beide Bereiche sind eigenständig nutzbar und bleiben lokal in Baristiq verfügbar.</p>'+
 '<section class="c"><h2><span>Mein persönlicher Einkaufsberater</span></h2><p>Lege dein Geschmacksprofil fest, bewerte konkrete Kaffeebohnen und vergleiche ihre Angaben mit deinen persönlichen Muss- und Wunsch-Kriterien.</p><div class="row"><button type="button" class="p" data-a="tab" data-v="beanAdviser">Persönlichen Einkaufsberater öffnen</button></div></section>'+
 '<section class="c"><h2><span>Kaffeewissen & Lexikon</span></h2><p>Entdecke fundiertes, thematisch gegliedertes Kaffeewissen. Die Inhalte sind lokal gespeichert und auch offline nutzbar.</p><div class="row"><button type="button" class="p" data-a="ba-lexicon-hub-open">Kaffeewissen & Lexikon öffnen</button></div></section>'+
 '<section class="c"><h2><span>Technische Berechnungsgrundlagen</span></h2><p>Hier findest du die Modellwerte und Annahmen, die Baristiq für technische Schätzungen und Empfehlungen verwendet – transparent dokumentiert.</p><div class="row"><button type="button" class="p" data-a="tab" data-v="calcBasics">Berechnungsgrundlagen anzeigen</button></div></section>';
}
function baCriterionTokens(value){return String(value||'').split(/[;,\n/|]+/).map(x=>x.trim()).filter(Boolean);}
function baCriterionControls(field,value){
 const items=baCriterionTokens(value);
 if(!items.length)return '';
 return '<div class="ba-criterion-list" style="display:flex;flex-wrap:wrap;gap:6px;margin:7px 0 2px">'+items.map((item,index)=>
  '<span style="display:inline-flex;align-items:center;gap:6px;border:1px solid var(--bd);border-radius:18px;padding:4px 8px;font-size:13px;background:var(--bg)">'+baEsc(item)+' <button type="button" style="padding:2px 6px;font-size:12px" data-a="ba-remove-criterion" data-field="'+field+'" data-index="'+index+'" aria-label="Kriterium '+baEsc(item)+' entfernen">Entfernen</button></span>'
 ).join('')+'</div>';
}
function beanAdviserView(){
 const data=ensureBeanAdviserData(),p=data.profile;
 const coffeeRows=data.coffees.slice().reverse().map(c=>{
  const result=c.assessment||{};
  return '<div class="c"><b>'+baEsc(c.name||'Unbenannter Kaffee')+'</b>'+
   '<div class="m">'+[c.roast,c.country,c.processing].filter(Boolean).map(baEsc).join(' · ')+'</div>'+
   (result.summary?'<p>'+baEsc(result.summary)+'</p>':'')+
   (result.mustMatches?.length?'<div class="m">Muss-Kriterien bestätigt: '+result.mustMatches.map(baEsc).join(', ')+'</div>':'')+
   (result.mustUnconfirmed?.length?'<div class="m">Muss-Kriterien nicht belegt: '+result.mustUnconfirmed.map(baEsc).join(', ')+'</div>':'')+
   (result.matches?.length?'<div class="m">Wunsch-Kriterien erfüllt: '+result.matches.map(baEsc).join(', ')+'</div>':'')+
   (result.conflicts?.length?'<div class="m">Mögliche Abweichungen: '+result.conflicts.map(baEsc).join(', ')+'</div>':'')+
   (result.unknowns?.length?'<div class="m">Nicht angegeben / einzuordnen: '+result.unknowns.map(baEsc).join(', ')+'</div>':'')+
   (result.observations?.length?'<div class="m">Fachliche Hinweise: '+result.observations.map(baEsc).join(' · ')+'</div>':'')+
   (c.beanId?'<div class="m">Bereits in „Meine Kaffeebohnen“ übernommen.</div>':'<div class="row"><button type="button" data-a="ba-transfer" data-id="'+baEsc(c.id)+'">In Bohnenverwaltung übernehmen</button></div>')+
   '<div class="row"><button type="button" data-a="ba-delete" data-id="'+baEsc(c.id)+'">Eintrag löschen</button></div></div>';
 }).join('');
 return '<h1>Mein persönlicher Einkaufsberater</h1>'+
 '<p class="m">Finde Kaffeebohnen, deren Eigenschaften zu deinem Geschmack passen. Baristiq bewertet die Angaben, die du auf einer Verpackung oder Produktseite findest – herstellerunabhängig und vollständig lokal.</p>'+
 '<h2><span>1. Mein Geschmacksprofil</span></h2>'+
 '<form id="ba-profile" class="c">'+
 '<label>Unbedingt erwünschte Aromen (Muss-Kriterien)<br><button type="button" style="display:block;margin:4px 0 6px" data-a="ba-lexicon-help" data-topic="aroma" data-field="mustHave">Kaffeewissen</button><textarea name="mustHave" rows="2" placeholder="Was sollte unbedingt erkennbar sein">'+baEsc(p.mustHave||'')+'</textarea>'+baCriterionControls('mustHave',p.mustHave)+'</label>'+
 '<label>Weitere erwünschte Aromen (Wunsch-Kriterien)<br><button type="button" style="display:block;margin:4px 0 6px" data-a="ba-lexicon-help" data-topic="aroma" data-field="wanted">Kaffeewissen</button><textarea name="wanted" rows="2" placeholder="Meine bevorzugten Aromen">'+baEsc(p.wanted||'')+'</textarea>'+baCriterionControls('wanted',p.wanted)+'</label>'+
 '<label>Zu vermeidende Aromen (z. B. Fruchtigkeit, florale Noten)<br><button type="button" style="display:block;margin:4px 0 6px" data-a="ba-lexicon-help" data-topic="aroma" data-field="avoided">Kaffeewissen</button><textarea name="avoided" rows="2" placeholder="Was ich eher nicht mag">'+baEsc(p.avoided||'')+'</textarea></label>'+
 baSelect('acidity','Bevorzugte Säure',['Sehr gering','Gering','Ausgewogen','Deutlich'],p.acidity||'')+'<button type="button" data-a="ba-lexicon-help" data-topic="acidity" data-field="acidity">Kaffeewissen: Säure</button>'+
 baSelect('body','Bevorzugter Körper',['Leicht','Mittel','Kräftig','Sehr kräftig'],p.body||'')+'<button type="button" data-a="ba-lexicon-help" data-topic="body" data-field="body">Kaffeewissen: Körper</button>'+
 baSelect('sweetness','Bevorzugte Süße',['Wenig','Mittel','Ausgeprägt'],p.sweetness||'')+'<button type="button" data-a="ba-lexicon-help" data-topic="sweetness" data-field="sweetness">Kaffeewissen: Süße</button>'+
 baSelect('bitterness','Bevorzugte Bitterkeit',['Sehr gering','Gering','Ausgewogen','Kräftig'],p.bitterness||'')+'<button type="button" data-a="ba-lexicon-help" data-topic="bitterness" data-field="bitterness">Kaffeewissen: Bitterkeit</button>'+
 '<div class="row"><button class="p" type="button" data-a="ba-save-profile">Geschmacksprofil speichern</button></div></form>'+
 '<h2><span>2. Einen Kaffee beurteilen</span></h2>'+
 '<form id="ba-coffee" class="c">'+
 '<label>Name / Bezeichnung<input name="name" required placeholder="z. B. Espresso-Mischung"></label>'+
 '<div class="g"><label>Arabica-Anteil (%)<input name="ara" type="number" min="0" max="100" step="1" placeholder="z. B. 70"></label><label>Robusta-Anteil (%)<input name="rob" type="number" min="0" max="100" step="1" placeholder="z. B. 30"></label></div><button type="button" data-a="ba-lexicon-help" data-topic="coffee-type-overview" data-field="ara">Kaffeewissen: Kaffeearten & Mischungen</button>'+
 '<div class="g"><label>Herkunftsland<input name="country" placeholder="z. B. Brasilien"></label><button type="button" data-a="ba-lexicon-help" data-topic="origin-overview" data-field="country">Kaffeewissen: Herkunft</button><label>Region<input name="region" placeholder="Optional"></label><button type="button" data-a="ba-lexicon-help" data-topic="origin-overview" data-field="region">Kaffeewissen: Anbauregion</button></div>'+
 '<label>Anbauhöhe<input name="altitude" placeholder="z. B. 1.000–1.400 m"></label><button type="button" data-a="ba-lexicon-help" data-topic="altitude" data-field="altitude">Kaffeewissen: Anbauhöhe</button>'+
 '<label>Varietät<input name="variety" placeholder="z. B. Bourbon, Caturra"></label><button type="button" data-a="ba-lexicon-help" data-topic="variety-overview" data-field="variety">Kaffeewissen: Varietäten</button>'+
 '<label>Aufbereitung<input name="processing" placeholder="z. B. washed, natural, honey"></label><button type="button" data-a="ba-lexicon-help" data-topic="processing-overview" data-field="processing">Kaffeewissen: Aufbereitung</button>'+
 baSelect('roast','Röstgrad',['Sehr hell','Hell','Mittel','Mitteldunkel','Dunkel','Sehr dunkel'])+'<button type="button" data-a="ba-lexicon-help" data-topic="roast-level" data-field="roast">Kaffeewissen: Röstung</button>'+
 '<label>Geschmacksbeschreibung auf der Packung / Produktseite<textarea name="notes" rows="3" placeholder="z. B. dunkle Schokolade, Haselnuss, wenig Säure"></textarea></label>'+
 '<label>Röstdatum<input name="roastDate" type="text" class="date-text-input" inputmode="numeric" autocomplete="off" maxlength="10" placeholder="TT.MM.JJJJ"></label>'+
 '<div class="row"><button class="p" type="button" data-a="ba-assess">Kaffee mit meinem Profil vergleichen</button></div>'+
 '</form>'+
 '<h2><span>3. Meine beurteilten Kaffees</span></h2>'+
 (coffeeRows||'<div class="c m">Noch keine Kaffees beurteilt. Erfasse oben die Angaben einer Verpackung oder Produktseite.</div>')+
 '<div class="c m"><b>So arbeitet die Bewertung</b><br>Baristiq gleicht deine gewünschten und zu vermeidenden Aromabegriffe mit der Produktbeschreibung ab. Weitere Angaben wie Röstgrad, Herkunft, Varietät und Aufbereitung liefern fachliche Orientierung, aber keine sicheren Geschmacksversprechen. Fehlende Informationen werden ausdrücklich als unbekannt behandelt.</div>';
}
function baReadForm(form){const out={};new FormData(form).forEach((value,key)=>out[key]=String(value).trim());if(out.roastDate)out.roastDate=baDateToISO(out.roastDate)||out.roastDate;return out;}
function baDateParts(value){const m=String(value||'').trim().match(/^(\d{2})\.(\d{2})\.(\d{4})$/);if(!m)return null;const day=Number(m[1]),month=Number(m[2]),year=Number(m[3]);const d=new Date(year,month-1,day);if(d.getFullYear()!==year||d.getMonth()!==month-1||d.getDate()!==day)return null;return {day,month,year};}
function baDateToISO(value){const p=baDateParts(value);return p?String(p.year).padStart(4,'0')+'-'+String(p.month).padStart(2,'0')+'-'+String(p.day).padStart(2,'0'):'';}
function baFormatDateInput(value){const digits=String(value||'').replace(/\D/g,'').slice(0,8);return digits.length>4?digits.slice(0,2)+'.'+digits.slice(2,4)+'.'+digits.slice(4):digits.length>2?digits.slice(0,2)+'.'+digits.slice(2):digits;}
document.addEventListener('input',event=>{const field=event.target;if(!field.matches?.('#ba-coffee input[name="roastDate"]'))return;field.value=baFormatDateInput(field.value);field.removeAttribute('aria-invalid');});
function baTokens(text){return String(text||'').toLocaleLowerCase('de-DE').split(/[;,\n/|]+/).map(x=>x.trim()).filter(Boolean);}
function baAssess(coffee,profile){
 const notes=String(coffee.notes||'').toLocaleLowerCase('de-DE');
 const mustHave=baTokens(profile.mustHave),wanted=baTokens(profile.wanted),avoided=baTokens(profile.avoided);
 const mustMatches=mustHave.filter(x=>notes.includes(x)),mustUnconfirmed=mustHave.filter(x=>!notes.includes(x));
 const matches=wanted.filter(x=>notes.includes(x)),conflicts=avoided.filter(x=>notes.includes(x));
 const unknowns=[],observations=[];
 [['Arabica-/Robusta-Anteil',coffee.ara===''&&coffee.rob===''],['Herkunft',!coffee.country],['Anbauhöhe',!coffee.altitude],['Varietät',!coffee.variety],['Aufbereitung',!coffee.processing],['Röstgrad',!coffee.roast],['Geschmacksbeschreibung',!coffee.notes],['Röstdatum',!coffee.roastDate]].forEach(([label,missing])=>{if(missing)unknowns.push(label)});
 let summary='Die Angaben reichen für eine erste Orientierung. Eine sichere Vorhersage des späteren Geschmacks ist nicht möglich.';
 if(mustUnconfirmed.length)summary='Mindestens ein Muss-Kriterium wird in der Produktbeschreibung nicht bestätigt. Das bedeutet nicht automatisch, dass der Kaffee ungeeignet ist – die Information fehlt lediglich.';
 else if(matches.length&&!conflicts.length)summary='Die Produktbeschreibung enthält mehrere deiner gewünschten Aromahinweise. Das ist eine positive Übereinstimmung, aber noch keine Garantie für das Geschmacksergebnis.';
 else if(conflicts.length&&!matches.length)summary='Die Beschreibung enthält Aromen, die du vermeiden möchtest. Prüfe, ob diese Hinweise für dich ein Ausschlusskriterium sind.';
 else if(matches.length&&conflicts.length)summary='Die Beschreibung enthält sowohl gewünschte als auch unerwünschte Aromen. Entscheidend ist, welche davon für dich stärker gewichtet werden.';
 else if(!mustHave.length&&!wanted.length&&!avoided.length)summary='Du hast noch keine konkreten Aromawünsche hinterlegt. Ergänze dein Geschmacksprofil für eine persönliche Einschätzung.';
 if(/dunkel/i.test(coffee.roast||''))observations.push('Dunkle Röstung verstärkt häufig Röstaromen; sie beweist aber weder geringe Säure noch einen kräftigen Körper.');
 if(coffee.ara!==''&&coffee.rob!==''){
  const a=Number(coffee.ara),r=Number(coffee.rob),sum=a+r;
  if(Number.isFinite(a)&&Number.isFinite(r)&&Math.abs(sum-100)>2)observations.push('Arabica und Robusta ergeben zusammen '+sum+' %. Prüfe die Prozentangaben.');
  if(Number.isFinite(r)&&r>0)observations.push('Robusta kann Körper, Crema und Koffeingehalt erhöhen und kräftigere Bitterkeit beitragen; das Ergebnis hängt von Bohne und Röstung ab.');
  if(Number.isFinite(a)&&a>0)observations.push('Arabica-Anteil ist kein automatisches Qualitätsurteil; Sorte, Anbau, Verarbeitung und Röstung bleiben entscheidend.');
 }
 if(/natural|dry|honey|anaerob/i.test(coffee.processing||''))observations.push('Natural-, Honey- oder Fermentationsverfahren können fruchtige und süße Eindrücke fördern, garantieren sie aber nicht.');
 if(/washed|gewaschen/i.test(coffee.processing||''))observations.push('Gewaschene Aufbereitung wird häufig mit klareren, transparenteren Aromen verbunden; sie garantiert keinen bestimmten Säureeindruck.');
 if(coffee.country)observations.push('Herkunft '+coffee.country+(coffee.region?' / '+coffee.region:'')+' ist ein Orientierungshinweis, keine sichere Geschmacksprognose.');
 ['acidity','body','sweetness','bitterness'].forEach(key=>{if(profile[key])observations.push('Dein Wunsch zu '+({acidity:'Säure',body:'Körper',sweetness:'Süße',bitterness:'Bitterkeit'}[key])+' („'+profile[key]+'“) lässt sich aus einer Packungsbeschreibung allein nicht zuverlässig messen.')});
 if(coffee.processing)unknowns.push('Aufbereitung ist nur ein Tendenzhinweis, keine Geschmackszusage');
 return {mustMatches,mustUnconfirmed,matches,conflicts,unknowns,observations,summary};
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-a^="ba-"]');if(!b)return;
 const action=b.dataset.a,id=b.dataset.id,data=ensureBeanAdviserData();
 if(action==='ba-remove-criterion'){
  const field=String(b.dataset.field||''),index=Number(b.dataset.index);
  if(!['mustHave','wanted'].includes(field)||!Number.isInteger(index))return;
  const items=baCriterionTokens(data.profile[field]||''),target=items[index];if(target===undefined)return;
  showDeleteDialog('Kriterium entfernen','Möchtest du das einzelne Kriterium „'+target+'“ wirklich aus deinem Geschmacksprofil entfernen?',[],()=>{
   const current=baCriterionTokens(data.profile[field]||'');if(current[index]!==target)return;
   current.splice(index,1);data.profile[field]=current.join(', ');save();render();
  });
  return;
 }
 if(action==='ba-save-profile'){
  const form=document.getElementById('ba-profile');if(!form)return;
  data.profile=baReadForm(form);save();render();return;
 }
 if(action==='ba-assess'){
  const form=document.getElementById('ba-coffee');if(!form)return;
  const dateField=form.elements.roastDate;if(dateField?.value.trim()&&!baDateToISO(dateField.value)){dateField.setAttribute('aria-invalid','true');dateField.focus();return;}const coffee=baReadForm(form);if(!coffee.name){form.elements.name.focus();return;}
  coffee.id=uid();coffee.createdAt=new Date().toISOString();coffee.assessment=baAssess(coffee,data.profile);data.coffees.push(coffee);save();render();return;
 }
 if(action==='ba-transfer'){
  const coffee=data.coffees.find(x=>String(x.id)===String(id));if(!coffee||coffee.beanId)return;
  const bean={id:uid(),name:coffee.name,ara:coffee.ara,rob:coffee.rob,roast:coffee.roast,country:coffee.country,region:coffee.region,variety:coffee.variety,processing:coffee.processing,roastDate:coffee.roastDate,note:[coffee.altitude?'Anbauhöhe: '+coffee.altitude:'',coffee.notes||''].filter(Boolean).join(' · '),createdAt:new Date().toISOString()};
  db.beans.push(bean);coffee.beanId=bean.id;save();render();return;
 }
 if(action==='ba-delete'){
  data.coffees=data.coffees.filter(x=>String(x.id)!==String(id));save();render();return;
 }
});
