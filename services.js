  const slides = document.querySelectorAll(".hero-slideshow img");
  const langPopup = document.getElementById('languagePopup');
  const langMenu = document.getElementById('langMenu');
  let current = 0;

  function showNextSlide() {
    slides[current].classList.remove("active");
    current = (current + 1) % slides.length;
    slides[current].classList.add("active");
  }

  setInterval(showNextSlide, 4000); // Change every 4 seconds
  
const translations = {
  en: {
    home: "Home",
    about: "About",
    services: "Services",
    contact: "Contact",
    services_title: "Services, We Offer you ",
    services_subtitle: "Our Professional Logistics Services is Reliable, on-time, and tailored transport solutions across Africa and beyond.",
    custom: "Customs Clearance",
    custom_p: "We act on behalf of importers and exporters when clearing goods through customs, saving our clients the mounting work involved.",
    button: "Request Service",
    import: "Import Clearance",
    import_para: "Our experienced team will walk you through every step of the import process, from customs clearance to regulatory compliance.",
    export: "Export Clearance",
    export_para: "We ensure that export customs clearance processes are conducted seamlessly with customs authorities before cargo departure.",
    air: "Air Freight",
    air_para: "Our experienced airfreight experts ensure fast and reliable solutions in every circumstance.",
    maritime: "Ocean Freight",
    maritime_para: "Access the world's largest shipping service platform for your specific ocean freight requirements.",
    road: "Road Transportation",
    road_para: "Reliable ground transport solutions across East Africa with real-time tracking and secure delivery.",
    warehouse: "Warehousing",
    warehouse_para: "Complete warehouse services including receiving, storage, packing, tracking, and shipping your products.",
    document: "Documentation",
    document_para: "Automated documentation processes for efficient handling of all paperwork and regulatory requirements.",
    advice: "Advice & Management",
    choose: "Choose Any Service",
    choose_para: "You Can Choose Any Service",
    advice_para: "Expert guidance on all import and export related issues, including turnover tax returns and compliance.",
    ready: "Ready to Move Forward",
    hero_cta: "Request a Service",
    hero_ctaa: "Contact Us",
    company_name: "Omega Logistics Ltd",
    footer_p: "Professional logistics company connecting businesses across East Africa and beyond.",
    quick: "Quick Links",
    last_footer: "© 2025 Omega Logistics Ltd. All Rights Reserved.",
    last_footerp: "Website Designed & Developed by Cyusa Chris",
    book: "Book Shipping Online",
    name: "Names",
    company: "Company(Optional)",
    pickup: "Pickup Location",
    delivery: "Delivery Location",
    cargo: "Cargo type & size",
    email: "Email",
    tel: "Tel",
    message: "Message",
    submit: "Submit",

  },
  fr: {
  
    hero_cta: "Demander un service",
    hero_ctaa: "Contactez-nous",
    services_title: "Services que nous vous proposons",
    services_subtitle: "Nos services de logistique professionnelle offrent des solutions de transport fiables, ponctuelles et sur mesure à travers l'Afrique et au-delà.",
    custom_p: "Nous agissons pour le compte des importateurs et des exportateurs lors du dédouanement des marchandises, épargnant ainsi à nos clients le travail considérable que cela implique.",
    button: "Demander un service",
    import: "Dédouanement à l'importation",
    import_para: "Notre équipe expérimentée vous accompagnera à chaque étape du processus d'importation, du dédouanement à la conformité réglementaire.",
    export: "Autorisation d'exportation",
    export_para: "Nous veillons à ce que les procédures de dédouanement à l'exportation se déroulent sans accroc avec les autorités douanières avant le départ des marchandises.",
    air_para: "Nos experts chevronnés en fret aérien garantissent des solutions rapides et fiables en toutes circonstances.",
    maritime_para: "Accédez à la plus grande plateforme de services maritimes au monde pour vos besoins spécifiques en matière de fret maritime.",
    road: "Transport routier",
    road_para: "Solutions de transport terrestre fiables à travers l'Afrique de l'Est avec suivi en temps réel et livraison sécurisée.",
    warehouse_para: "Services d'entreposage complets incluant la réception, le stockage, l'emballage, le suivi et l'expédition de vos produits.",
    document: "Documentation",
    document_para: "Processus de documentation automatisés pour une gestion efficace de tous les documents et exigences réglementaires.",
    advice: "Conseil & Gestion",
    advice_para: "Expert guidance on all import and export related issues, including turnover tax returns and compliance.",
    ready: "Prêt à avancer",
    ready_p: "Laissez-nous prendre en charge vos besoins logistiques avec précision et soin.",
    company_name: "Omega Logistique Ltée",
    footer_p: "Entreprise de logistique professionnelle reliant les entreprises à travers l'Afrique de l'Est et au-delà.",
    home: "Page d'accueil",
    about: "À propos",
    ready: "Prêt à avancer",
    ready_para: "Laissez-nous prendre en charge vos besoins logistiques avec précision et soin.",
    custom: "Dédouanement",
    air: "Fret aérien",
    warehouse: "Entreposage",
    maritime: "Fret maritime",
    about_span: "Omega Logistique",
    Choose: "Choisissez n'importe quel service",
    choose_para: "Vous pouvez choisir n'importe quel service",
    services: "Services",
    contact: "Contact",
    quick: "Liens rapides",
    custom_para: "Couverture nationale, suivi GPS, dédouanement rapide, envois assurés",
    custom_title: "Livraison de marchandises longue distance sûre et efficace avec suivi.",
    custom_title: "",
    last_footer: "© 2025 Omega Logistics Ltd. Tous droits réservés.",
    last_footerp: "Site Web conçu et développé par Cyusa Chris",
    book: "Réservez votre expédition en ligne",
    name: "Noms",
    company: "Société (facultatif)",
    pickup: "Lieu de ramassage",
    delivery: "Lieu de livraison",
    cargo: "Type et taille de la cargaison",
    email: "E-mail",
    tel: "Tel",
    message: "Message",
    submit: "Soumettre",
  


  },
  rw: {
    home: "Ahabanza",
    about: "Ibyerecyeye twe",
    services: "Serivisi",
    contact: "Twandicyire",
    services_title: "Serivisi Tuguha ",
    services_subtitle: "Serivisi zacu z’umwuga zo gutwara abantu ni serivisi zizewe, zitangwa ku gihe, kandi zijyanye n’ubwikorezi muri Afurika no hanze yayo.",
    custom: "Gasutamo",
    custom_p: "Dukorera mu izina ry'abatumiza ibicuruzwa mu mahanga n'abohereza ibicuruzwa mu mahanga iyo dukoresheje gasutamo, ibyo bikaba birengera abakiriya bacu akazi ko gushyiraho ibicuruzwa.",
    button: "Saba Serivisi",
    import: "Gutumiza Ibicuruzwa Mu Mahanga",
    import_para: "Itsinda ryacu ry’inararibonye rizagufasha muri buri ntambwe yo gutumiza ibicuruzwa mu mahanga, kuva ku kwemererwa ibicuruzwa bya gasutamo kugeza ku kubahiriza amategeko.",
    export: "Kohereza Ibicuruzwa Mu Mahanga",
    export_para: "Turareba neza ko ibikorwa byo kohereza ibicuruzwa mu mahanga bikorwa neza n'inzego zishinzwe gasutamo mbere yuko ibicuruzwa bihaguruka.",
    air: "Ubwikorezi bwo mu cyirere",
    air_para: "Impuguke zacu z’inararibonye mu gutwara ibintu mu ndege zitanga ibisubizo byihuse kandi byizewe muri buri kibazo.",
    maritime: "Ubwikorezi bwo mu Nyanja",
    maritime_para: "Jya kuri urubuga runini ku isi rwa serivisi zo gutwara ibintu mu mazi kugira ngo umenye ibyo ukeneye mu gutwara ibintu mu mazi.",
    road: "Ubwikorezi bwo mu muhanda",
    road_para: "Uburyo bwizewe bwo gutwara abantu n'ibintu ku butaka muri Afurika y'Iburasirazuba hamwe no gukurikirana mu buryo bufatika no gutanga serivisi mu buryo bwizewe.",
    warehouse: "Ububiko",
    warehouse_para: "Serivisi zuzuye zo kubika ibicuruzwa birimo kwakira, kubika, gupakira, gukurikirana no kohereza ibicuruzwa byawe.",
    document: "Inyandiko",
    document_para: "Uburyo bwo kwandika inyandiko bwikora kugira ngo habeho uburyo bwiza bwo gucunga impapuro zose n'ibisabwa n'amategeko.",
    advice: "Inama & Ubuyobozi",
    advice_para: "Ubuyobozi bw'inzobere ku bibazo byose bifitanye isano n'ibitumizwa mu mahanga n'ibicuruzwa byoherezwa mu mahanga, harimo no gutanga imisoro ku bicuruzwa biva mu mahanga n'amategeko.",
    ready: "Ushaka Gukomeza?",
    hero_cta: "Saba Serivisi",
    hero_ctaa: "Twandicyire",
    services: "Serivisi",
    hero_ctaa: "Twandicyire",
    Choose: "Hitamo Serivisi",
    choose_para: "Wahitamo Serivisi Ushaka",
    company_name: "Omega Logistics Ltd",
    footer_p: "Isosiyete y'umwuga ihuza ubucuruzi hirya no hino muri Afurika y'Iburasirazuba n'ahandi.",
    quick: "Ihuza ryihuse",
    last_footer: "© 2025 Omega Logistics Ltd. Uburenganzira Bwose Bwateganijwe na",
    last_footerp: "Urubuga rwakozwe kandi rutunganywa na Cyusa Chris",
    book: "Saba Serivisi kuri Interineti",
    name: "Amazina Yawe",
    company: "ikigo (cyangwa si ngombwa)",
    pickup: "Aho Imizigo Ifatirwa",
    delivery: "Aho imizigo ijyezwa",
    cargo: "Ubwoko bw'imizigo n'ingano yayo",
    email: "Imeri yawe",
    tel: "Telefoni yawe",
    message: "Ubutumwa",
    submit: "Ohereza",
  },
  sw: {
    home: "Nyumbani",
    about: "Kuhusu",
    services: "Huduma",
    contact: "Wasiliana",
    services_title: "Huduma Tunazokupa",
    services_subtitle: "Huduma zetu za Kitaalamu za Usafirishaji ni za kuaminika, kwa wakati, na suluhisho za usafiri zilizoundwa mahususi kote Afrika na kwingineko.",
    custom: "Kibali cha Forodha",
    custom_p: "Tunatenda kwa niaba ya waagizaji na wauzaji bidhaa nje tunaposafirisha bidhaa kupitia forodha, na hivyo kuwaokoa wateja wetu kazi ya ufungaji inayohusika.",
    button: "Omba Huduma",
    import: "Kibali cha Kuingiza",
    import_para: "Timu yetu yenye uzoefu itakuongoza katika kila hatua ya mchakato wa uagizaji, kuanzia kibali cha forodha hadi kufuata sheria.",
    export: "Kibali cha Kusafirisha nje",
    export_para: "Tunahakikisha kwamba michakato ya uondoaji wa forodha nje ya nchi inafanywa kwa urahisi na mamlaka ya forodha kabla ya kuondoka kwa mizigo.",
    air: "Usafirishaji wa Anga",
    air_para: "Wataalamu wetu wenye uzoefu wa usafirishaji wa ndege huhakikisha suluhisho za haraka na za kuaminika katika kila hali.",
    maritime: "Usafirishaji wa Bahari",
    maritime_para: "Fikia jukwaa kubwa zaidi la huduma ya usafirishaji duniani kwa mahitaji yako maalum ya usafirishaji wa baharini.",
    road: "Usafiri wa Barabarani",
    road_para: "Suluhisho za usafiri wa ardhini zinazoaminika kote Afrika Mashariki kwa ufuatiliaji wa wakati halisi na uwasilishaji salama.",
    warehouse: "Ghala",
    warehouse_para: "Huduma kamili za ghala ikiwa ni pamoja na kupokea, kuhifadhi, kufungasha, kufuatilia, na kusafirisha bidhaa zako.",
    document: "Nyaraka",
    document_para: "Michakato ya kiotomatiki ya uandishi wa nyaraka kwa ajili ya utunzaji bora wa makaratasi yote na mahitaji ya udhibiti.",
    advice: "Ushauri na Usimamizi",
    Choose: "Chagua Huduma Yoyote",
    choose_para: "Unaweza Kuchagua Huduma Yoyote",
    advice_para: "Mwongozo wa kitaalamu kuhusu masuala yote yanayohusiana na uagizaji na usafirishaji, ikiwa ni pamoja na marejesho ya kodi ya mauzo na uzingatiaji wa sheria.",
    ready: "Uko Tayari Kusonga Mbele?",
    ready_para: "Turuhusu kushughulikia mahitaji yako ya vifaa kwa usahihi na uangalifu",
    hero_cta: "Omba Huduma",
    hero_ctaa: "Wasiliana Nasi",
    company_name: "Omega Logistics Ltd",
    footer_p: "Kampuni ya kitaalamu ya usafirishaji inayounganisha biashara kote Afrika Mashariki na kwingineko.",
    quick: "Viungo vya Haraka",
    last_footer: "© 2025 Omega Logistics Ltd. Haki Zote Zimehifadhiwa.",
    last_footerp: "Tovuti Imeundwa na Kutengenezwa na Cyusa Chris",
    book: "omba huduma mtandaoni",
    name: "Majina",
    company: "Kampuni (Si lazima)",
    pickup: "eneo la kuchukuliwa",
    delivery: "eneo la usafirishaji",
    cargo: "aina na ukubwa wa mizigo",
    email: "barua pepe",
    tel: "nambari ya simu",
    message: "ujumbe",
    submit: "wasilisha",

  },
};

