const PHOTOS = [
  { src: "images/qandnotu-kimberlymaroon2003-1.jpg" },
  { src: "images/qandnotu-kimberlymaroon2003-4.jpg" },
  { src: "images/qandnotu-kimberlymaroon2003-2.jpg" },
  { src: "images/qandnotu-kimberlymaroon2003-3.jpg" },
  { src: "images/mychemicalromance-kimberlymaroon2003-1.jpg" },
  { src: "images/mychemicalromance-kimberlymaroon2003-4.jpg" },
  { src: "images/mychemicalromance-kimberlymaroon2003-3.jpg" },
  { src: "images/mychemicalromance-kimberlymaroon2003-2.jpg" },
  { src: "images/sadaharu-kimberlymaroon2003-1.jpg" },
  { src: "images/murderbydeath-kimberlymaroon2003-1.jpg" },
  { src: "images/murderbydeath-kimberlymaroon2003-2.jpg" },
  { src: "images/frenchtoast-kimberlymaroon2003-1.jpg" },
  { src: "images/regardingi-kimberlymaroon2003-1.jpg" },
  { src: "images/alisonranger-kimberlymaroon2003-1.jpg" },
  { src: "images/TheExplosionFUC-kimberlymaroon2003-11.jpg" },
  { src: "images/AKAsAsburyLanes-kimberlymaroon2003-01.jpg" },
  { src: "images/AKAsAsburyLanes-kimberlymaroon2003-02.jpg" },
  { src: "images/AKAsAsburyLanes-kimberlymaroon2003-04.jpg" },
  { src: "images/AKAsAsburyLanes-kimberlymaroon2003-05.jpg" },
  { src: "images/AKAsAsburyLanes-kimberlymaroon2003-06.jpg" },
  { src: "images/AndyETID-kimberlymaroon2003-1.jpg" },
  { src: "images/AngelsAirwaves-kimberlymaroon2003-1.jpg" },
  { src: "images/AngelsAirwaves-kimberlymaroon2003-2.jpg" },
  { src: "images/AngelsAirwaves-kimberlymaroon2003-4.jpg" },
  { src: "images/AngelsAirwaves-kimberlymaroon2003-9.jpg" },
  { src: "images/hissingchoir-kimberlymaroon2003-1.jpg" },
  { src: "images/JelloBiafra-kimberlymaroon2003-1.jpg" },
  { src: "images/JelloBiafra-kimberlymaroon2003-2.jpg" },
  { src: "images/SadaharuAsburyLanes-kimberlymaroon2003-3.jpg" },
  { src: "images/SadaharuAsburyLanes-kimberlymaroon2003-7.jpg" },
  { src: "images/TheExplosionFUC-kimberlymaroon2003-01.jpg" },
  { src: "images/TheExplosionFUC-kimberlymaroon2003-02.jpg" },
  { src: "images/TheExplosionFUC-kimberlymaroon2003-04.jpg" },
  { src: "images/TheExplosionFUC-kimberlymaroon2003-05.jpg" },
  { src: "images/TheExplosionFUC-kimberlymaroon2003-09.jpg" },
  { src: "images/NewYorkDolls-kimberlymaroon2003-03.jpg" },
  { src: "images/NewYorkDolls-kimberlymaroon2003-04.jpg" },
  { src: "images/NewYorkDolls-kimberlymaroon2003-06.jpg" },
  { src: "images/NewYorkDolls-kimberlymaroon2003-08.jpg" },
  { src: "images/NewYorkDolls-kimberlymaroon2003-09.jpg" },
  { src: "images/NewYorkDolls-kimberlymaroon2003-11.jpg" },
  { src: "images/MikeSki-kimberlymaroon2003-5.jpg" },
  { src: "images/ALOL06-kimberlymaroon-1.jpg" },
  { src: "images/AMPhil07-kimberlymaroon-3.jpg" },
  { src: "images/AMPhil07-kimberlymaroon-7.jpg" },
  { src: "images/AMPhil07-kimberlymaroon-8.jpg" },
  { src: "images/BigDVWT11-kimberlymaroon-1.jpg" },
  { src: "images/BigDVWT11-kimberlymaroon-2.jpg" },
  { src: "images/ConvergeSOTU-kimberlymaroon-1.jpg" },
  { src: "images/CourtTavern09-kimberlymaroon-1.jpg" },
  { src: "images/NormaJeanOzz-kimberlymaroon-1.jpg" },
  { src: "images/NormaJeanOzz-kimberlymaroon-2.jpg" }, 
  { src: "images/MCRPR-kimberlymaroon-04.jpg" },
  { src: "images/MCRPR-kimberlymaroon-07.jpg" },
  { src: "images/sharksVWT-kimberlymaroon-1.jpg" },
  { src: "images/sharksVWT-kimberlymaroon-2.jpg" }, 
  { src: "images/SOTU07-kimberlymaroon-1.jpg" },
  { src: "images/ThursdaySTLD10-kimberlymaroon-4.jpg" },
  { src: "images/ThursdaySTLD11-kimberlymaroon-2.jpg" },
  { src: "images/ThursdayVWT06-kimberlymaroon-1.jpg" },
  { src: "images/ThursdayVWT06-kimberlymaroon-3.jpg" },
  { src: "images/Jucifer-kimberlymaroon-1.jpg" },
  { src: "images/Jucifer-kimberlymaroon-2.jpg" },
  { src: "images/Jucifer-kimberlymaroon-3.jpg"},
  { src: "images/Jucifer-kimberlymaroon-5.jpg"},
  { src: "images/Jucifer-kimberlymaroon-7.jpg"},
  { src: "images/MikeStreetDogs-kimberlymaroon-1.jpg"},
  { src: "images/FCportrait-kimberlymaroon-1.jpg"},
  { src: "images/FCportrait-kimberlymaroon-2.jpg"},
  { src: "images/FCGodCity-kimberlymaroon-01.jpg"},
  { src: "images/FCGodCity-kimberlymaroon-02.jpg"},
  { src: "images/FCGodCity-kimberlymaroon-03.jpg"},
  { src: "images/FCGodCity-kimberlymaroon-04.jpg"},
  { src: "images/FCGodCity-kimberlymaroon-05.jpg"},
  { src: "images/FCGodCity-kimberlymaroon-06.jpg"},
  { src: "images/FCGodCity-kimberlymaroon-07.jpg"},
  { src: "images/FCGodCity-kimberlymaroon-09.jpg"},
  { src: "images/FCGodCity-kimberlymaroon-10.jpg"},
  { src: "images/Notebook-kimberlymaroon-1.jpg"},
  { src: "images/FilmBinder-kimberlymaroon-1.jpg"},
  { src: "images/LovedOnes-Sinclair-kimberlymaroon-1.jpg"},
  { src: "images/AlkTriocrowdHOB-kimberlymaroon-1.jpg"},
  { src: "images/Glassjaw-kimberlymaroon-1.jpg"},
  { src: "images/boysetsfireSS04-kimberlymaroon-1.jpg"},
  { src: "images/LGS-FUChurch-kimberlymaroon-1.jpg"},
  { src: "images/FATASS-kimberlymaroon-1.jpg"},
  { src: "images/WarpaintBC-kimberlymaroon-1.jpg"},
  { src: "images/NormaJeanBWprint-kimberlymaroon-1.jpg"},
  { src: "images/NewportFolk-kimberlymaroon-1.jpg"},
  { src: "images/TheBronxHOB-kimberlymaroon-1.jpg"},
  { src: "images/TheBronxHOB-kimberlymaroon-2.jpg"},
  { src: "images/TheBronxHOB-kimberlymaroon-4.jpg"}, 
  { src: "images/ETID-kimberlymaroon-10.jpg"},
  { src: "images/ETID-kimberlymaroon-08.jpg"},
  { src: "images/ETID-kimberlymaroon-06.jpg"},
  { src: "images/ETID-kimberlymaroon-03.jpg"},
  { src: "images/BuilttoSpill-Ventura-kimberlymaroon-19.jpg"}, 
  { src: "images/BuilttoSpill-Ventura-kimberlymaroon-13.jpg"},
  { src: "images/BuilttoSpill-Ventura-kimberlymaroon-11.jpg"},
  { src: "images/BuilttoSpill-Ventura-kimberlymaroon-07.jpg"}, 
  { src: "images/AndyBTS-VWT-kimberlymaroon-1.jpg"},
  { src: "images/Chiodos-kimberlymaroon-1.jpg"},
  { src: "images/Chiodos-kimberlymaroon-4.jpg"},
  { src: "images/Chiodos-kimberlymaroon-5.jpg"},
  { src: "images/Chiodos-kimberlymaroon-6.jpg"},
  { src: "images/Chiodos-kimberlymaroon-7.jpg"}, 
  { src: "images/Chiodos-kimberlymaroon-9.jpg"}, 
  { src: "images/EngineDownPHIL-kimberlymaroon-14.jpg"},
  { src: "images/EngineDownPHIL-kimberlymaroon-02.jpg"},
  { src: "images/EngineDownPHIL-Color-kimberlymaroon-12.jpg"}, 
  { src: "images/StrikeAnywhere-drumstick-KimberlyMaroon-1.jpg"},
  { src: "images/RorschachPoster-KimberlyMaroon-1.jpg"},
  { src: "images/SOFPoster-KimberlyMaroon-1.jpg"},
  { src: "images/StarsBook-KimberlyMaroon-1.jpg"},
  { src: "images/LSSPoster-KimberlyMaroon-1.jpg"}, 
  { src: "images/RCRFlyer-KimberlyMaroon-1.jpg"},
  { src: "images/AMalbum-KimberlyMaroon-1.jpg"},
  { src: "images/MWUPoster-KimberlyMaroon-1.jpg"},
  { src: "images/EDPoster-KimberlyMaroon-1.jpg"},
  { src: "images/SadaharuPoster-KimberlyMaroon-1.jpg"},
  { src: "images/vapers3414.jpg" },
  { src: "images/caspian-9976-2.jpg" },
  { src: "images/caspian8640.jpg" },
  { src: "images/CaspianBNL-5509.jpg" },
  { src: "images/CaspianBNL-5620.jpg" },
  { src: "images/CaspianBNL-5769.jpg" },
  { src: "images/caspianLNOE-0186.jpg" },
  { src: "images/caspianLNOE-0210.jpg" },
  { src: "images/caspianN1-4458.jpg" },
  { src: "images/caspianN1-4545.jpg" },
  { src: "images/caspianRR-8233.jpg" },
  { src: "images/caspianRR-8564.jpg" },
  { src: "images/caspianRR-8674.jpg" },
  { src: "images/caspianRR-8747.jpg" },
  { src: "images/dreamtigers-1723.jpg" },
  { src: "images/dreamtigers-1757.jpg" },
  { src: "images/EngineDownPHIL-Color-kimberlymaroon-08.jpg" },
  { src: "images/EngineDownPHIL-Color-kimberlymaroon-09.jpg" },
  { src: "images/EngineDownPHIL-kimberlymaroon-01.jpg" },
  { src: "images/EngineDownPHIL-kimberlymaroon-18.jpg" },
  { src: "images/minusthebear-0268.jpg" },
  { src: "images/minusthebear-0342.jpg" },
  { src: "images/minusthebear-0392.jpg" },
  { src: "images/minusthebear-0426.jpg" },
  { src: "images/nicoleatkins-9248.jpg" },
  { src: "images/nicoleatkins-9414.jpg" },
  { src: "images/nicoleatkins-9541.jpg" },
  { src: "images/nicoleatkins-9615.jpg" },
  { src: "images/orion-3027.jpg" },
  { src: "images/orion-3042.jpg" },
  { src: "images/orion-3049.jpg" },
  { src: "images/restorations-9795-2.jpg" },
  { src: "images/som-3036.jpg" },
  { src: "images/theburningparis-2663.jpg" },
  { src: "images/thewholefam-3018.jpg" },
  { src: "images/ThursdayCrowdHOB-KimberlyMaroon-1.jpg" },
  { src: "images/Avail-KimberlyMaroon-2.jpg" },
  { src: "images/Avail-KimberlyMaroon-3.jpg" },
  { src: "images/Avail-KimberlyMaroon-5.jpg" },
  { src: "images/TheChariotSOR-KimberlyMaroon-1.jpg" },
   { src: "images/TheChariotSOR-KimberlyMaroon-3.jpg" },
  { src: "images/TheChariotSOR-KimberlyMaroon-4.jpg" },
  { src: "images/PolarBearClub-KimberlyMaroon-1.jpg" }
  
];

