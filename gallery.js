/* Public API: read-only JSONP (api=gallery). Foto yang tampil hanya yang
   sudah lolos filter publikasi di sisi Apps Script:
   permission_status=Granted, status=Approved, processing_status=COPIED,
   archive_file_id terisi, publish_status=Published.
   Gallery upgrade: grid 4/3/2 kolom, filter komunitas + caption + fotografer,
   pagination 12/24, download foto arsip, lightbox caption + download. */
const GALLERY_API='https://script.google.com/macros/s/AKfycbxgx0kHXRa7uR3PuADKiEgvs_sLHp0U9UbxHsxkPwWl9kjlCZnQWa6iZBa1NW9tjrcLvg/exec';
let galleryPhotos=[],galleryState='loading',lightboxIndex=-1;
let jsonpRequest=null;
let jsonpToken=0;                       /* anti stale-response: token tiap request */
/* filter & pagination state */
let galleryCommunityFilter='All';
let gallerySearch='',gallerySearchRaw='';
let galleryPhotographer='';           /* '' = Semua Fotografer */
let galleryEventFilter='';            /* '' = Semua Kegiatan (event filter) */
let galleryPage=1,galleryPerPage=100; /* default 100 foto/hal */
let galleryFiltered=[];               /* hasil filter aktif (tanpa pagination) */

function tobaGalleryCallback(res){
  if(jsonpRequest){clearTimeout(jsonpRequest.timeout);jsonpRequest.script.remove();jsonpRequest=null;}
  try{
    if(!res||res.success===false||!Array.isArray(res.photos))throw new Error('Respons API Gallery tidak valid');
    const mapped=res.photos
      .map(p=>({
        id:String(p.photoId||p.photo_id||p.id||Math.random().toString(36).slice(2)),
        community:p.community||'',
        title:p.title||'',
        caption:p.caption||'',
        photographer:p.photographer||p.photographerName||'',
        photographerId:p.photographerId||p.photographer_id||'',
        order:Number(p.displayOrder||p.display_order||0),

        /* arsip = kualitas terbaik (COPIED), bukan source */
        archiveId:p.archiveFileId||p.archive_file_id||'',

        /* Ambil URL dari Apps Script, dengan fallback ke arsip */
        url:(
          p.imageUrl ||
          p.url ||
          (
            (p.archiveFileId||p.archive_file_id)
              ? 'https://drive.google.com/thumbnail?id='+
                encodeURIComponent(p.archiveFileId||p.archive_file_id)+
                '&sz=w800'
              : ''
          )
        ).replace(/=w\d+/i, '=w800')

      }))
      .filter(p=>p.url)
      .sort((a,b)=>a.order-b.order);
    /* MASTER COLLECTION disimpan penuh — filter komunitas adalah view di
       atasnya, sehingga tab Semua tidak pernah kehilangan foto. */
    console.log('TOBA GALLERY CB', mapped.length, res.photos.length);
    galleryPhotos=mapped;
    galleryState='ok';
  }catch(error){
    console.error('TOBA Gallery API error:',error);
    galleryState='error';
  }
  if(document.body.dataset.page==='gallery'){
    /* guard re-render (Prompt 7): JSONP ganda/duplikat jangan merender ulang
       hero saat aliran sedang aktif ? render ulang menghancurkan panel hover
       dan layer flow ikut hilang/ter-reset di tengah interaksi */
    const sig=(Array.isArray(res.photos)?res.photos:[]).map(p=>String(p.photoId||p.photo_id||p.id||'')+':'+String(p.displayOrder||p.display_order||0)).join('|');
    if(window.__gallerySig!==sig){
      window.__gallerySig=sig;
      renderGalleryUI();renderGalleryHero();
    }
  }
}
window.tobaGalleryCallback=tobaGalleryCallback;window.galleryFetchFail=galleryFetchFail;window.loadGallery=loadGallery;
let tokenPending=0;
function galleryFetchFail(){
  if(jsonpRequest){clearTimeout(jsonpRequest.timeout);jsonpRequest.script.remove();jsonpRequest=null;}
  galleryState='error';
  if(document.body.dataset.page==='gallery')renderGalleryUI();
}
function loadGallery(){
  galleryState='loading';renderGalleryUI();
  const old=document.getElementById('tobaGalleryJsonp');if(old)old.remove();
  const script=document.createElement('script');script.id='tobaGalleryJsonp';
  /* SELALU ambil SEMUA komunitas: master collection lengkap; filter komunitas
     dilakukan lokal supaya tab Semua tidak pernah kehilangan foto. */
  const url=GALLERY_API+'?api=gallery&community=&callback=tobaGalleryCallback';
  script.src=url;script.onerror=galleryFetchFail;
  jsonpRequest={script,timeout:setTimeout(galleryFetchFail,15000)};
  document.body.appendChild(script);
}

/* ---------- filter pipeline ---------- */
function filteredPhotos(){
  const q=gallerySearch.trim().toLowerCase();
  const out=galleryPhotos.filter(p=>{           /* SELALU dari master collection */
    if(galleryCommunityFilter!=='All'&&String(p.community||'').toLowerCase()!==galleryCommunityFilter.toLowerCase())return false;
    if(galleryPhotographer&&(p.photographer||'')!==galleryPhotographer)return false;
    if(galleryEventFilter&&!photoMatchesEvent(p,galleryEventFilter))return false;
    if(q){
      const cap=(p.caption||'').toLowerCase();
      const tit=(p.title||'').toLowerCase();
      if(!cap.includes(q)&&!tit.includes(q))return false;
    }
    return true;
  });
  return out;
}
/* ---------- EVENT / KEGIATAN OPTIONS (gallery event filter) ----------
   DINAMIS dari Google Sheets: nama kegiatan diambil dari deployment Apps
   Script yang SAMA (api=events — database Sheets yang sudah ada, tanpa
   endpoint/proyek baru). Nama yang tampil = nama asli terdaftar di Sheets.
   FOTO tidak punya field event/kegiatan di API galeri (hanya community/
   title/caption/photographer) — keterbatasan data: foto dicocokkan ke nama
   kegiatan terdaftar via keyword caption/title (photoMatchesEvent), bukan
   teks mirip sembarangan. GALLERY_EVENTS hanya fallback jika request
   Sheets gagal — bukan pengganti data dinamis. */