function applyLanguage(lang){
  if(!translations[lang]) return;
  document.querySelectorAll('[data-lang]').forEach(el=>{
    const key = el.getAttribute('data-lang');
    if (translations[lang][key]) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = translations[lang][key];
      } else {
        el.innerText = translations[lang][key];
      }
    }
  });
}

function selectLanguage(lang){
  localStorage.setItem('omega_lang', lang);
  applyLanguage(lang);
  langMenu.style.display = 'none';
}

function toggleLangMenu(){
  langMenu.style.display = (langMenu.style.display === 'block') ? 'none' : 'block';
}

// On load
document.addEventListener('DOMContentLoaded', ()=>{
  const lang = localStorage.getItem('omega_lang') || 'en';
  applyLanguage(lang);
});

// Close menu when clicking outside
document.addEventListener('click', (e)=>{
  const btn = document.querySelector('.lang-btn');
  if (!langMenu.contains(e.target) && !btn.contains(e.target)) {
    langMenu.style.display = 'none';
  }
});
/* ================================
   FIREBASE INITIALIZATION
================================ */

/* ================================
   FIREBASE
================================ */
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBkDyxU2WAyy8mBuIH3RmzpnrNY7tea-NU",
  authDomain: "omega-logistics-bookings.firebaseapp.com",
  projectId: "omega-logistics-bookings",
  storageBucket: "omega-logistics-bookings.appspot.com",
  messagingSenderId: "289820952373",
  appId: "1:289820952373:web:a4e4eb5d4ae608835bee7c"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

