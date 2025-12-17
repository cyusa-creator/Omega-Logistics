  const slides = document.querySelectorAll(".hero-slideshow img");
  let current = 0;

  function showNextSlide() {
    slides[current].classList.remove("active");
    current = (current + 1) % slides.length;
    slides[current].classList.add("active");
  }

  setInterval(showNextSlide, 4000); // Change every 4 seconds
  
    const translations = {
      en: {
        hero_title: "Reliable Logistics Across Africa",
        home: "Home",
        about: "About",
        services: "Services",
        contact: "Contact",
        hero_subtitle: "With over 10 years of experience, Omega Logistics Ltd delivers trusted transport solutions across East Africa.",
        hero_cta: "Request Service",
        hero_ctaa: "Contact Us",
        about_subtitle: "Dynamic, Effective, Efficient.",
        about_t: "Leading the way in East African Logistics",
        about_te: "Whether you're looking to relocate household goods across the seas, OMEGA Logistics has the capability, expertise, and experience to make it happen.",
        about_tex: "Established in 2013, we are one of the leading national clearing and forwarding companies delivering cost-effective solutions throughout the East African Community.",
        about_text: "We keep ahead of the game by constantly innovating our offerings. Our tried and proven multimodal transportation routes ensure international reach whatever your cargo and timeframe.",
        years: "Years Experience",
        shipment: "Shipments Delivered",
        client: "Client Satisfaction",
        support: "Support Available",
        services_title: "Services We Offer you",
        service_subtitle: "Comprehensive logistics solutions tailored to your needs",
        custom: "Customs Clearance",
        custom_p: "We act on behalf of importers and exporters when clearing goods through customs, saving our clients the mounting work involved.",
        import: "Import Clearance",
        import_p: "Our experienced team will walk you through every step of the import process, from customs clearance to regulatory compliance.",
        export: "Export Clearance",
        export_p: "We ensure that export customs clearance processes are conducted seamlessly with customs authorities before cargo departure.",
        air: "Air Freight",
        air_text: "Our experienced airfreight experts ensure fast and reliable solutions in every circumstance.",
        maritime: "Ocean Freight",
        maritime_text: "Access the world's largest shipping service platform for your specific ocean freight requirements.",
        road: "Road Transportation",
        road_p: "Reliable ground transport solutions across East Africa with real-time tracking and secure delivery.",
        warehouse: "Warehousing",
        warehouse_p: "Complete warehouse services including receiving, storage, packing, tracking, and shipping your products.",
        document: "Documentation",
        document_p: "Automated documentation processes for efficient handling of all paperwork and regulatory requirements.",
        advice: "Advice & Management",
        advice_p: "Expert guidance on all import and export related issues, including turnover tax returns and compliance.",
        ready: "Ready to Move Forward",
        ready_p: "Let us handle your logistics needs with precision and care",
        company_name: "Omega Logistics Ltd",
        footer_p: "Professional logistics company connecting businesses across East Africa and beyond.",
        home: "Home",
        about: "About",
        services: "Services",
        contact: "Contact",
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

        // other sections here ...
      },
      fr: {
        hero_title: "Logistique Fiable a Travers l'Afrique",
        hero_subtitle: "Forte de plus de 10 ans d'expérience, Omega Logistics Ltd propose des solutions de transport fiables à travers l'Afrique de l'Est.",
        hero_cta: "Demander un service",
        hero_ctaa: "Contactez-nous",
        about_title: "A propos des Omega Logistique Ltd",
        about_subtitle: "Dynamique, Efficace, Perfomant.",
        about_t: "Leader en logistique en Afrique de l'Est",
        about_te: "Que vous souhaitiez déménager des biens ménagers dans la région ou déplacer une plateforme de forage offshore à travers les mers, OMEGA Logistics possède les capacités, l'expertise et l'expérience nécessaires pour y parvenir.",
        about_tex: "Fondée en 2013, notre entreprise est l'une des principales sociétés nationales de dédouanement et de transport de marchandises, offrant des solutions économiques dans toute la Communauté d'Afrique de l'Est.",
        about_text: "Nous gardons une longueur d'avance en innovant constamment nos offres. Nos itinéraires de transport multimodal éprouvés garantissent une couverture internationale, quels que soient votre chargement et vos délais.",
        years: "Années d'expérience",
        shipment: "Envois livrés",
        client: "Satisfaction des clients",
        support: "Assistance disponible",
        services_title: "Services que nous vous proposons",
        service_subtitle: "Des solutions logistiques complètes et adaptées à vos besoins",
        custom: "Dédouanement",
        custom_p: "Nous agissons pour le compte des importateurs et des exportateurs lors du dédouanement des marchandises, épargnant ainsi à nos clients le travail considérable que cela implique.",
        import: "Dédouanement à l'importation",
        import_p: "Notre équipe expérimentée vous accompagnera à chaque étape du processus d'importation, du dédouanement à la conformité réglementaire.",
        export: "Autorisation d'exportation",
        export_p: "Nous veillons à ce que les procédures de dédouanement à l'exportation se déroulent sans accroc avec les autorités douanières avant le départ des marchandises.",
        air: "Fret aérien",
        air_text: "Nos experts chevronnés en fret aérien garantissent des solutions rapides et fiables en toutes circonstances.",
        maritime: "Fret maritime",
        maritime_text: "Accédez à la plus grande plateforme de services maritimes au monde pour vos besoins spécifiques en matière de fret maritime.",
        road: "Transport routier",
        road_p: "Solutions de transport terrestre fiables à travers l'Afrique de l'Est avec suivi en temps réel et livraison sécurisée.",
        warehouse: "Entreposage",
        warehouse_p: "Services d'entreposage complets incluant la réception, le stockage, l'emballage, le suivi et l'expédition de vos produits.",
        document: "Documentation",
        document_p: "Processus de documentation automatisés pour une gestion efficace de tous les documents et exigences réglementaires.",
        advice: "Conseil & Gestion",
        advice_p: "Conseils d'experts sur toutes les questions liées à l'importation et à l'exportation, y compris les déclarations de taxe sur le chiffre d'affaires et la conformité.",
        ready: "Prêt à avancer",
        ready_p: "Laissez-nous prendre en charge vos besoins logistiques avec précision et soin.",
        company_name: "Omega Logistique Ltée",
        footer_p: "Entreprise de logistique professionnelle reliant les entreprises à travers l'Afrique de l'Est et au-delà.",
        home: "Page d'accueil",
        about: "À propos",
        services: "Services",
        contact: "Contact",
        quick: "Liens rapides",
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


        // other sections here ...
      },
      rw: {
        hero_title: "Ubwikorezi Bwizewe Muri Afurika",
        hero_subtitle: "Hamwe nuburambe bwimyaka 10 irenga, Omega Logistics Ltd itanga ibisubizo byizewe byo gutwara ibintu muri Afrika.",
        hero_cta: "Saba Serivisi",
        hero_ctaa: "Twandikire",
        about_title: "Ibyerecyeye Omega Logistics Ltd",
        about_subtitle: "Imbaraga, Ingirakamaro, Gukora neza.",
        about_t: "Turayoboye muri Logistics yo muri Afrika y'uburasirazuba",
        about_te: "Waba ushaka kwimura ibicuruzwa byawe mu karere kose cyangwa muri Afurika hose, OMEGA Logistics ifite ubushobozi, ubuhanga, nuburambe kugirango ibigufashemo.",
        about_tex: "Yashinzwe muri 2013, Turi mu ma sosiyete akomeye mu gutunganya no kohereza ibicuruzwa mu bihugu byo mu karere no muri afurika hose ku biciro bihendutse.",
        about_text: "Dukomeje kujya mbere mu guhanga udushya no gutanga servisi yizewe, Ibyo bigatuma abantu benshi bagera ku bintu byose ndetse n'imizigo yawe ikakugeraho mu gihe cyagenwe.",
        years: "Uburambe bwimyaka",
        shipment: "Ibyoherejwe",
        client: "Kunyurwa kw'abakiriya bacu",
        support: "Dukora amasaha yose kumunsi",
        services_title: "Serivisi Dutanga",
        service_subtitle: "Ibisubizo byuzuye by'ibikoresho bijyanye n'ibyo ukeneye",
        custom: "Gasutamo",
        custom_p: "Dukorera mu izina ry'abatumiza ibicuruzwa mu mahanga n'abohereza ibicuruzwa mu mahanga iyo dukoresheje gasutamo, ibyo bikaba birengera abakiriya bacu akazi ko gushyiraho ibicuruzwa.",
        import: "Gutumiza Ibicuruzwa mu mahanga",
        import_p: "Itsinda ryacu ry’inararibonye rizagufasha muri buri ntambwe yo gutumiza ibicuruzwa mu mahanga, kuva ku gutanga uburenganzira bwo gutumiza ibicuruzwa mu mahanga kugeza ku kubahiriza amategeko.",
        export: "kohereza ibicuruzwa hanze",
        export_p: "Turareba neza ko ibikorwa byo kohereza ibicuruzwa kuri gasutamo mu mahanga bikorwa neza n'inzego zishinzwe gasutamo mbere yuko ibicuruzwa bihaguruka.",
        air: "Ubwikorezi bwo mu kirere",
        air_text: "Impuguke zacu z’inararibonye mu gutwara ibintu mu ndege zitanga ibisubizo byihuse kandi byizewe muri buri kibazo.",
        maritime: "Ubwikorezi bwo mu nyanja",
        maritime_text: "Reba urubuga runini ku isi rwa serivisi zo gutwara ibintu mu mazi kugira ngo umenye ibyo ukeneye mu gutwara ibintu mu mazi.",
        road: "Ubwikorezi bwo mu muhanda",
        road_p: "Uburyo bwizewe bwo gutwara abantu n'ibintu ku butaka muri Afurika y'Iburasirazuba hamwe no gukurikirana mu buryo bufatika no gutanga serivisi mu buryo bwizewe.",
        warehouse: "Ububiko",
        warehouse_p: "Serivisi zuzuye zo kubika ibicuruzwa birimo kwakira, kubika, gupakira, gukurikirana no kohereza ibicuruzwa byawe.",
        document: "Inyandiko",
        document_p: "Uburyo bwo kwandika inyandiko bwikora kugira ngo habeho uburyo bwiza bwo gucunga impapuro zose n'ibisabwa n'amategeko.",
        advice: "Inama & Ubuyobozi",
        advice_p: "Ubuyobozi bw'inzobere ku bibazo byose bifitanye isano n'ibitumizwa mu mahanga n'ibicuruzwa byoherezwa mu mahanga, harimo no gutanga imisoro ku bicuruzwa biva mu mahanga n'amategeko.",
        ready: "Ushaka Gukomeza",
        ready_p: "Reka dukemure ibyo ukeneye mu bijyanye n'ibikoresho mu buryo bunonosoye kandi bwitondewe.",
        company_name: "Omega Logistics Ltd",
        footer_p: "Isosiyete y'umwuga ihuza ubucuruzi hirya no hino muri Afurika y'Iburasirazuba n'ahandi.",
        home: "Ahabanza",
        quick: "Ihuza ryihuse",
        about: "Ibyerecyeye twe",
        services: "Serivisi",
        contact: "Twandicyire",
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
        hero_title: "Usafirishaji Unaoaminika Kote Afrika",
        home: "Nyumbani",
        about: "Kuhusu",
        services: "Huduma",
        contact: "Wasiliana",
        hero_subtitle: "Kwa uzoefu wa zaidi ya miaka 10, Omega Logistics Ltd hutoa suluhisho za usafiri zinazoaminika kote Afrika Mashariki.",
        hero_cta: "Omba Huduma",
        hero_ctaa: "Wasiliana Nasi",
        about_subtitle: "Inabadilika, Ina ufanisi, na Inafaa.",
        about_t: "Kuongoza katika Usafirishaji wa Afrika Mashariki",
        about_te: "Iwe unatafuta kuhamisha bidhaa za nyumbani ng'ambo ya bahari, OMEGA Logistics ina uwezo, utaalamu, na uzoefu wa kufanikisha hilo.",
        about_tex: "Iliyoanzishwa mwaka wa 2013, sisi ni mojawapo ya kampuni zinazoongoza za kitaifa za uwasilishaji na uwasilishaji zinazotoa suluhisho zenye gharama nafuu katika Jumuiya ya Afrika Mashariki.",
        about_text: "Tunasonga mbele kwa kubuni bidhaa zetu kila mara. Njia zetu za usafiri wa aina nyingi zilizojaribiwa na kuthibitishwa zinahakikisha ufikiaji wa kimataifa bila kujali mzigo wako na muda uliopangwa.",
        years: "Uzoefu wa Miaka",
        shipment: "Usafirishaji Umewasilishwa",
        client: "Kuridhika kwa Mteja",
        support: "Usaidizi Unapatikana",
        services_title: "Huduma Tunazokupa",
        service_subtitle: "Suluhisho kamili za vifaa zinazolingana na mahitaji yako",
        custom: "Kibali cha Forodha",
        custom_p: "Tunatenda kwa niaba ya waagizaji na wauzaji bidhaa nje tunaposafirisha bidhaa kupitia forodha, na hivyo kuwaokoa wateja wetu kazi ya ufungaji inayohusika.",
        import: "Kibali cha Kuingiza",
        import_p: "Timu yetu yenye uzoefu itakuongoza katika kila hatua ya mchakato wa uagizaji, kuanzia kibali cha forodha hadi kufuata sheria.",
        export: "Kibali cha Kusafirisha Nje",
        export_p: "Tunahakikisha kwamba michakato ya uondoaji wa forodha nje ya nchi inafanywa kwa urahisi na mamlaka ya forodha kabla ya kuondoka kwa mizigo.",
        air: "Usafirishaji wa Anga",
        air_text: "Wataalamu wetu wenye uzoefu wa usafirishaji wa ndege huhakikisha suluhisho za haraka na za kuaminika katika kila hali.",
        maritime: "Usafirishaji wa Bahari",
        maritime_text: "Fikia jukwaa kubwa zaidi la huduma ya usafirishaji duniani kwa mahitaji yako maalum ya usafirishaji wa baharini.",
        road: "Usafiri wa Barabarani",
        road_p: "Suluhisho za usafiri wa ardhini zinazoaminika kote Afrika Mashariki kwa ufuatiliaji wa wakati halisi na uwasilishaji salama.",
        warehouse: "Ghala",
        warehouse_p: "Huduma kamili za ghala ikiwa ni pamoja na kupokea, kuhifadhi, kufungasha, kufuatilia, na kusafirisha bidhaa zako.",
        document: "Nyaraka",
        document_p: "Michakato ya kiotomatiki ya uandishi wa nyaraka kwa ajili ya utunzaji bora wa makaratasi yote na mahitaji ya udhibiti.",
        advice: "Ushauri na Usimamizi",
        advice_p: "Mwongozo wa kitaalamu kuhusu masuala yote yanayohusiana na uagizaji na usafirishaji, ikiwa ni pamoja na marejesho ya kodi ya mauzo na uzingatiaji wa sheria.",
        ready: "Uko Tayari Kusonga Mbele?",
        ready_p: "Turuhusu kushughulikia mahitaji yako ya vifaa kwa usahihi na uangalifu",
        company_name: "Omega Logistics Ltd",
        footer_p: "Kampuni ya kitaalamu ya usafirishaji inayounganisha biashara kote Afrika Mashariki na kwingineko.",
        home: "Nyumbani",
        about: "Kuhusu",
        services: "Huduma",
        contact: "Wasiliana",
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

        // other sections here ...
      },


    }


 