const GALLERY_EVENTS=['Fun Game Tobadeli','Fun Game Tobaladies','PIVOT','Workshop','3x3 August Rush'];
/* Nama kegiatan LIVE dari Google Sheets (api=events, deployment sama). */
let gallerySheetEvents=null,gallerySheetEventsState='loading';
window.tobaGalleryEventsCallback=function(res){
  if(res&&res.success&&Array.isArray(res.events)){
    gallerySheetEvents=res.events
      .map(e=>String((e&&(e.title||e.eventTitle||e.name))||'').trim())
      .filter(Boolean);
    gallerySheetEventsState='ok';
  }else{
    gallerySheetEventsState='error';
  }
  if(document.body.dataset.page==='gallery')syncEventDropdown();
};
window.tobaGalleryEventsCallbackFail=function(){
  gallerySheetEventsState='error';
  if(document.body.dataset.page==='gallery')syncEventDropdown();
};
(function loadGallerySheetEvents(){
  if(document.body.dataset.page!=='gallery')return;
  const s=document.createElement('script');
  s.id='tobaGalleryEventsJsonp';
  s.src=GALLERY_API+'?api=events&callback=tobaGalleryEventsCallback&onerrorCB=tobaGalleryEventsCallbackFail&_='+Date.now();
  s.onerror=()=>{tobaGalleryEventsCallbackFail();s.remove();};
  document.body.appendChild(s);
})();
function collectGalleryEvents(){
  const out=[];
  /* 1) kegiatan LIVE dari Google Sheets (nama asli terdaftar) */
  if(Array.isArray(gallerySheetEvents))gallerySheetEvents.forEach(n=>{if(n&&!out.includes(n))out.push(n);});
  /* 2) event terpublikasi lain yang sudah dimuat (jangan dikarang) */
  try{
    (typeof events!=='undefined'?events:[]).forEach(e=>{ if(e&&!e.comingSoon&&e.title&&!out.includes(e.title))out.push(e.title); });
  }catch(_){}
  /* fallback HANYA jika Sheets belum/belum berhasil merespons */
  if(gallerySheetEventsState!=='ok')GALLERY_EVENTS.forEach(ev=>{ if(!out.includes(ev))out.push(ev); });
  return out;
}
function photoMatchesEvent(p,ev){
  const hay=((p.caption||'')+' '+(p.title||'')+' '+(p.community||'')).toLowerCase();
  const kw=(ev==='Fun Game Tobadeli')?'fun game tobadeli':
           (ev==='Fun Game Tobaladies')?'fun game tobaladies':
           (ev==='PIVOT')?'pivot':
           (ev==='Workshop')?'workshop':
           (ev==='3x3 August Rush')?'august rush':ev.toLowerCase();
  return hay.includes(kw);
}
function eventOptions(){ return collectGalleryEvents().filter(ev=>galleryPhotos.some(p=>photoMatchesEvent(p,ev))); }
function syncEventDropdown(){
  const sel=document.getElementById('galleryEvent');
  if(!sel)return;
  if(gallerySheetEventsState==='loading'){
    /* loading state: dropdown tetap ada & bisa dipakai, hanya opsi dimuat */
    sel.innerHTML='<option value="">'+t('gallery.ev.all')+'</option>'
      +'<option value="" disabled>…</option>';
    sel.value='';
    /* saat Sheets merespons, syncEventDropdown dipanggil ulang otomatis */
    return;
  }
  const opts=eventOptions();
  const cur=galleryEventFilter;
  sel.innerHTML='<option value="">'+t('gallery.ev.all')+'</option>'+opts.map(n=>`<option value="${escAttr(n)}">${escText(n)}</option>`).join('');
  if(cur&&!opts.includes(cur)){galleryEventFilter='';}
  sel.value=galleryEventFilter;
}
function photographerOptions(){
  const seen=new Set();
  galleryPhotos.forEach(p=>{if(p.photographer)seen.add(p.photographer);});
  return [...seen].sort((a,b)=>a.localeCompare(b));
}
function syncPhotographerDropdown(){
  const sel=document.getElementById('galleryPhotographer');
  if(!sel)return;
  const opts=photographerOptions();
  sel.innerHTML=`<option value="">${t('gallery.ph.all')}</option>`+
    opts.map(n=>`<option value="${n.replace(/"/g,'&quot;')}">${n}</option>`).join('');
  if(galleryPhotographer&&!opts.includes(galleryPhotographer)){galleryPhotographer='';}
  sel.value=galleryPhotographer;
}

/* ---------- card ---------- */
/* Prompt 6: caption/alt harus di-escape sebelum masuk atribut HTML —
   karakter <, >, " dari Sheets jangan merusak markup (encoding aman UTF-8). */