/* ================================
   UTILITIES
================================ */
function generateTrackingID() {
  const year = new Date().getFullYear();
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `OMG-${year}-${rand}`;
}

/* ================================
   DOM ELEMENTS (DECLARE ONCE)
================================ */
const quoteModal = document.getElementById("quoteModal");
const quoteForm = document.getElementById("quoteForm");
const submitBookingBtn = document.getElementById("submitBookingBtn");
const trackingSuccess = document.getElementById("trackingSuccess");
const generatedTracking = document.getElementById("generatedTracking");
const closeQuoteBtn = document.getElementById("closeQuote");

const serviceModal = document.getElementById("serviceModal");
const modalIcon = document.getElementById("modal-icon");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const modalFeatures = document.getElementById("modal-features");
const closeServiceModal = serviceModal?.querySelector(".close-btn");
const requestBtn = document.getElementById("requestServiceBtn");

/* ================================
   BOOKING SUBMISSION
================================ */
submitBookingBtn.addEventListener("click", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const company = document.getElementById("company").value.trim();
  const pickup = document.getElementById("pickup").value.trim();
  const delivery = document.getElementById("delivery").value.trim();
  const cargo = document.getElementById("cargo").value.trim();
  const email = document.getElementById("email").value.trim();
  const tel = document.getElementById("tel").value.trim();
  const message = document.getElementById("statusMessage")?.value.trim() || "";

  if (!name || !pickup || !delivery || !cargo || !email || !tel) {
    alert("Please fill all required fields.");
    return;
  }

  const trackingID = generateTrackingID();

  try {
    await addDoc(collection(db, "bookings"), {
      trackingID,
      name,
      company,
      pickup,
      delivery,
      cargo,
      email,
      tel,
      message,
      status: "pending",
      createdAt: new Date().toISOString()
    });

    await addDoc(collection(db, "shipments"), {
      trackingID,
      status: "Order Received",
      location: pickup,
      history: [{
        status: "Order Received",
        location: pickup,
        time: new Date().toISOString()
      }],
      createdAt: new Date().toISOString()
    });

    quoteForm.style.display = "none";
    generatedTracking.textContent = trackingID;
    trackingSuccess.style.display = "block";
    quoteForm.reset();

  } catch (err) {
    console.error(err);
    alert("❌ Booking failed. Try again.");
  }
});

