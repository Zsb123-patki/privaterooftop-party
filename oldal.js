// Visszaszámlálás a kezdésig (budapesti idő)
const kezd=Date.parse('2026-12-31T20:00:00+01:00'),vege=Date.parse('2027-01-01T03:00:00+01:00'),ora=document.getElementById('ora');
function frissit(){
  const d=kezd-Date.now();
  if(d>0){const p=Math.ceil(d/6e4),n=Math.floor(p/1440),o=Math.floor(p%1440/60);
    ora.textContent=n?`Még ${n} nap ${o} óra`:o?`Még ${o} óra ${p%60} perc`:`Még ${p} perc`}
  else ora.textContent=Date.now()<vege?'Most megy':'Köszi, hogy itt voltál';
}
frissit();setInterval(frissit,3e4);

const toast=document.querySelector('.toast');let t;
function uzen(s){toast.textContent=s;toast.classList.add('be');clearTimeout(t);t=setTimeout(()=>toast.classList.remove('be'),2200);navigator.vibrate?.(8)}

// Revolut: ha van megadva Revtag, megjelenik a név, a fizetős link és a másolás
const rev=document.getElementById('revolut'),tag=rev.dataset.revtag.trim().replace(/^@/,'');
if(tag){
  rev.innerHTML='<p class="revtag"><b></b></p><a class="gomb" target="_blank" rel="noopener">Utalás Revoluton</a> <button class="link" type="button">Revtag másolása</button>';
  rev.querySelector('b').textContent='@'+tag;
  rev.querySelector('a').href='https://revolut.me/'+encodeURIComponent(tag);
  rev.querySelector('button').onclick=()=>navigator.clipboard.writeText('@'+tag).then(()=>uzen('Kimásolva'),()=>uzen('@'+tag));
}

document.getElementById('szamla').onclick=()=>navigator.clipboard.writeText('11773425-05876811').then(()=>uzen('Kimásolva'),()=>uzen('11773425-05876811'));

document.getElementById('naptar').onclick=()=>{
  const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Private Rooftop Party//HU','BEGIN:VEVENT','UID:private-rooftop-party-2026','DTSTAMP:20261228T200000Z','DTSTART:20261231T190000Z','DTEND:20270101T020000Z','SUMMARY:Private Rooftop Party','LOCATION:Guru Sky\\, Budapest\\, Lövőház utca 1-5. (Mammut)','END:VEVENT','END:VCALENDAR'].join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));a.download='private-rooftop-party.ics';a.click();
};

// A „ma” csak a határidő napján látszik (budapesti idő szerint dec. 29.)
if(Date.now()>=Date.parse('2026-12-30T00:00:00+01:00'))document.querySelectorAll('.ma').forEach(e=>e.remove());