function escAttr(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function escText(s){return String(s||'').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function galleryAlt(p){return escAttr((p.caption||p.title)+' — '+(p.photographer?('by '+p.photographer+', '):'')+t('gallery.alt'));}
function downloadName(p){
  const comm=(p.community||'TOBA').replace(/[^A-Za-z]+/g,'');
  const n=String(p.order||0).padStart(3,'0');
  return `TOBA-${comm||'Community'}-${n}.jpg`;
}
function galleryCard(p,i){
  /* Prompt 5: kategori (data tetap ada di atribut) tidak lagi ditulis sebagai
     label di bawah foto. Prompt 6: caption di-escape — hanya caption valid
     yang tampil, tanpa teks fallback palsu. */
  const cap=(p.caption||p.title||'').trim();
  return `<article class="gallery-item api-photo img-reveal" data-category="${escAttr(p.community)}" data-index="${i}" tabindex="0" role="button" aria-label="${galleryAlt(p)}">
    <img src="${p.url}" alt="${galleryAlt(p)}" loading="lazy" data-api-photo>
    ${cap?`<div class="pad">${escText(cap)}</div>`:''}
  </article>`;
}
/* ---------- card & grid binding ---------- */
const DL_ICON='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 21h16"/></svg>';

/* reveal-on-scroll + tilt + lightbox + download — sekali bind per render */
let galleryRevealIO=null;
function bindGalleryGrid(grid){
  grid.querySelectorAll('img[data-api-photo]').forEach(img=>{
    /* decoding async + partial loading: foto yang gagal → fallback per item,
       foto lain tetap tampil (jangan kosongkan grid) */
    img.decoding='async';
    img.addEventListener('error',()=>{img.closest('.gallery-item').classList.add('img-failed');img.replaceWith(Object.assign(document.createElement('div'),{className:'gallery-fallback',textContent:'✳'}))});
    /* FIX loading bug: pastikan reveal clip-path terbuka saat foto selesai dimuat —
       mengatasi race IO threshold vs layout (foto "hilang" sampai refresh) */
    if(img.complete&&img.naturalWidth>0)img.closest('.gallery-item').classList.add('in');
    else img.addEventListener('load',()=>{img.closest('.gallery-item')?.classList.add('in');},{once:true});
  });
  /* image reveal on scroll */
  if(!galleryRevealIO){
    galleryRevealIO=('IntersectionObserver' in window)?new IntersectionObserver(es=>{es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');galleryRevealIO.unobserve(en.target)}})},{threshold:.01,rootMargin:'120px 0px'}):null;
  }
  grid.querySelectorAll('.gallery-item').forEach(el=>{
    if(!galleryRevealIO)el.classList.add('in');
    else if(el.getBoundingClientRect().top<window.innerHeight)el.classList.add('in');
    else galleryRevealIO.observe(el);
  });
  /* subtle 3D tilt (pointer-fine, motion-safe) */
  const REDUCE=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE=window.matchMedia('(pointer: fine)').matches;
  grid.querySelectorAll('.gallery-item').forEach(card=>{
    card.addEventListener('click',e=>{openLightbox(Number(card.dataset.index),galleryFiltered);});
    card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openLightbox(Number(card.dataset.index),galleryFiltered)}});
    if(FINE&&!REDUCE){
      card.addEventListener('pointermove',e=>{
        const r=card.getBoundingClientRect();
        const x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
        card.style.setProperty('--gx',(x*100)+'%');
        card.style.setProperty('--gy',(y*100)+'%');
        card.style.transform=`perspective(700px) rotateY(${x*4}deg) rotateX(${-y*4}deg)`;
      });
      card.addEventListener('pointerleave',()=>{card.style.transform='';});
    }
  });
  /* download hanya via lightbox (#lbDownload) */
}

/* ---------- hero featured photos + featured editorial section ---------- */
let heroPhotosBound=false;
/* Five Interactive Glass Highlight Panels — kategori: nama saja, tanpa nomor.
 Foto dari kategori terkait di master collection (API asli); kategori tanpa
 foto memakai fallback foto lokal TOBA yang relevan — tidak ada metadata palsu. */
const HL_CATS=[
 {key:'fun', label:['Weekly Fun Game'], comms:['all'], fallback:'assets/img/web/toba-015.jpg'},
 {key:'deli', label:['Tobadeli'], comms:['tobadeli'], fallback:'assets/img/web/toba-060.jpg'},
 {key:'ladies',label:['Tobaladies'], comms:['tobaladies'], fallback:'assets/img/web/toba-052.jpg'},
 {key:'events',label:['Events'], comms:['all'], fallback:'assets/img/web/toba-026.jpg'},
 {key:'community',label:['Community'], comms:['all'], fallback:'assets/img/web/toba-047.jpg'} /* toba-045 diganti: terrotasi 90? (Prompt 19) */
];
let hlActive=-1; /* default: belum ada foto aktif — semua grayscale */
let hlBound=false;
let hlInteracted=false; /* Prompt 16: sinkronisasi snap hanya setelah interaksi nyata */
function hlPickPhoto(cat,used){
  /* 1) foto asli dari kategori terkait (urutan arsip), 2) foto lain yang belum terpakai,
     3) fallback lokal yang valid — dipilih sekali, tidak diacak tiap render. */
  const cands=cat.comms.map(c=>c==='all'?galleryPhotos:galleryPhotos.filter(p=>String(p.community||'').toLowerCase()===c)).flat();
  /* foto utama kategori = yang belum terpakai; jika habis, ambil foto unik lain
  dari master collection (anti duplikat), baru fallback lokal. */
  let pick=cands.find(p=>!used.has(p.id)) || galleryPhotos.find(p=>!used.has(p.id));
  const url=pick?pick.url:cat.fallback;
  if(pick)used.add(pick.id);
  return {url,isApi:!!pick,alt:pick?galleryAlt(pick):('TOBA '+cat.label[0])};
}
/* ---------- MOMEN SERU Highlight: satu foto dinamis ----------
   Foto terbaru dari API (urutan arsip sudah by displayOrder asc — terakhir
   = terbaru), dipilih ACAK tiap load, fallback ke kandidat berikutnya jika
   gagal dimuat, dan fallback lokal bila API gagal. Foto samping hero lama
   tidak dirender lagi. */
function renderHeroHighlight(){
  const box=document.getElementById('ghHighlight');
  if(!box)return;
  /* PHOTO COLLAGE: 1 foto utama + 4 pendukung (2x2) dalam SATU frame.
     Sumber: foto terbaru dari API (urutan arsip = displayOrder asc). */
  const pool=galleryState==='ok'&&galleryPhotos.length
    ?galleryPhotos.slice(-16).reverse()   /* 16 foto terbaru (recent-biased pool) */
    :[{url:photos_galleryFallback(),alt:'TOBA Community',title:'',caption:'',photographer:''}];
  /* shuffle agar komposisi bervariasi tiap load, tetap dari kumpulan terbaru */
  const shuffled=pool.slice();
  for(let i=shuffled.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]];}
  /* anti-duplikat dalam satu collage: dedupe by url + id sebelum dipotong */
  const seen=new Set();
  const uniq=shuffled.filter(p=>{const k=String(p.id||p.url||'');if(seen.has(k))return false;seen.add(k);return true;});
  const picks=uniq.slice(0,Math.min(6,uniq.length));
  const figure=(p,cls)=>{
    const capRaw=String(p.title||p.caption||'').trim();
    const capOk=capRaw&&!/\.(jpe?g|png|webp)$/i.test(capRaw);
    const gi=galleryPhotos.indexOf(p);           /* index global utk lightbox */
    const idx=gi>=0?gi:0;
    const alt=escAttr(p.alt||capRaw||'TOBA Community');
    return `<figure class="gh-cl ${cls}" data-idx="${idx}" tabindex="0" role="button" aria-label="${alt}">`
      +`<img src="${p.url}" alt="${alt}" loading="lazy" decoding="async">`
      +(capOk?`<figcaption>${escText(capRaw)}${p.photographer?`<span class="gh-cl-ph">© ${escText(p.photographer)}</span>`:''}</figcaption>`:'')
      +`</figure>`;
  };
  const CLS=['gh-a','gh-b','gh-c','gh-d','gh-e','gh-f'];
  box.innerHTML=`<div class="gh-collage" data-count="${picks.length}">${picks.map((p,i)=>figure(p,CLS[i]||'gh-f')).join('')}</div>`;
  /* klik foto ? lightbox (mekanisme yang sama dengan grid galeri) */
  box.querySelectorAll('.gh-cl').forEach(el=>{
    const idx=Number(el.dataset.idx)||0;
    el.addEventListener('click',()=>openLightbox(idx,galleryPhotos));
    el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openLightbox(idx,galleryPhotos);}});
    const img=el.querySelector('img');
    img.addEventListener('error',()=>{if(!img.dataset.fbdone){img.dataset.fbdone='1';img.src=photos_galleryFallback();}},{once:true});
  });
}
function photos_galleryFallback(){return 'assets/img/web/toba-015.jpg';}
/* Highlight harus tampil SEGERA dengan fallback lokal — tidak menunggu API.
   Saat API sukses, foto diganti kandidat acak terbaru (renderGalleryHero). */