/* ================================
   MODAL CONTROLS
================================ */
closeQuoteBtn.addEventListener("click", () => {
  quoteModal.style.display = "none";
  trackingSuccess.style.display = "none";
  quoteForm.style.display = "block";
});

closeServiceModal?.addEventListener("click", () => {
  serviceModal.style.display = "none";
});

requestBtn?.addEventListener("click", () => {
  serviceModal.style.display = "none";
  quoteModal.style.display = "flex";
});


  

  const openBtn = document.getElementById("open-menu");
  const closeBtn = document.getElementById("close-menu");
  const sideMenu = document.getElementById("side-menu");

  openBtn.onclick = () => {
    sideMenu.style.left = "0"; // slide in
  };

  closeBtn.onclick = () => {
    sideMenu.style.left = "-250px"; // slide back
  };


const header = document.getElementById('header');
window.addEventListener('scroll', ()=> header.classList.toggle('scrolled', window.scrollY > 50));

// --- Modal Elements ---
const serviceModal = document.getElementById('serviceModal');
const quoteModal = document.getElementById('quoteModal');
const modalIcon = document.getElementById('modal-icon');
const modalTitle = document.getElementById('modal-title');
const modalDescription = document.getElementById('modal-description');
const modalFeatures = document.getElementById('modal-features');
const closeServiceModal = serviceModal.querySelector('.close-btn');
const closeQuoteModal = document.getElementById('closeQuote');
const requestBtn = document.getElementById('requestServiceBtn');
const quoteForm = document.getElementById('quoteForm');

