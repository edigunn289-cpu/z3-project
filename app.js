const photos = [
 {id:1,title:"Kabut di kaki gunung",category:"Gunung",location:"Dolomites, Italia",tags:"gunung pegunungan kabut",image:"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85",source:"https://unsplash.com/photos/aerial-photography-of-mountain-covered-snow-during-daytime-8y9w8f7b7jA"},
 {id:2,title:"Pagi di tepi pantai",category:"Pantai",location:"Pantai tropis",tags:"pantai laut ombak pasir",image:"https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1000&q=85",source:"https://unsplash.com/s/photos/tropical-beach"},
 {id:3,title:"Hening di antara pepohonan",category:"Hutan",location:"Hutan pinus",tags:"hutan pohon hijau pinus",image:"https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=85",source:"https://unsplash.com/s/photos/forest"},
 {id:4,title:"Hamparan sawah hijau",category:"Persawahan",location:"Ubud, Bali",tags:"sawah persawahan padi bali",image:"https://images.unsplash.com/photo-1531168556467-80aace0d0144?auto=format&fit=crop&w=1000&q=85",source:"https://unsplash.com/s/photos/rice-terrace"},
 {id:5,title:"Lukisan awan senja",category:"Langit",location:"Golden hour",tags:"langit awan senja sunset",image:"https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1000&q=85",source:"https://unsplash.com/s/photos/sunset-sky"},
 {id:6,title:"Danau dalam pelukan gunung",category:"Danau",location:"Alpine lake",tags:"danau gunung refleksi air",image:"https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85",source:"https://unsplash.com/s/photos/mountain-lake"},
 {id:7,title:"Air terjun yang tersembunyi",category:"Air terjun",location:"Hutan tropis",tags:"air terjun waterfall sungai",image:"https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=85",source:"https://unsplash.com/s/photos/waterfall"},
 {id:8,title:"Lembah yang luas",category:"Gunung",location:"Pegunungan Alpen",tags:"lembah gunung alam bukit",image:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85",source:"https://unsplash.com/s/photos/mountain-valley"},
 {id:9,title:"Garis pantai yang sunyi",category:"Pantai",location:"Coastal escape",tags:"pantai laut batu karang",image:"https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1000&q=85",source:"https://unsplash.com/s/photos/ocean-coast"},
 {id:10,title:"Jalur kecil menuju hijau",category:"Hutan",location:"Woodland trail",tags:"hutan jalan setapak pepohonan",image:"https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1000&q=85",source:"https://unsplash.com/s/photos/woodland"},
 {id:11,title:"Cahaya pagi di perbukitan",category:"Persawahan",location:"Dataran hijau",tags:"bukit sawah pagi hijau",image:"https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=85",source:"https://unsplash.com/s/photos/green-hills"},
 {id:12,title:"Biru luas tanpa batas",category:"Langit",location:"Open sky",tags:"langit biru awan",image:"https://images.unsplash.com/photo-1499346030926-9a72daac6c63?auto=format&fit=crop&w=1000&q=85",source:"https://unsplash.com/s/photos/blue-sky"}
 ,{id:13,title:"Aliran sungai sebening kaca",category:"Sungai",location:"Pegunungan",tags:"sungai air jernih batu",mood:"calm",image:"https://images.unsplash.com/photo-1437482078695-73f5ca6c96e2?auto=format&fit=crop&w=1000&q=85",source:"https://unsplash.com/s/photos/mountain-river"}
 ,{id:14,title:"Puncak berselimut salju",category:"Salju",location:"Alpine winter",tags:"salju gunung musim dingin",mood:"wonder",image:"https://images.unsplash.com/photo-1517299321609-52687d1bc55a?auto=format&fit=crop&w=1000&q=85",source:"https://unsplash.com/s/photos/snow-mountain"}
 ,{id:15,title:"Laut biru dari kejauhan",category:"Pantai",location:"Blue coast",tags:"pantai laut biru ombak",mood:"calm",image:"https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1000&q=85",source:"https://unsplash.com/s/photos/blue-ocean"}
 ,{id:16,title:"Padang rumput tanpa batas",category:"Padang rumput",location:"Dataran terbuka",tags:"padang rumput bukit alam",mood:"fresh",image:"https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1000&q=85",source:"https://unsplash.com/s/photos/meadow"}
 ,{id:17,title:"Bunga liar di pagi hari",category:"Bunga",location:"Wildflower meadow",tags:"bunga alam pagi",mood:"cozy",image:"https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1000&q=85",source:"https://unsplash.com/s/photos/wildflowers"}
 ,{id:18,title:"Horizon saat matahari terbit",category:"Langit",location:"Sunrise horizon",tags:"langit matahari terbit sunrise",mood:"fresh",image:"https://images.unsplash.com/photo-1472120435266-53107fd0c44a?auto=format&fit=crop&w=1000&q=85",source:"https://unsplash.com/s/photos/sunrise"}
 ,{id:19,title:"Air terjun di lembah hijau",category:"Air terjun",location:"Lembah tropis",tags:"air terjun lembah air",mood:"wonder",image:"https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=85",source:"https://unsplash.com/s/photos/waterfall-nature"}
 ,{id:20,title:"Hutan berkabut setelah hujan",category:"Hutan",location:"Mist forest",tags:"hutan kabut hujan pohon",mood:"calm",image:"https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1000&q=85",source:"https://unsplash.com/s/photos/misty-forest"}
 ,{id:21,title:"Danau sunyi di pagi biru",category:"Danau",location:"Stillwater lake",tags:"danau pagi biru",mood:"calm",image:"https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=85",source:"https://unsplash.com/s/photos/quiet-lake"}
 ,{id:22,title:"Bukit bergelombang",category:"Padang rumput",location:"Rolling hills",tags:"bukit padang rumput hijau",mood:"fresh",image:"https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=1000&q=85",source:"https://unsplash.com/s/photos/rolling-hills"}
 ,{id:23,title:"Pantai saat langit keemasan",category:"Pantai",location:"Golden coast",tags:"pantai senja laut",mood:"cozy",image:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=85",source:"https://unsplash.com/s/photos/beach-sunset"}
 ,{id:24,title:"Aliran air di antara bebatuan",category:"Sungai",location:"Forest stream",tags:"sungai hutan bebatuan",mood:"wonder",image:"https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=85",source:"https://unsplash.com/s/photos/forest-stream"}
];
// Tambahan koleksi hingga 200 item. Foto tambahan dimuat dari layanan foto eksternal
// secara lazy saat kartu mendekati layar, agar beban awal halaman tetap ringan.
const extraPhotoThemes = [
  {category:"Gunung", location:"Lanskap pegunungan", tags:"gunung pegunungan puncak lembah alpine", mood:"calm", query:"mountain,nature"},
  {category:"Pantai", location:"Pesisir alami", tags:"pantai laut ombak pesisir pasir", mood:"fresh", query:"beach,ocean"},
  {category:"Hutan", location:"Hutan hijau", tags:"hutan pohon rimbun hijau woodland", mood:"calm", query:"forest,trees"},
  {category:"Danau", location:"Danau alam", tags:"danau air refleksi telaga", mood:"calm", query:"lake,nature"},
  {category:"Air terjun", location:"Alam tropis", tags:"air terjun waterfall sungai air", mood:"wonder", query:"waterfall,nature"},
  {category:"Langit", location:"Langit terbuka", tags:"langit awan sunrise sunset senja", mood:"fresh", query:"sky,sunset"},
  {category:"Persawahan", location:"Lanskap pedesaan", tags:"sawah padi terasering pedesaan", mood:"cozy", query:"rice,terrace,landscape"},
  {category:"Padang rumput", location:"Padang terbuka", tags:"padang rumput meadow bukit hijau", mood:"fresh", query:"meadow,green,hills"},
  {category:"Sungai", location:"Aliran sungai", tags:"sungai river aliran air bebatuan", mood:"wonder", query:"river,nature"},
  {category:"Bunga", location:"Taman alami", tags:"bunga wildflower taman flora", mood:"cozy", query:"wildflowers,nature"}
];
for(let id=25;id<=200;id++){
  const theme=extraPhotoThemes[(id-25)%extraPhotoThemes.length];
  const serial=String(id).padStart(3,"0");
  photos.push({
    id,
    title:`${theme.category} — koleksi alam ${serial}`,
    category:theme.category,
    location:theme.location,
    tags:theme.tags,
    mood:theme.mood,
    image:`https://loremflickr.com/1000/700/${theme.query}?lock=${id}`,
    source:`https://www.loremflickr.com/`
  });
}

photos.forEach(p=>{if(!p.mood){p.mood=p.category==="Gunung"||p.category==="Danau"?"calm":p.category==="Pantai"||p.category==="Langit"?"fresh":p.category==="Air terjun"?"wonder":"cozy"}});
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
let activeCategory="Semua", activeMood="all", searchTerm="", view="discover", selectedMinutes=5, sessionTimer=null, photoTimer=null, remaining=300, paused=false, photoIndex=0, authMode="login";
let favorites = JSON.parse(localStorage.getItem("z3_favorites")||"[]");
let visiblePhotoCount=9, currentPhotoList=[], lightboxIndex=0, photoObserver=null;
let account = JSON.parse(localStorage.getItem("z3_account")||"null");
let isDark = localStorage.getItem("z3_theme")==="dark";
if(isDark) document.body.classList.add("dark");
$("#year").textContent=new Date().getFullYear();

const dailyQuotes=["Ketenangan sering hadir saat kita memberi ruang untuk memperhatikan.","Tidak semua hal harus selesai hari ini. Tarik napas, lalu lanjut perlahan.","Seperti alam, kamu juga boleh tumbuh dengan ritmemu sendiri.","Berhenti sejenak bukan berarti tertinggal.","Biarkan pikiranmu seluas langit pagi ini.","Ada keindahan dalam hal-hal yang berjalan perlahan.","Hari ini, cukup hadir untuk satu momen yang baik."];
function renderDaily(){const day=Math.floor(Date.now()/86400000),photo=photos[day%photos.length];$("#dailyImage").src=photo.image;$("#dailyTitle").textContent=photo.title;$("#dailyQuote").textContent=dailyQuotes[day%dailyQuotes.length];$("#dailyDate").textContent=new Date().toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long"})}
let sessionStartedAt=0, audioContext=null, noiseSource=null, noiseFilter=null;
function readStats(){try{return JSON.parse(localStorage.getItem("z3_stats")||'{"sessions":0,"minutes":0,"days":[],"history":[]}')}catch{return {sessions:0,minutes:0,days:[],history:[]}}}
function renderStats(){const s=readStats();$("#statSessions").textContent=s.sessions;$("#statMinutes").textContent=s.minutes;$("#statStreak").textContent=s.days.length;const badges=s.sessions>=30?"🌌 Penjelajah Hening — 30 sesi":s.sessions>=10?"🌊 Penjaga Ketenangan — 10 sesi":s.sessions>=5?"☁ Pengumpul Jeda — 5 sesi":s.sessions>=1?"✦ Langkah Pertama — 1 sesi":"Lencana pertamamu menunggu — selesaikan satu sesi.";$("#achievementLine").textContent=badges;$("#historyList").innerHTML=s.history.length?s.history.slice(0,5).map(x=>`<div><span>${x.date}</span><strong>${x.minutes} menit</strong></div>`).join(""):"Belum ada riwayat sesi."}
function recordSession(){const s=readStats(),mins=selectedMinutes,today=new Date().toISOString().slice(0,10);s.sessions++;s.minutes+=mins;if(!s.days.includes(today))s.days.push(today);s.days=s.days.slice(-30);s.history.unshift({date:new Date().toLocaleDateString("id-ID",{day:"numeric",month:"short"}),minutes:mins});s.history=s.history.slice(0,10);localStorage.setItem("z3_stats",JSON.stringify(s));renderStats()}
function stopAmbient(){if(noiseSource){try{noiseSource.stop()}catch{}noiseSource.disconnect();noiseSource=null}if(audioContext){audioContext.close().catch(()=>{});audioContext=null}}
async function playAmbient(kind){stopAmbient();if(!kind||kind==="off")return;const AC=window.AudioContext||window.webkitAudioContext;if(!AC){toast("Audio tidak didukung browser ini");return}audioContext=new AC();await audioContext.resume();const length=audioContext.sampleRate*2,buffer=audioContext.createBuffer(1,length,audioContext.sampleRate),data=buffer.getChannelData(0);let last=0;for(let i=0;i<length;i++){const white=Math.random()*2-1;last=(last+0.025*white)/1.025;data[i]=kind==="wind"?last*3:kind==="ocean"?Math.sin(i/1300)*white*.65+last*.5:white*.45+last*.8}noiseSource=audioContext.createBufferSource();noiseSource.buffer=buffer;noiseSource.loop=true;noiseFilter=audioContext.createBiquadFilter();noiseFilter.type="lowpass";noiseFilter.frequency.value=kind==="rain"?1700:kind==="ocean"?550:420;const gain=audioContext.createGain();gain.gain.value=.16;noiseSource.connect(noiseFilter).connect(gain).connect(audioContext.destination);noiseSource.start()}
function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove("show"),2400)}
function saveFavorites(){localStorage.setItem("z3_favorites",JSON.stringify(favorites));updateFavoriteCount()}
function updateFavoriteCount(){$("#favoriteCount").textContent=favorites.length}
function photoCard(photo){const saved=favorites.includes(photo.id);return `<article class="photo-card-item" data-photo="${photo.id}"><div class="image-wrap" data-open-photo="${photo.id}" role="button" tabindex="0" aria-label="Perbesar foto ${photo.title}"><img loading="lazy" src="${photo.image}" alt="${photo.title}" /><div class="image-overlay"></div><span class="photo-category">${photo.category}</span><button class="heart-btn ${saved?"saved":""}" data-fav="${photo.id}" aria-label="${saved?"Hapus dari":"Simpan ke"} favorit">${saved?"♥":"♡"}</button></div><div class="card-info"><h3>${photo.title}</h3><p>⌖ ${photo.location}</p><div class="card-footer"><span>CURATED NATURE</span><a class="source-link" href="${photo.source}" target="_blank" rel="noopener noreferrer">Sumber foto ↗</a></div></div></article>`}
function renderGrid(){let list=photos.filter(p=>(activeCategory==="Semua"||p.category===activeCategory)&&(activeMood==="all"||p.mood===activeMood)&&(`${p.title} ${p.category} ${p.location} ${p.tags}`).toLowerCase().includes(searchTerm));if($("#sortSelect").value==="az")list.sort((a,b)=>a.title.localeCompare(b.title));currentPhotoList=list;visiblePhotoCount=9;$("#photoGrid").innerHTML=list.slice(0,visiblePhotoCount).map(photoCard).join("");$("#resultCount").textContent=`${list.length} pemandangan`;$("#emptyState").classList.toggle("hidden",list.length>0);$("#photoGrid").classList.toggle("hidden",list.length===0);updateLoadMore()}
function updateLoadMore(){const more=visiblePhotoCount<currentPhotoList.length;$("#loadMoreButton").classList.toggle("hidden",!more);$("#loadMoreSentinel").classList.toggle("hidden",!more)}
function loadMorePhotos(){if(visiblePhotoCount>=currentPhotoList.length)return;const next=currentPhotoList.slice(visiblePhotoCount,visiblePhotoCount+6);$("#photoGrid").insertAdjacentHTML("beforeend",next.map(photoCard).join(""));visiblePhotoCount+=next.length;updateLoadMore()}
function openPhoto(photoId){const list=currentPhotoList.length?currentPhotoList:photos;const idx=list.findIndex(p=>p.id===Number(photoId));if(idx<0)return;lightboxIndex=idx;currentPhotoList=list;renderLightbox();$("#photoLightbox").classList.remove("hidden");document.body.classList.add("lightbox-open")}
function renderLightbox(){const p=currentPhotoList[lightboxIndex];$("#lightboxImage").src=p.image;$("#lightboxImage").alt=p.title;$("#lightboxCategory").textContent=p.category;$("#lightboxTitle").textContent=p.title;$("#lightboxLocation").textContent=p.location;$("#lightboxSource").href=p.source}
function closeLightbox(){$("#photoLightbox").classList.add("hidden");document.body.classList.remove("lightbox-open")}
function moveLightbox(step){if(!currentPhotoList.length)return;lightboxIndex=(lightboxIndex+step+currentPhotoList.length)%currentPhotoList.length;renderLightbox()}
function renderFavorites(){const list=photos.filter(p=>favorites.includes(p.id));currentPhotoList=list;$("#favoriteGrid").innerHTML=list.map(photoCard).join("");$("#favoriteEmpty").classList.toggle("hidden",list.length>0);$("#favoriteGrid").classList.toggle("hidden",list.length===0)}
function setView(next){view=next;["discover","favorites","timer","about"].forEach(v=>{$(`#${v}View`).classList.toggle("hidden",v!==next)});$$(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.view===next));$("#heroSection").classList.toggle("hidden",next!=="discover");$("#menuToggle").textContent="☰";$("#menuToggle").setAttribute("aria-expanded","false");$("#mainNav")?.classList.remove("open");if(next==="favorites")renderFavorites();window.scrollTo({top:0,behavior:"smooth"})}
$$("[data-view]").forEach(b=>b.addEventListener("click",()=>setView(b.dataset.view)));
$("#exploreButton").addEventListener("click",()=>document.querySelector("#discoverView").scrollIntoView({behavior:"smooth"}));
$("#categoryRow").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;activeCategory=b.dataset.category;$$(".category-chip").forEach(x=>x.classList.toggle("active",x===b));renderGrid()});
$("#moodChips").addEventListener("click",e=>{const b=e.target.closest("[data-mood]");if(!b)return;activeMood=b.dataset.mood;$$(".mood-chip").forEach(x=>x.classList.toggle("active",x===b));renderGrid()});
$("#soundPreview").addEventListener("click",async()=>{const kind=$("#soundSelect").value;if(kind==="off"){stopAmbient();toast("Suara dimatikan");return}await playAmbient(kind);toast("Pratinjau suara alam aktif")});
$("#searchInput").addEventListener("input",e=>{searchTerm=e.target.value.toLowerCase().trim();renderGrid()});
$("#sortSelect").addEventListener("change",renderGrid);
$("#photoGrid").addEventListener("click",handlePhotoGridClick);$("#favoriteGrid").addEventListener("click",handlePhotoGridClick);
function handlePhotoGridClick(e){const fav=e.target.closest("[data-fav]");if(fav){e.preventDefault();e.stopPropagation();const id=Number(fav.dataset.fav);if(favorites.includes(id)){favorites=favorites.filter(x=>x!==id);toast("Dihapus dari favorit")}else{favorites.push(id);toast(account?"Disimpan ke favoritmu":"Disimpan di perangkat ini")}saveFavorites();renderGrid();renderFavorites();return}const opener=e.target.closest("[data-open-photo]");if(opener)openPhoto(opener.dataset.openPhoto)}
$("#photoGrid").addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches("[data-open-photo]")){e.preventDefault();openPhoto(e.target.dataset.openPhoto)}});
$("#loadMoreButton").addEventListener("click",loadMorePhotos);
if("IntersectionObserver" in window){photoObserver=new IntersectionObserver(entries=>{if(entries.some(x=>x.isIntersecting))loadMorePhotos()},{rootMargin:"320px"});photoObserver.observe($("#loadMoreSentinel"))}
$("#resetFilters").addEventListener("click",()=>{$("#searchInput").value="";searchTerm="";activeCategory="Semua";activeMood="all";$$(".category-chip").forEach(b=>b.classList.toggle("active",b.dataset.category==="Semua"));renderGrid()});
function syncThemeButton(){
  const button=$("#themeToggle");
  button.textContent=isDark?"☀":"☾";
  button.setAttribute("aria-label",isDark?"Aktifkan mode terang":"Aktifkan mode gelap");
  button.title=isDark?"Aktifkan mode terang":"Aktifkan mode gelap";
}
syncThemeButton();
$("#themeToggle").addEventListener("click",()=>{
  document.body.classList.toggle("dark");
  isDark=document.body.classList.contains("dark");
  localStorage.setItem("z3_theme",isDark?"dark":"light");
  syncThemeButton();
});
function closeMobileNav(){
  $(".main-nav").classList.remove("open");
  $("#menuToggle").setAttribute("aria-expanded","false");
}
$("#menuToggle").addEventListener("click",()=>{
  const open=$(".main-nav").classList.toggle("open");
  $("#menuToggle").setAttribute("aria-expanded",String(open));
});
/* Tutup menu otomatis ketika halaman digulir, baik dengan mouse maupun sentuhan. */
let navScrollCloseQueued=false;
window.addEventListener("scroll",()=>{
  if(!$(".main-nav").classList.contains("open") || navScrollCloseQueued)return;
  navScrollCloseQueued=true;
  requestAnimationFrame(()=>{
    closeMobileNav();
    navScrollCloseQueued=false;
  });
},{passive:true});
document.addEventListener("click",e=>{if(!e.target.closest(".topbar")&&$(".main-nav").classList.contains("open")){closeMobileNav()}});
function updateProfile(){if(account){$("#profileLabel").textContent=account.name.split(" ")[0];$(".avatar").textContent=account.name.charAt(0).toUpperCase()}else{$("#profileLabel").textContent="Masuk";$(".avatar").textContent="G"}}
$("#profileButton").addEventListener("click",()=>{if(account){if(confirm(`Keluar dari akun ${account.email}?`)){account=null;localStorage.removeItem("z3_account");updateProfile();toast("Kamu telah keluar")}}else openAuth("login")});
function openAuth(mode){authMode=mode;$("#authModal").classList.remove("hidden");$("#authTitle").textContent=mode==="login"?"Selamat datang.":"Buat ruang milikmu.";$("#authSubtitle").textContent=mode==="login"?"Masuk untuk menyimpan koleksi pemandangan favoritmu.":"Daftar untuk menyimpan favorit di browser ini.";$("#nameLabel").classList.toggle("hidden",mode==="login");$("#authName").classList.toggle("hidden",mode==="login");$("#authName").required=mode==="signup";$("#authSubmit").innerHTML=(mode==="login"?"Masuk":"Buat akun")+' <span>→</span>';$("#switchText").textContent=mode==="login"?"Belum punya akun?":"Sudah punya akun?";$("#switchAuth").textContent=mode==="login"?"Daftar":"Masuk"}
$("#switchAuth").addEventListener("click",()=>openAuth(authMode==="login"?"signup":"login"));
$$("[data-close]").forEach(b=>b.addEventListener("click",()=>$("#"+b.dataset.close).classList.add("hidden")));
$("#authModal").addEventListener("click",e=>{if(e.target.id==="authModal")e.currentTarget.classList.add("hidden")});
$("#authForm").addEventListener("submit",e=>{e.preventDefault();const email=$("#authEmail").value.trim(),password=$("#authPassword").value;if(authMode==="signup"){const name=$("#authName").value.trim();if(!name)return;account={name,email,password};localStorage.setItem("z3_account",JSON.stringify(account));toast("Akun lokal berhasil dibuat")}else{if(!account||account.email!==email||account.password!==password){toast("Akun tidak ditemukan. Silakan daftar terlebih dahulu.");return}toast("Berhasil masuk, selamat menikmati.")}updateProfile();$("#authModal").classList.add("hidden")});
$("#durationOptions").addEventListener("click",e=>{const b=e.target.closest("[data-min]");if(!b)return;selectedMinutes=Number(b.dataset.min);$$("[data-min]").forEach(x=>x.classList.toggle("selected",x===b));$("#timerClock").textContent=formatTime(selectedMinutes*60)});
function formatTime(sec){return `${String(Math.floor(sec/60)).padStart(2,"0")}:${String(sec%60).padStart(2,"0")}`}
function showRandomPhoto(){let next=photoIndex;while(photos.length>1&&next===photoIndex)next=Math.floor(Math.random()*photos.length);photoIndex=next;const p=photos[photoIndex];const img=$("#timerImage");const focusImg=$("#focusImage");img.style.opacity=0;focusImg.style.opacity=0;setTimeout(()=>{img.src=p.image;img.alt=p.title;img.style.opacity=1;focusImg.src=p.image;focusImg.alt=p.title;focusImg.style.opacity=1;$("#timerPhotoTitle").textContent=p.title;$("#timerPhotoLocation").textContent=p.location;$("#focusTitle").textContent=p.title;$("#focusLocation").textContent=p.location},300)}
function syncFocus(){ $("#focusClock").textContent=formatTime(remaining); $("#timerClock").textContent=formatTime(remaining); $("#focusStatus").textContent=paused?"SESI DIJEDA":"SESI SEDANG BERJALAN"; $("#sessionStatus").textContent=paused?"SESI DIJEDA":"SESI SEDANG BERJALAN"; $("#focusProgress").style.width=`${Math.max(0,100-(remaining/(selectedMinutes*60))*100)}%`; }
function startSession(){clearInterval(sessionTimer);clearInterval(photoTimer);remaining=selectedMinutes*60;paused=false;sessionStartedAt=Date.now();if($("#soundSelect").value!=="off")playAmbient($("#soundSelect").value).catch(()=>{});photoIndex=Math.floor(Math.random()*photos.length);$("#timerClock").textContent=formatTime(remaining);$("#sessionStatus").textContent="SESI SEDANG BERJALAN";$("#sessionControls").classList.add("hidden");document.body.classList.add("session-active");$("#focusOverlay").classList.remove("hidden");showRandomPhoto();syncFocus();photoTimer=setInterval(()=>{if(!paused)showRandomPhoto()},Number($("#intervalSelect").value)*1000);sessionTimer=setInterval(()=>{if(paused)return;remaining--;syncFocus();if(remaining<=0){recordSession();endSession();toast("Sesi selesai. Semoga pikiranmu terasa lebih ringan ✨")}},1000)}
function endSession(){stopAmbient();clearInterval(sessionTimer);clearInterval(photoTimer);sessionTimer=null;photoTimer=null;$("#sessionStatus").textContent="SESI SELESAI";$("#focusStatus").textContent="SESI SELESAI";$("#sessionControls").classList.add("hidden");document.body.classList.remove("session-active");$("#timerClock").textContent="00:00";$("#focusClock").textContent="00:00";$("#focusOverlay").classList.add("hidden")}
$("#startSession").addEventListener("click",startSession);
$("#focusEnd").addEventListener("click",()=>{endSession();$("#timerClock").textContent=formatTime(selectedMinutes*60);$("#sessionStatus").textContent="SESI DIHENTIKAN"});
$("#lightboxClose").addEventListener("click",closeLightbox);$("#lightboxPrev").addEventListener("click",()=>moveLightbox(-1));$("#lightboxNext").addEventListener("click",()=>moveLightbox(1));$("#photoLightbox").addEventListener("click",e=>{if(e.target.id==="photoLightbox")closeLightbox()});


$("#timerClock").textContent=formatTime(remaining);
document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();setView("discover");$("#searchInput").focus()}if(e.key==="Escape"){$("#authModal").classList.add("hidden");closeLightbox();closeMobileNav()}if(!$("#photoLightbox").classList.contains("hidden")){if(e.key==="ArrowLeft")moveLightbox(-1);if(e.key==="ArrowRight")moveLightbox(1)}});
updateFavoriteCount();updateProfile();renderGrid();renderDaily();renderStats();