// ── INIT ──────────────────────────────────────────────────────
let lbIndex = 0;
PHOTOS.sort(() => Math.random() - 0.5);
renderMasonry();

// ── MASONRY ───────────────────────────────────────────────────
function renderMasonry() {
  const container = document.getElementById('masonry');
  container.innerHTML = PHOTOS.map((p, i) => `
    <div class="masonry-item" onclick="openLightbox(${i})">
      <img src="${p.src}" alt="" loading="lazy" />
    </div>`).join('');

  // IntersectionObserver for fade-in on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target.querySelector('img');
        if (img) {
          if (img.complete) {
            img.classList.add('loaded');
          } else {
            img.onload = () => img.classList.add('loaded');
          }
        }
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '100px' });

  document.querySelectorAll('.masonry-item').forEach(item => observer.observe(item));
}

// ── LIGHTBOX ──────────────────────────────────────────────────
function openLightbox(i) {
  lbIndex = i;
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
  updateLightbox();
  renderStrip();
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

function navigate(dir) {
  lbIndex = (lbIndex + dir + PHOTOS.length) % PHOTOS.length;
  updateLightbox();
  syncStrip();
}

async function updateLightbox() {
  const p = PHOTOS[lbIndex];
  const img = document.getElementById('lb-img');
  img.classList.remove('loaded');
  img.src = p.src;
  img.onload = async () => {
    img.classList.add('loaded');
    try {
      const fullUrl = new URL(img.src, window.location.href).href;
      const exif = await exifr.parse(fullUrl, true);
      const title = (exif?.title?.value || exif?.ObjectName || '—').replace(/&amp;/g, '&');
      const caption = exif?.Caption || exif?.ImageDescription || '';
      const rawDate = exif?.DateTimeOriginal;
      const date = rawDate
        ? rawDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
        : '';
      document.getElementById('lb-title').textContent = title;
      document.getElementById('lb-sub').textContent = [caption, date].filter(Boolean).join('  ·  ') || '—';
    } catch {
      document.getElementById('lb-title').textContent = '—';
      document.getElementById('lb-sub').textContent = '—';
    }
  };
  document.getElementById('lb-counter').textContent = `${lbIndex + 1} / ${PHOTOS.length}`;
}

function renderStrip() {
  document.getElementById('lb-strip').innerHTML = PHOTOS.map((p, i) => `
    <img class="lb-strip-item${i === lbIndex ? ' active' : ''}"
      src="${p.src}" onclick="lbIndex=${i};updateLightbox();syncStrip()"
      loading="lazy" alt="" />`).join('');
}

function syncStrip() {
  document.querySelectorAll('.lb-strip-item').forEach((el, i) => el.classList.toggle('active', i === lbIndex));
  const a = document.querySelector('.lb-strip-item.active');
  if (a) a.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
}

// ── INFO OVERLAY ──────────────────────────────────────────────
function openInfo() {
  document.getElementById('info-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeInfo() {
  document.getElementById('info-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

// ── MOBILE MENU ───────────────────────────────────────────────
function toggleMenu() {
  document.getElementById('mobile-menu').classList.toggle('open');
  document.body.style.overflow =
    document.getElementById('mobile-menu').classList.contains('open') ? 'hidden' : '';
}
function closeMenu() {
  document.getElementById('mobile-menu').classList.remove('open');
  document.body.style.overflow = '';
}

// ── KEYBOARD ──────────────────────────────────────────────────
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeMenu(); closeInfo(); closeLightbox(); }
  if (document.getElementById('lightbox').classList.contains('open')) {
    if (e.key === 'ArrowLeft') navigate(-1);
    if (e.key === 'ArrowRight') navigate(1);
  }
});

// ── SCROLL TO TOP ─────────────────────────────────────────────
window.addEventListener('scroll', () => {
  document.getElementById('scroll-top').classList.toggle('visible', window.scrollY > 400);
});

// ── IMAGE PROTECTION ──────────────────────────────────────────
document.addEventListener('contextmenu', e => { if (e.target.tagName === 'IMG') e.preventDefault(); });
document.addEventListener('dragstart', e => { if (e.target.tagName === 'IMG') e.preventDefault(); });
document.addEventListener('touchstart', e => {
  if (e.target.tagName === 'IMG') e.target.style.webkitUserSelect = 'none';
}, { passive: true });