// --- Service Data (icon included here) ---
const serviceData = {
  custom: {
    icon: '<i class="fas fa-file-invoice"></i>',
    title: "Customs Clearance",
    desc: "Safe, efficient long-distance cargo delivery with tracking.",
    features: ["Nationwide coverage", "GPS tracking", "Fast customs", "Insured shipments"]
  },
  import: {
    icon: '<i class="fas fa-file-import"></i>',
    title: "Import Clearance",
    desc: "Fast and secure air freight worldwide.",
    features: ["Global coverage", "Priority handling", "Real-time updates"]
  },
  export: {
    icon: '<i class="fas fa-file-export"></i>',
    title: "Export Clearance",
    desc: "Reliable sea freight for bulk shipments.",
    features: ["International routes", "Container tracking", "Customs assistance"]
  },
  air: {
    icon: '<i class="fas fa-plane"></i>',
    title: "Air Freight",
    desc: "Secure warehouse facilities for short/long-term storage.",
    features: ["Modern facilities", "24/7 security", "Short & long-term options"]
  },
  ocean: {
    icon: '<i class="fas fa-ship"></i>',
    title: "Ocean Freight",
    desc: "Professional management of premium properties.",
    features: ["Property management", "Maintenance", "Client support"]
  },
  road: {
    icon: '<i class="fas fa-truck"></i>',
    title: "Road Transportation",
    desc: "Fast door-to-door delivery within your city.",
    features: ["Same-day delivery", "Live updates", "Affordable rates"]
  },
  warehouse: {
    icon: '<i class="fas fa-warehouse"></i>',
    title: "Warehousing",
    desc: "Fast door-to-door delivery within your city.",
    features: ["Same-day delivery", "Live updates", "Affordable rates"]
  },
  document: {
    icon: '<i class="fas fa-clipboard-list"></i>',
    title: "Documentation",
    desc: "Fast door-to-door delivery within your city.",
    features: ["Same-day delivery", "Live updates", "Affordable rates"]
  },
  advice: {
    icon: '<i class="fas fa-users-cog"></i>',
    title: "Advice & Management",
    desc: "Fast door-to-door delivery within your city.",
    features: ["Same-day delivery", "Live updates", "Affordable rates"]
  }
};

// --- Open Service Modal ---
document.querySelectorAll('.freight-card .learn-more-btn').forEach(btn => {
  btn.addEventListener('click', e => {
    const card = e.target.closest('.freight-card');
    const key = card.dataset.service;
    const data = serviceData[key];
    if (!data) return;

    modalIcon.innerHTML = data.icon;
    modalTitle.textContent = data.title;
    modalDescription.textContent = data.desc;
    modalFeatures.innerHTML = data.features.map(f => `<li>${f}</li>`).join('');

    serviceModal.style.display = 'flex';
  });
});

// --- Open Quote Modal from Service Modal ---
requestBtn.addEventListener('click', () => {
  serviceModal.style.display = 'none'; // close service modal
  quoteModal.style.display = 'flex';
  // Optional: pre-fill the service name in form if you want
  quoteForm.querySelector('input[name="cargo-type"]').value = modalTitle.textContent;
});

// --- Close Modals ---
closeServiceModal.addEventListener('click', () => serviceModal.style.display = 'none');
closeQuoteModal.addEventListener('click', () => quoteModal.style.display = 'none');

// --- Close modals when clicking outside ---
window.addEventListener('click', e => {
  if (e.target === serviceModal) serviceModal.style.display = 'none';
  if (e.target === quoteModal) quoteModal.style.display = 'none';
});