if(document.body.dataset.page==='gallery'&&document.getElementById('ghHighlight'))renderHeroHighlight();
function renderGalleryHero(){
  renderHeroHighlight(); /* MOMEN SERU: satu foto di bawah teks */
  const carousel=document.getElementById('hlCarousel');
  const box=document.getElementById('galleryHeroPhotos');
  if(box&&!box.dataset.dead){box.dataset.dead='1';box.remove();} /* strip lama (legacy) tidak dipakai lagi */
  if(!carousel||hlBound){return;}
  if(galleryState!=='ok'||!galleryPhotos.length)return; /* tunggu data */
  const used=new Set();
  const panels=HL_CATS.map((cat,i)=>{
    const ph=hlPickPhoto(cat,used);
    return `<figure class="hl-card" data-cat="${cat.key}" data-idx="${i}" role="option" tabindex="0" aria-selected="false" aria-label="${cat.label[0]}">
      <span class="hl-card-frame"><img src="${ph.url}" alt="${ph.alt}" loading="lazy" ${ph.isApi?'data-api-photo':''}>
      <figcaption class="hl-label"><span>${cat.label[0]}</span></figcaption></span>
    </figure>`;
  }).join('');
  carousel.innerHTML=`<div class="hl-stack">${panels}</div>`
    +`<button class="hl-arrow hl-prev" id="hlPrev" type="button" aria-label="Previous photo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg></button>`
    +`<button class="hl-arrow hl-next" id="hlNext" type="button" aria-label="Next photo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 5.5 16 12l-6.5 6.5"/></svg></button>`;
  /* fallback tampil jika foto gagal dimuat */
  carousel.querySelectorAll('.hl-panel img').forEach(img=>{
    img.addEventListener('error',()=>{const p=img.closest('.hl-panel');const cat=HL_CATS[Number(p.dataset.idx)];if(cat&&!img.dataset.fbdone){img.dataset.fbdone='1';img.src=cat.fallback;}});
  });
  bindHlPanels();
  initHlMobile();
  carousel.classList.add('ready');
  hlBound=true;
  renderGalleryFeatured();
}
/* ---------- INTERACTIVE PHOTO STACK ----------
   Lima foto bertumpuk seperti foto cetak editorial. Kartu terpilih naik
   ke posisi paling depan dan membesar halus; kartu lain tetap terlihat
   sebagian di belakang. Setiap kedalaman punya rotasi/offset/skala
   berbeda agar tumpukan terlihat natural, bukan deretan kartu kaku. */
let hlOrder=[0,1,2,3,4];              /* urutan kedalaman: index 0 = paling depan */
const HL_SLOTS=[
  {x:0,  y:0,  r:0,    s:1,   z:30},  /* depan: foto terpilih (paling besar) */
  {x:-13,y:5,  r:-3,   s:.94, z:20},
  {x:12, y:8,  r:2.4,  s:.88, z:19},
  {x:-21,y:15, r:-4.5, s:.83, z:18},
  {x:20, y:20, r:3.8,  s:.78, z:17}
];
function hlSetActive(i){
  const carousel=document.getElementById('hlCarousel');
  if(!carousel)return;
  i=((i % HL_CATS.length)+HL_CATS.length)%HL_CATS.length;
  hlActive=i;
  hlOrder=[i,...hlOrder.filter(x=>x!==i)];
  hlApplyStack(carousel);
}
function hlApplyStack(carousel){
  (carousel||document.getElementById('hlCarousel')).querySelectorAll('.hl-card').forEach(el=>{
    const k=hlOrder.indexOf(Number(el.dataset.idx));
    const sl=HL_SLOTS[Math.max(0,k)]||HL_SLOTS[0];
    el.style.setProperty('--x',sl.x);
    el.style.setProperty('--y',sl.y);
    el.style.setProperty('--r',sl.r+'deg');
    el.style.setProperty('--s',sl.s);
    el.style.zIndex=sl.z;
    const on=k===0;
    el.classList.toggle('active',on);
    el.setAttribute('aria-selected',String(on));
  });
}
function bindHlPanels(){
  const carousel=document.getElementById('hlCarousel');
  if(!carousel)return;
  carousel.querySelectorAll('.hl-card').forEach(el=>{
    el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();hlSetActive(Number(el.dataset.idx));}});
  });
}
function hlStep(dir){
  /* dir 1 = foto berikutnya naik ke depan; -1 = foto sebelumnya */
  const n=HL_CATS.length;
  hlSetActive(hlOrder[dir>0?1:n-1]);
}
/* ---------- interaksi warna headline hero gallery ----------
  Prompt 12-18 (diperluas Prompt 4): mapping warna pemicu liquid per panel —
  lima warna TOBA liquid palette:
  1. Weekly Fun Game → TOBA Orange
  2. Tobadeli        → TOBA Dark Green
  3. Tobaladies      → TOBA Pink
  4. Events          → Soft Purple
  5. Community       → Soft Blue *



/* openHlCollection dihapus (Prompt 25): klik panel tidak lagi navigasi
   atau mengubah state - panel murni visual + pemicu hover. */