/* ========== LANGUAGE HANDLER (single, robust implementation) ========== */

// elements (may be null on some pages)
const langPopup = document.getElementById('languagePopup');
const langMenu = document.getElementById('langMenu'); // header small menu
const headerLangBtn = document.querySelector('.language-switcher .lang-btn'); // header language button (if present)

// translations object assumed to exist as `translations` in your page
// ---------- utility functions ----------
function applyLanguage(lang){
  if (!lang || !translations || !translations[lang]) return;
  document.querySelectorAll('[data-lang]').forEach(el=>{
    const key = el.getAttribute('data-lang');
    if (translations[lang][key] !== undefined) el.innerText = translations[lang][key];
  });
}

// Called from header language menu (keeps popup unaffected)
function selectLanguage(lang){
  try {
    localStorage.setItem('omega_lang', lang);
    applyLanguage(lang);
    // hide small header menu if open
    if (langMenu) langMenu.classList.remove('open');
    if (headerLangBtn) headerLangBtn.setAttribute('aria-expanded','false');
  } catch(e) { console.error(e); }
}

// Called from popup buttons (first time visit)
function chooseLanguage(lang){
  try {
    localStorage.setItem('omega_lang', lang);
    applyLanguage(lang);
    hideLanguagePopup();
  } catch(e) { console.error(e); }
}