function openHlCollection_unused(i){
  const FINE=window.matchMedia('(pointer: fine)').matches;
  if(!FINE)return;
  const cat=HL_CATS[i];if(!cat)return;
  const target=document.getElementById('galleryFilters');
  if(!target){return;}
  /* label filter: Semua/All untuk fun/events/community; Tobaladies/Tobadeli untuk kategorinya.
     Panel yang berkategori 'all' memfilter ke tab Semua (koleksi master lengkap). */
  const want=cat.key==='deli'?'Tobadeli':(cat.key==='ladies'?'Tobaladies':'All');
  let btn=null;
  document.querySelectorAll('#galleryFilters [data-filter]').forEach(b=>{
    const k=(b.dataset.filter||'').toLowerCase();
    if((want==='All'&&(k==='all'||k==='semua'))||want.toLowerCase()===k)btn=b;
  });
  if(btn){btn.click();}
  /* scroll halus ke koleksi foto */
  const grid=document.getElementById('galleryGrid')||target;
  if(grid)grid.scrollIntoView({behavior:REDUCE_MQ.matches?'auto':'smooth',block:'start'});
}
/* featured section: komposisi asimetris dari foto asli terpilih */
let featuredBound=false;
function renderGalleryFeatured(){
  /* Bagian Momen Pilihan dihapus — no-op agar tidak menampilkan 5 foto
    kanan; foto tetap utuh di master collection (API tetap dipakai). */
  const sec=document.getElementById('galleryFeatured');
  if(sec)sec.hidden=true;
  return;
  const sec2=document.getElementById('gfGrid');
  const grid=sec2;
  if(!grid||featuredBound)return;
  if(galleryState!=='ok'||galleryPhotos.length<4)return;
  const REDUCE=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE=window.matchMedia('(pointer: fine)').matches;
  /* Prompt 4: MOMEN PILIHAN ACAK BULANAN — rotasi deterministik per bulan.
     Seed = YYYY-MM: hasil shuffle konsisten selama bulan berjalan (tidak
     berubah tiap refresh), berganti otomatis tiap awal bulan. Anti duplikat:
     seluruh kumpulan di-shuffle lalu diambil 5 foto unik. Jika foto < 5,
     yang tersedia saja (tanpa error). */
  const now=new Date();
  const seedStr=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0');
  let seed=0;for(let i=0;i<seedStr.length;i++)seed=(seed*31+seedStr.charCodeAt(i))>>>0;
  const picks=galleryPhotos.slice();
  for(let i=picks.length-1;i>0;i--){seed=(seed*1664525+1013904223)>>>0;const j=seed%(i+1);[picks[i],picks[j]]=[picks[j],picks[i]];}
  picks.length=Math.min(5,picks.length);
  grid.innerHTML=picks.map((p,i)=>`
    <figure class="gf-shot gf-${i+1}${i===0?' gf-lead':''}" data-idx="${galleryPhotos.indexOf(p)}" tabindex="0" role="button" aria-label="${galleryAlt(p)}">
      <img src="${p.url}" alt="${galleryAlt(p)}" loading="lazy">
      <figcaption><span class="gf-cap">${escText(p.caption||p.title||'')}</span>${p.photographer?`<span class="gf-ph">© ${escText(p.photographer)}</span>`:''}</figcaption>
    </figure>`).join('');
  sec.hidden=false;
  requestAnimationFrame(()=>sec.classList.add('in'));
  grid.querySelectorAll('.gf-shot').forEach(el=>{
    const idx=Number(el.dataset.idx);
    el.addEventListener('click',()=>openLightbox(idx,galleryPhotos));
    el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openLightbox(idx,galleryPhotos)}});
    if(FINE&&!REDUCE){
      el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(900px) rotateY(${x*3}deg) rotateX(${-y*3}deg)`;});
      el.addEventListener('pointerleave',()=>{el.style.transform='';});
    }
  });
  featuredBound=true;
}

/* download via fetch blob — nama file rapi, kualitas arsip terbaik */


function downloadPhoto(idx){
  const p=(lightboxList&&lightboxIndex>=0?lightboxList:galleryFiltered)[idx];
  if(!p)return;

  const imageUrl=String(p.url||'');
  const match=imageUrl.match(/[?&]id=([^&]+)/);
  const fileId=p.archiveId||(match?match[1]:'');

  if(!fileId){
    console.error('Data foto:',p);
    if(typeof toast==='function')toast('File arsip foto tidak ditemukan.');else alert('File arsip foto tidak ditemukan.');
    return;
  }
  /* Preferensi: unduh asli arsip; kalau diblokir browser, tab fallback
     tetap membuka foto arsip kualitas penuh (bukan thumbnail). */
  const directUrl='https://drive.google.com/uc?export=download&id='+encodeURIComponent(fileId);
  const fallbackUrl='https://drive.google.com/file/d/'+encodeURIComponent(fileId)+'/view';
  let opened=false;
  try{
    const w=window.open(directUrl,'_blank','noopener');
    opened=!!w;
  }catch(err){opened=false;}
  if(!opened){
    /* fallback jujur: buka halaman foto arsip, bukan klaim "sudah terunduh" */
    window.open(fallbackUrl,'_blank','noopener');
  }
}



/* ---------- render ---------- */
/* closeLightbox global (dipakai tombol X, klik backdrop, Escape) */
function closeLightbox(){
  document.getElementById('tobaLightbox')?.classList.remove('open');
  document.documentElement.style.overflow='';
  lightboxIndex=-1;
}
function pageSlice(){
  const start=(galleryPage-1)*galleryPerPage;
  return galleryFiltered.slice(start,start+galleryPerPage);
}
function renderGalleryUI(){
  const grid=document.getElementById('galleryGrid');if(!grid)return;
  const statusBox=document.getElementById('galleryStatus');
  const countBox=document.getElementById('galleryCount');
  const pager=document.getElementById('galleryPager');
  const pagerInfo=document.getElementById('galleryPageInfo');
  const prevBtn=document.getElementById('galleryPrev');
  const nextBtn=document.getElementById('galleryNext');
  const jump=document.getElementById('galleryJump');
  const searching=gallerySearch.trim().length>0;

  if(galleryState==='loading'){
    if(statusBox)statusBox.innerHTML=`<div class="gallery-state"><span class="gallery-spinner" aria-hidden="true"></span><p>${t('gallery.loading')}</p></div>`;
    grid.innerHTML='';
    if(pager)pager.hidden=true;
    if(countBox)countBox.textContent='';
    return;
  }
  if(galleryState==='error'){
    if(statusBox)statusBox.innerHTML=`<div class="gallery-state error"><p><strong>${t('gallery.error')}</strong></p><p>${t('gallery.error.sub')}</p><button class="pill" id="galleryRetry">${t('gallery.retry')}</button><p class="gallery-notice">${t('gallery.demo.note')}</p></div>`;
    grid.innerHTML='';
    if(pager)pager.hidden=true;
    if(countBox)countBox.textContent='';
    document.getElementById('galleryRetry')?.addEventListener('click',loadGallery);
    return;
  }
  if(statusBox)statusBox.innerHTML='';
  syncPhotographerDropdown();
  syncEventDropdown();
  galleryFiltered=filteredPhotos();
  const totalPages=Math.max(1,Math.ceil(galleryFiltered.length/galleryPerPage));
  if(galleryPage>totalPages)galleryPage=totalPages;
  const slice=pageSlice();

  if(countBox){
    if(!galleryFiltered.length){countBox.textContent='';}
    else{
      const from=(galleryPage-1)*galleryPerPage+1;
      const to=Math.min(galleryPage*galleryPerPage,galleryFiltered.length);
      countBox.textContent=t('gallery.count').replace('{from}',from).replace('{to}',to).replace('{total}',galleryFiltered.length);
    }
  }

  if(!galleryFiltered.length){
    if(statusBox){
      statusBox.innerHTML=searching
        ? `<div class="gallery-state"><p><strong>${t('gallery.noMatch')}</strong></p><p>${t('gallery.noMatch.sub')}</p><button class="pill" id="galleryClearSearch">${t('gallery.clearSearch')}</button></div>`
        : `<div class="gallery-state"><p><strong>${t('gallery.empty')}</strong></p><p>${t('gallery.empty.sub')}</p></div>`;
    }
    grid.innerHTML='';
    if(pager)pager.hidden=true;
    document.getElementById('galleryClearSearch')?.addEventListener('click',()=>{
      gallerySearch='';gallerySearchRaw='';galleryPage=1;
      const inp=document.getElementById('gallerySearch');if(inp)inp.value='';
      renderGalleryUI();
    });
    return;
  }

  const base=(galleryPage-1)*galleryPerPage;
  grid.innerHTML=slice.map((p,i)=>galleryCard(p,base+i)).join('');
  bindGalleryGrid(grid);
  /* safety net anti-foto-hilang: item yang jatuh di viewport pertama
     langsung di-reveal — tidak bergantung IO/timing sama sekali */
  requestAnimationFrame(()=>{
    grid.querySelectorAll('.gallery-item:not(.in)').forEach(el=>{
      if(el.getBoundingClientRect().top<window.innerHeight*1.2)el.classList.add('in');
    });
  });

  /* pager */
  if(pager){
    pager.hidden=totalPages<=1&&galleryPerPage>=galleryFiltered.length;
    if(pagerInfo)pagerInfo.innerHTML=`<span class="gallery-page-active">${galleryPage}</span> / ${totalPages}`;
    if(prevBtn)prevBtn.disabled=galleryPage<=1;
    if(nextBtn)nextBtn.disabled=galleryPage>=totalPages;
    if(jump){
      const cur=Number(jump.value)||galleryPage;
      jump.innerHTML=Array.from({length:totalPages},(_,i)=>`<option value="${i+1}"${i+1===galleryPage?' selected':''}>${i+1}</option>`).join('');
      jump.value=String(galleryPage);
      if(jump.options.length!==totalPages)jump.value=String(galleryPage); /* keep valid */
      if(cur>totalPages)jump.value=String(totalPages);
    }
  }
}
function galleryGoPage(n){
  galleryPage=Math.max(1,n);
  renderGalleryUI();
  document.getElementById('galleryGrid')?.scrollIntoView({behavior:'smooth',block:'start'});
}

/* ---------- immersive lightbox ---------- */
let lightboxList=null;
function openLightbox(i,list){
  lightboxList=list||galleryFiltered;
  if(!lightboxList.length)return;
  lightboxIndex=i;
  let lb=document.getElementById('tobaLightbox');
  if(!lb){
    lb=document.createElement('div');lb.id='tobaLightbox';lb.className='lightbox';
    lb.innerHTML=`<button class="lightbox-x" id="lbClose" aria-label="Close">✕</button>
      <button class="lightbox-nav lb-prev" id="lbPrev" aria-label="Previous">←</button>
      <img src="" alt="">
      <button class="lightbox-nav lb-next" id="lbNext" aria-label="Next">→</button>
      <button class="lightbox-dl" id="lbDownload" aria-label="Download photo">${DL_ICON}</button>
      <div class="lightbox-cap"></div>`;
    document.body.appendChild(lb);
    lb.querySelector('#lbClose').addEventListener('click',closeLightbox);
    lb.querySelector('#lbPrev').addEventListener('click',()=>stepLightbox(-1));
    lb.querySelector('#lbNext').addEventListener('click',()=>stepLightbox(1));
    lb.querySelector('#lbDownload').addEventListener('click',()=>downloadPhoto(lightboxIndex));
    lb.addEventListener('click',e=>{if(e.target===lb)closeLightbox()});
    /* touch swipe navigation */
    let tsx=0,tsy=0;
    lb.addEventListener('touchstart',e=>{tsx=e.touches[0].clientX;tsy=e.touches[0].clientY},{passive:true});
    lb.addEventListener('touchmove',e=>{
      const dx=e.touches[0].clientX-tsx;
      lb.classList.add(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(e.touches[0].clientY-tsy)?(dx<0?'swipe-next':'swipe-prev'):'swipe-reset');
    },{passive:true});
    lb.addEventListener('touchend',e=>{
      const dx=e.changedTouches[0].clientX-tsx,dy=e.changedTouches[0].clientY-tsy;
      lb.classList.remove('swipe-next','swipe-prev','swipe-reset');
      if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)){dx<0?stepLightbox(1):stepLightbox(-1);}
    },{passive:true});
    /* PROMPT 1: swipe pointer (click-and-drag) untuk desktop — gestur
       horizontal di atas foto; klik/tap biasa tetap dibiarkan lewat. */
    let pdx=0,pdy=0,pdrag=false,pswiped=false;
    lb.addEventListener('pointerdown',e=>{
      if(e.pointerType==='touch')return;            /* touch sudah lewat jalur swipe di atas */
      if(e.target.closest('.lightbox-x,.lightbox-nav,.lightbox-dl'))return;
      pdx=e.clientX;pdy=e.clientY;pdrag=true;pswiped=false;
    });
    lb.addEventListener('pointermove',e=>{
      if(!pdrag)return;
      const dx=e.clientX-pdx,dy=e.clientY-pdy;
      if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)&&!pswiped){
        pswiped=true;dx<0?stepLightbox(1):stepLightbox(-1);
      }
    });
    lb.addEventListener('pointerup',()=>{pdrag=false;});
    lb.addEventListener('pointercancel',()=>{pdrag=false;});
    document.addEventListener('keydown',e=>{
      if(!lb.classList.contains('open'))return;
      if(e.key==='Escape')closeLightbox();
      if(e.key==='ArrowLeft')stepLightbox(-1);
      if(e.key==='ArrowRight')stepLightbox(1);
    });
  }
  lb.classList.add('open');document.documentElement.style.overflow='hidden';
  /* FIX akar bug tombol galeri: closeLightbox sebelumnya TIDAK PERNAH
     didefinisikan — ReferenceError menghentikan openLightbox sebelum
     .open dipasang (lightbox tak pernah terbuka, X/Escape error). */
  if(typeof closeLightbox!=='function'){
    window.closeLightbox=closeLightbox=function closeLightbox(){
      document.getElementById('tobaLightbox')?.classList.remove('open');
      document.documentElement.style.overflow='';
      lightboxIndex=-1;
    };
  }
  /* render foto SETELAH lightbox benar-benar ada & terbuka
     (bug: showLightboxImage dipanggil sebelum elemen dibuat — foto tak pernah tampil) */
  showLightboxImage();
}

/* ---------- PHOTO STACK ? drag/swipe & tap ----------
   Desktop: drag horizontal menggeser tumpukan (offset live mengikuti kursor,
   snap kembali setelah lepas). Klik/tap kartu mana pun membawanya ke depan.
   Mobile: swipe horizontal = pindah foto berikutnya/sebelumnya; tap = angkat
   ke depan. Pointer events + touch-action pan-y agar scroll vertikal halaman
   tetap jalan dan tidak ada horizontal overflow. */
function initHlMobile(){
  const carousel=document.getElementById('hlCarousel');
  if(!carousel||carousel.dataset.stackBound)return;
  carousel.dataset.stackBound='1';
  if(hlActive<0)requestAnimationFrame(()=>hlSetActive(0));
  let sx=0,dx=0,dragging=false,moved=false;
  carousel.addEventListener('pointerdown',e=>{
    dragging=true;moved=false;sx=e.clientX;dx=0;
    carousel.classList.add('dragging');
    try{carousel.setPointerCapture(e.pointerId);}catch(_){}
  });
  carousel.addEventListener('pointermove',e=>{
    if(!dragging)return;
    dx=e.clientX-sx;
    if(Math.abs(dx)>6)moved=true;
    carousel.style.setProperty('--drag-x',Math.max(-70,Math.min(70,dx))+'px');
    carousel.style.setProperty('--drag-r',(Math.max(-70,Math.min(70,dx))/70*2.2)+'deg');
  });
  const endDrag=()=>{
    if(!dragging)return;
    dragging=false;
    carousel.classList.remove('dragging');
    carousel.style.removeProperty('--drag-x');
    carousel.style.removeProperty('--drag-r');
    if(moved&&Math.abs(dx)>46){hlStep(dx<0?1:-1);}
  };
  carousel.addEventListener('pointerup',endDrag);
  carousel.addEventListener('pointercancel',endDrag);
  /* klik/tap foto: bawa ke depan (abaikan jika ini bagian dari drag) */
  carousel.addEventListener('click',e=>{
    if(moved){moved=false;e.preventDefault();e.stopPropagation();return;}
    const card=e.target.closest('.hl-card');
    if(card)hlSetActive(Number(card.dataset.idx));
  },true);
}
/* panah mobile (tombol kiri/kanan tetap dipertahankan di layar sentuh) */
document.addEventListener('click',e=>{
  if(e.target.closest('#hlPrev'))hlStep(-1);
  if(e.target.closest('#hlNext'))hlStep(1);
});

/* ---------- interactions (single listener set) ---------- */
/* filter komunitas ? reset pagination + filter lain, tanpa reload */
document.addEventListener('click',e=>{
  const b=e.target.closest('#galleryFilters [data-filter]');if(!b)return;
  const raw=b.dataset.filter||'';
  const key=raw.toLowerCase();
  galleryCommunityFilter=(key==='all'||key==='semua')?'All':(key==='tobaladies'?'Tobaladies':(key==='tobadeli'?'Tobadeli':'All'));
  document.querySelectorAll('#galleryFilters [data-filter]').forEach(x=>x.classList.toggle('active',x===b));
  if(galleryState!=='ok')return;
  galleryPage=1;
  galleryPhotographer='';
  const sel=document.getElementById('galleryPhotographer');if(sel)sel.value='';
  renderGalleryUI();
});
/* pencarian caption ? debounce 300ms */
let gallerySearchTimer=0;
document.addEventListener('input',e=>{
  if(e.target.id!=='gallerySearch')return;
  gallerySearchRaw=e.target.value;
  clearTimeout(gallerySearchTimer);
  gallerySearchTimer=setTimeout(()=>{gallerySearch=gallerySearchRaw;galleryPage=1;renderGalleryUI();},300);
});
/* dropdown fotografer + perpage + jump */
document.addEventListener('change',e=>{
  if(e.target.id==='galleryPhotographer'){galleryPhotographer=e.target.value;galleryPage=1;renderGalleryUI();}
  if(e.target.id==='galleryEvent'){galleryEventFilter=e.target.value;galleryPage=1;renderGalleryUI();}
  if(e.target.id==='galleryPerPage'){
    galleryPerPage=Number(e.target.value)||100;
    galleryPage=1;renderGalleryUI();
  }
  if(e.target.id==='galleryJump'){galleryGoPage(Number(e.target.value)||1);}
});
/* tombol pager */
document.addEventListener('click',e=>{
  if(e.target.closest('#galleryPrev')){galleryGoPage(galleryPage-1);return;}
  if(e.target.closest('#galleryNext')){galleryGoPage(galleryPage+1);return;}
});
function showLightboxImage(){
  const lb=document.getElementById('tobaLightbox'),list=lightboxList||galleryFiltered;
  if(!lb||lightboxIndex<0||lightboxIndex>=list.length)return;
  const p=list[lightboxIndex];
  const img=lb.querySelector('img');
  img.style.opacity='0';img.style.transform='scale(.985)';
  img.onload=()=>{img.style.opacity='1';img.style.transform='none'};
  img.src=p.url;
  img.alt=galleryAlt(p);
  /* Prompt 5/6: label kategori (p.community) dihapus dari overlay caption —
     caption + fotografer saja, tanpa tulisan kategori di bawah foto. */
  lb.querySelector('.lightbox-cap').textContent=[p.caption||p.title,p.photographer?('© '+p.photographer):''].filter(Boolean).join(' — ');
}
function stepLightbox(d){
  const n=(lightboxList||galleryFiltered).length;if(!n)return;
  lightboxIndex=(lightboxIndex+d+n)%n;showLightboxImage();
}
/* ---------- Prompt 16-18: kondisi awal netral & interaksi mobile ----------
   Tidak ada panel aktif saat load: `hlActive=-1` (default). Liquid HANYA
   berjalan setelah interaksi nyata (hover di desktop, tap di mobile).
   Foto dipilih dari API TOBA yang sudah berjalan — tidak ada sistem kedua.
   Panel adalah <figure> (bukan <a href>) dan TIDAK ada scrollIntoView/scrollTo
   di interaksi panel — tap tidak pernah memindahkan posisi scroll halaman.

   Mobile horizontal swipe (Prompt 18): native CSS scroll-snap di .hl-carousel
   (overflow-x auto) — kelima panel bisa di-swipe tanpa JS gesture tambahan.
   Scroll vertikal halaman tidak terganggu dan swipe TIDAK memicu liquid:
   perubahan panel via swipe tidak memanggil heroAccent, hanya tap yang memicu. */
/* sinkronisasi panel aktif saat swipe (tanpa memicu liquid — liquid hanya
   dari tap/hover nyata) */
function bindHlSnap(carousel){
  if(!('IntersectionObserver' in window)||carousel.dataset.snapBound)return;
  carousel.dataset.snapBound='1';
  const io=new IntersectionObserver(entries=>{
    /* Prompt 19: foto yang paling terlihat → otomatis jadi foto aktif
       (liquid ikut berpindah ke warna kategori foto terbaru).
       Callback PERTAMA setelah observe() diabaikan — hanya swipe nyata
       (scroll position berubah setelah init) yang boleh mengubah aktif.
       Ini mencegah foto aktif otomatis di desktop saat load. */
    if(!carousel.dataset.swiped){
      carousel.dataset.swiped='1';
      return;
    }
    let best=null,bestRatio=0;
    entries.forEach(en=>{
      if(en.intersectionRatio>bestRatio){bestRatio=en.intersectionRatio;best=en.target;}
    });
    if(best&&bestRatio>0.55){
      const i=Number(best.dataset.idx);
      if(i!==hlActive){hlSetActive(i);hpHover(el);}
    }
  },{root:carousel,threshold:[0.55]});
  carousel.querySelectorAll('.hl-panel').forEach(p=>io.observe(p));
}
function FINE_POINTER(){return window.matchMedia('(pointer: fine)').matches;}
function initHlMobile(){
  const carousel=document.getElementById('hlCarousel');
  if(!carousel)return;
  bindHlSnap(carousel);
  /* Prompt 19: foto pertama otomatis aktif saat halaman dibuka (mobile) —
     delay 1 frame agar observer tidak menimpanya dengan event threshold 0 */
  if(!FINE_POINTER())requestAnimationFrame(()=>{
    if(hlActive<0)hlSetActive(0);
  });
}


/* ============================================================
   Prompt 8+: HANGING PHOTOGRAPHY ? interaksi & angin
   ============================================================ */
/* hover foto: ayunan sedikit lebih terasa (turunkan durasi via class) */
function hpHover(el){
  if(!el || !el.classList || !el.classList.contains('hl-panel'))return;
  el.classList.add('hp-hovered');
  el.addEventListener('animationiteration', function h(){
    el.classList.remove('hp-hovered');
    el.removeEventListener('animationiteration', h);
  });
}

/* ---------- SOFT WIND BACKGROUND (halaman Galeri) ----------
   Garis-garis tipis + partikel bergerak pelan melintasi background halaman.
   Layer fixed, pointer-events none, opacity rendah, warna TOBA (cream/sage).
   Desktop: sedikit merespons pointer. Mobile: otomatis ringan.
   Hormati prefers-reduced-motion. Tidak menyentuh foto/interaksi apa pun. */
(function pageWind(){
  if(document.body.dataset.page!=='gallery')return;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const layer=document.createElement('div');
  layer.className='toba-wind';
  layer.setAttribute('aria-hidden','true');
  document.body.appendChild(layer);
  const rand=(a,b)=>a+Math.random()*(b-a);
  let px=0;
  window.addEventListener('pointermove',e=>{px=(e.clientX/window.innerWidth-.5)*.4;},{passive:true});
  function spawn(){
    const vh=window.innerHeight;
    const w=document.createElement('span');
    w.className='tw-wisp';
    const len=rand(180,420);
    w.style.width=len+'px';
    w.style.top=Math.round(rand(.05,.9)*vh)+'px';
    w.style.left=-len+'px';
    layer.appendChild(w);
    const drift=window.innerWidth+len+80;
    w.animate([
      {transform:'translateX(0) translateY(0)',opacity:0},
      {opacity:rand(.18,.4),offset:.25},
      {opacity:rand(.12,.3),offset:.6},
      {transform:`translateX(${drift}px) translateY(${rand(-40,40)+px*40}px)`,opacity:0}
    ],{duration:rand(5000,9000),easing:'cubic-bezier(.3,.5,.4,1)'}).onfinish=()=>w.remove();
    const n=window.matchMedia('(max-width:768px)').matches?2:3;
    for(let i=0;i<n;i++){
      const m=document.createElement('span');
      m.className='tw-mote';
      m.style.left=rand(-30,0)+'px';
      m.style.top=Math.round(rand(.05,.9)*vh)+'px';
      layer.appendChild(m);
      m.animate([
        {transform:'translate(0,0)',opacity:0},
        {opacity:rand(.25,.5),offset:.3},
        {transform:`translate(${drift*rand(.6,1.05)}px,${rand(-60,50)}px)`,opacity:0}
      ],{duration:rand(6000,11000),easing:'ease-in-out'}).onfinish=()=>m.remove();
    }
  }
  function loop(){
    spawn();
    setTimeout(loop,rand(2600,5600));
  }
  setTimeout(loop,1200);
})();

/* ---------- WIND ENGINE ----------
   Angin muncul sesekali (jeda acak terkontrol), arah kiri->kanan atau
   diagonal, kekuatan bervariasi. Visual: garis udara (wisps) lengkung
   transparan + partikel halus (motes). Foto bereaksi lewat --gust-r/--gust-x
   dengan delay per jarak dari sisi datangnya angin. Reuse struktur foto
   gantung ? bukan sistem animasi kedua. Hormati prefers-reduced-motion. */
(function hpWind(){
  const REDUCE = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = window.matchMedia('(pointer: fine)').matches;
  if (REDUCE) return;
  const isMobile = () => window.matchMedia('(max-width: 768px)').matches;

  let windLayer = null, gustTimer = 0, running = false;
  const rand = (a, b) => a + Math.random() * (b - a);

  function ensureLayer(){
    const hero = document.querySelector('.gallery-hero');
    if (!hero) return null;
    if (windLayer && windLayer.isConnected) return windLayer;
    windLayer = document.createElement('div');
    windLayer.className = 'hp-wind';
    windLayer.setAttribute('aria-hidden', 'true');
    hero.style.position = 'relative';
    hero.appendChild(windLayer);
    return windLayer;
  }

  function spawnWisps(dir, strength){
    const layer = ensureLayer();
    if (!layer) return;
    const n = isMobile() ? 2 : Math.round(rand(3, 5) * strength);
    const h = layer.parentElement.offsetHeight || 400;
    for (let i = 0; i < n; i++){
      const w = document.createElement('span');
      w.className = 'hp-wisp';
      const len = rand(120, 320);
      w.style.width = len + 'px';
      w.style.setProperty('--wy', Math.round(rand(0.05, 0.85) * h) + 'px');
      w.style.setProperty('--wsx', rand(.7, 1.15).toFixed(2));
      w.style.left = (dir > 0 ? -len : layer.parentElement.offsetWidth) + 'px';
      w.style.top = '0';
      layer.appendChild(w);
      // animate via WAAPI ? ringan, auto-remove
      const drift = layer.parentElement.offsetWidth + len + 60;
      w.animate([
        { transform: 'translateX(0) translateY(' + rand(-18, 18) + 'px)', opacity: 0 },
        { opacity: .55 * strength, offset: .25 },
        { opacity: .4 * strength, offset: .6 },
        { transform: 'translateX(' + (dir * drift) + 'px) translateY(' + rand(-34, 34) + 'px)', opacity: 0 }
      ], { duration: rand(2600, 4600), easing: 'cubic-bezier(.25,.6,.4,1)' })
        .onfinish = () => w.remove();
    }
    // partikel halus
    const m = isMobile() ? 4 : Math.round(rand(8, 14) * strength);
    for (let i = 0; i < m; i++){
      const mote = document.createElement('span');
      mote.className = 'hp-mote';
      mote.style.left = (dir > 0 ? rand(-40, -10) : rand(10, 40)) + 'px';
      mote.style.top = Math.round(rand(0.05, 0.9) * h) + 'px';
      layer.appendChild(mote);
      const drift = layer.parentElement.offsetWidth + 120;
      mote.animate([
        { transform: 'translate(0,0)', opacity: 0 },
        { opacity: .5 * strength, offset: .3 },
        { transform: 'translate(' + (dir * drift * rand(.5, 1)) + 'px,' + rand(-50, 40) + 'px)', opacity: 0 }
      ], { duration: rand(3400, 6200), easing: 'ease-in-out' })
        .onfinish = () => mote.remove();
    }
  }

  function gust(){
    const dir = Math.random() < .5 ? 1 : -1;                 // kiri->kanan atau sebaliknya
    const strength = rand(.45, 1);                            // kekuatan bervariasi halus
    spawnWisps(dir, strength);
    // foto bereaksi: delay per jarak dari sisi datang angin
    document.querySelectorAll('.hl-panel').forEach((p, idx) => {
      const order = dir > 0 ? idx : (4 - idx);                // jarak dari sisi angin datang
      const delay = order * rand(90, 190);                    // makin jauh makin telat
      const rot = (rand(1.1, 2.4) * strength * dir).toFixed(2) + 'deg';
      const shift = (rand(4, 11) * strength * dir).toFixed(1) + 'px';
      p.style.setProperty('--gust-r', rot);
      p.style.setProperty('--gust-x', shift);
      clearTimeout(p.__gustReset);
      p.__gustReset = setTimeout(() => {                      // kembali lembut setelah hembusan
        p.style.setProperty('--gust-r', '0deg');
        p.style.setProperty('--gust-x', '0px');
      }, 1400 + delay);
    });
  }

  function schedule(){
    gustTimer = setTimeout(() => {
      gust();
      schedule();
    }, rand(4200, 9500));                                     // jeda acak terkontrol
  }

  function startIfVisible(){
    const hero = document.querySelector('.gallery-hero');
    if (!hero) return;
    running = true;
    schedule();
  }

  const io = ('IntersectionObserver' in window)
    ? new IntersectionObserver(es => {
        es.forEach(en => {
          if (en.isIntersecting && !running) startIfVisible();
          else if (!en.isIntersecting && running){ running = false; clearTimeout(gustTimer); }
        });
      }, { threshold: .15 })
    : null;
  if (io){
    const hero = document.querySelector('.gallery-hero');
    if (hero) io.observe(hero);
    else new MutationObserver((m, obs) => {
      const h = document.querySelector('.gallery-hero');
      if (h){ obs.disconnect(); io.observe(h); }
    }).observe(document.body, { childList: true, subtree: true });
  } else {
    setTimeout(startIfVisible, 1500);
  }
  window.addEventListener('pagehide', () => clearTimeout(gustTimer));
})();