function showLanguagePopup(){
  if (!langPopup) return;
  langPopup.classList.add('show');
}

function hideLanguagePopup(){
  if (!langPopup) return;
  langPopup.classList.remove('show');
  // ensure it's hidden from layout
  langPopup.style.display = 'none';
}

// header small menu toggle
function toggleLangMenu(){
  if (!langMenu) return;
  const isOpen = langMenu.classList.toggle('open');
  if (headerLangBtn) headerLangBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
}

// ---------- initialization (run once) ----------
document.addEventListener('DOMContentLoaded', () => {
  let saved = null;
  try { saved = localStorage.getItem('omega_lang'); } catch(e) { console.warn('localStorage not available'); }

  if (saved) {
    // Apply stored language immediately, DO NOT show popup
    applyLanguage(saved);
    if (langPopup) { langPopup.classList.remove('show'); langPopup.style.display = 'none'; }
  } else {
    // No saved language -> show popup (first visit only)
    // IMPORTANT: keep popup in DOM but hidden by default; now show it safely
    if (langPopup) showLanguagePopup();
  }

  // Accessibility: close popup if ESC pressed
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      // only hide popup if it's visible and user explicitly closes (you may choose to keep it)
      if (langPopup && langPopup.classList.contains('show')) {
        hideLanguagePopup();
      }
      if (langMenu && langMenu.classList.contains('open')) {
        langMenu.classList.remove('open');
      }
    }
  });
});

// ---------- global click handlers ----------
document.addEventListener('click', (e) => {
  const target = e.target;

  // Close header lang menu when clicking outside
  if (langMenu && headerLangBtn) {
    if (!langMenu.contains(target) && !headerLangBtn.contains(target)) {
      langMenu.classList.remove('open');
      headerLangBtn.setAttribute('aria-expanded','false');
    }
  }

  // In case language popup has its own close logic (e.g., clicking outside to dismiss),
  // you can choose to enable closing on outside click. Currently we keep popup until user chooses.
});

// Expose functions to global scope so inline onclick attributes keep working
window.selectLanguage = selectLanguage;
window.chooseLanguage = chooseLanguage;
window.toggleLangMenu = toggleLangMenu;
window.showLanguagePopup = showLanguagePopup;
window.hideLanguagePopup = hideLanguagePopup;






    // Mobile Menu Toggle
    const openBtn = document.getElementById("open-menu");
  const closeBtn = document.getElementById("close-menu");
  const sideMenu = document.getElementById("side-menu");

  openBtn.onclick = () => {
    sideMenu.style.left = "0"; // slide in
  };

  closeBtn.onclick = () => {
    sideMenu.style.left = "-250px"; // slide back
  };
    // Header scroll effect
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });

    // Modal functionality
    const quoteModal = document.getElementById('quoteModal');
    const visitModal = document.getElementById('visitModal');
    const closeQuote = document.getElementById('closeQuote');
    const closeVisit = document.getElementById('closeVisit');

    // Close modal functions
    closeQuote.addEventListener('click', () => {
      quoteModal.classList.remove('active');
    });

    closeVisit.addEventListener('click', () => {
      visitModal.classList.remove('active');
    });

    // Close modals when clicking outside
    window.addEventListener('click', (e) => {
      if (e.target === quoteModal) {
        quoteModal.classList.remove('active');
      }
      if (e.target === visitModal) {
        visitModal.classList.remove('active');
      }
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });

    // Form submission (prevent default for demo)
    document.querySelectorAll('form').forEach(form => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Form submitted! In production, this would send your request.');
        form.reset();
        quoteModal.classList.remove('active');
        visitModal.classList.remove('active');
      });
    });

    // Animate elements on scroll
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, observerOptions);

    // Observe service cards
    document.querySelectorAll('.service-card').forEach((card, index) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(30px)';
      card.style.transition = `all 0.6s ease ${index * 0.1}s`;
      observer.observe(card);
    });

    // Observe stat items
    document.querySelectorAll('.stat-item').forEach((stat, index) => {
      stat.style.opacity = '0';
      stat.style.transform = 'translateY(30px)';
      stat.style.transition = `all 0.6s ease ${index * 0.1}s`;
      observer.observe(stat);
    });

