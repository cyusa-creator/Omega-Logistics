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
    about_title: "About, Omega Logistics",
    about_subtitlee: "With over 10 years of experience, Omega Logistics Ltd delivers trusted transport solutions.",
    story: "Our Story",
    story_title: "Founded over 10 years ago, Omega Logistics Ltd has grown from a small trucking service to one of the region’s most trusted logistics providers. Our dedication to safety, efficiency, and client satisfaction.",
    mission: "Our Mission & Vision",
    mission_title: "Our mission is to provide reliable and professional logistics solutions while fostering sustainable growth in our communities. Our vision is to be a leading service provider in professional transport logistics, recognized for quality and trust.",
    company: "Company Founded",
    company_t: "Started operations with 3 trucks and a small team, focusing on local transport services.",
    expand: "Expanded Fleet",
    expand_t: "Increased fleet to 10 trucks and started serving regional clients with advanced logistics solutions.",
    leader: "Trusted Leader",
    leader_t: "Today, Omega Logistics Ltd is a well-known brand in Professional logistics",
    team_title: "Meet, Our Dedicated Team",
    job_role: "CEO & Founder",
    job_rolep: "Leading the company with vision and dedication to excellence.",
    leader_pa: "Fiola founded Omega Logistics Ltd with a mission to redefine transport reliability and excellence in Africa.",
    operations: "Operations Manager",
    operations_title: "Ensuring smooth logistics and timely deliveries for all clients.",
    operations_pa: "John ensures smooth, coordinated logistics across the fleet, guaranteeing efficiency and customer satisfaction.",
    finance: "Finance Manager",
    finance_title: "Managing company finances and ensuring sustainable growth.",
    finance_pa: "Mark handles all company finances, ensuring growth, sustainability, and transparent accounting practices.",
    software: "Software Developer",
    software_title: "Managing company software and website and ensuring sustainable growth.",
    software_pa: "Cyusa manages Omega’s digital systems and website, building scalable tech solutions for the company.",
    ready: "Ready to Move Forward?",
    ready_p: "Let us handle your logistics needs with precision and care.",
    company_name: "Omega Logistics Ltd",
    footer_p: "Professional logistics company connecting businesses across East Africa and beyond.",
    custom: "Customs Clearance",
    air: "Air Freight",
    maritime: "Ocean Freight",
    warehouse: "Warehousing",
    last_footer: "© 2025  Omega Logistics Ltd. All Rights Reserved.",
    last_footerp: "Website Designed & Developed by Cyusa Chris",
    hero_subtitle: "With over 10 years of experience, Omega Logistics Ltd delivers trusted transport solutions across East Africa.",
    hero_cta: "Request Service",
    hero_ctaa: "Contact Us",
    home: "Home",
    about: "About",
    services: "Services",
    contact: "Contact",
  },
  fr: {
    about_title: "À propos Omega Logistique",
    about_subtitlee: "Forte de plus de 10 ans d'expérience, Omega Logistics Ltd propose des solutions de transport fiables.",
    hero_cta: "Demander un service",
    hero_ctaa: "Contactez-nous",
    story: "Notre histoire",
    story_title: "Fondée il y a plus de 10 ans, Omega Logistics Ltd est passée d'une petite entreprise de transport routier à l'un des prestataires logistiques les plus fiables de la région.",
    mission: "Notre mission & notre vision",
    mission_title: "Notre mission est de fournir des solutions logistiques fiables et professionnelles tout en favorisant une croissance durable au sein de nos communautés. Notre vision est d'être un prestataire de services de premier plan dans les secteurs du transport et de l'immobilier, reconnu pour sa qualité et sa fiabilité.",
    company: "Entreprise fondée",
    company_t: "Nous avons démarré nos activités avec 3 camions et une petite équipe, en nous concentrant sur les services de transport local.",
    expand: "Flotte élargie",
    expand_t: "Augmentation de la flotte à 10 camions et début des services aux clients régionaux avec des solutions logistiques avancées.",
    leader: "Leader de confiance",
    leader_t: "Aujourd'hui, Omega Logistics Ltd est une marque reconnue dans les secteurs de la logistique et de la gestion immobilière.",
    team_title: "Faites la connaissance de notre équipe dévouée",
    job_role: "PDG et fondateur",
    job_rolep: "Diriger l'entreprise avec vision et dévouement à l'excellence.",
    leader_pa: "Fiola a fondé Omega Logistics Ltd dans le but d'améliorer le transport fiable et efficace des personnes et des marchandises en Afrique.",
    operations: "Responsable des opérations",
    operations_title: "Garantir une logistique sans faille et des livraisons ponctuelles pour tous les clients.",
    operations_pa: "John assure une logistique fluide et coordonnée pour l'ensemble de la flotte, garantissant ainsi l'efficacité et la satisfaction du client.",
    finance: "Gestionnaire financier",
    finance_title: "Gérer les finances de l'entreprise et assurer une croissance durable.",
    finance_pa: "Mark gère toutes les finances de l'entreprise, assurant sa croissance, sa pérennité et des pratiques comptables transparentes.",
    software: "Développeur de logiciels",
    software_title: "Gestion des logiciels et du site web de l'entreprise et garantie d'une croissance durable.",
    software_pa: "Cyusa gère les systèmes numériques et le site web d'Omega, en développant des solutions technologiques évolutives pour l'entreprise.",
    leader_pa: "Fiola a fondé Omega Logistics Ltd avec pour mission de redéfinir la fiabilité et l'excellence du transport en Afrique.",
    operations_pa: "John assure une logistique fluide et coordonnée pour l'ensemble de la flotte, garantissant ainsi l'efficacité et la satisfaction du client.",
    finance_pa: "Mark gère toutes les finances de l'entreprise, assurant sa croissance, sa pérennité et des pratiques comptables transparentes.",
    software_pa: "Cyusa gère les systèmes numériques et le site web d'Omega, en développant des solutions technologiques évolutives pour l'entreprise.",
    ready: "Prêt à avancer",
    ready_p: "Laissez-nous prendre en charge vos besoins logistiques avec précision et soin.",
    company_name: "Omega Logistique Ltée",
    footer_p: "Entreprise de logistique professionnelle reliant les entreprises à travers l'Afrique de l'Est et au-delà.",
    home: "Page d'accueil",
    about: "À propos",
    custom: "Dédouanement",
    air: "Fret aérien",
    warehouse: "Entreposage",
    maritime: "Fret maritime",
    about_span: "Omega Logistique",
    services: "Services",
    contact: "Contact",
    quick: "Liens Rapides",
    last_footer: "© 2025 Omega Logistics Ltd. Tous droits réservés.",
    last_footerp: "Site Web conçu et développé par Cyusa Chris",

  },
  rw: {
    about_title: "Ku bijyanye na Omega Logistics",
    about_subtitlee: "Ifite uburambe bw'imyaka irenga 10, Omega Logistics Ltd itanga serivisi zizerwa zo gutwara abantu.",
    story: "Inkuru yacu",
    story_title: "Omega Logistics Ltd, yashinzwe mu myaka irenga 10 ishize, yavuye kuri serivisi nto yo gutwara amakamyo ikagera kuri imwe mu zitanga serivisi z’ubwikorezi zizewe cyane muri ako karere. Ubwitange bwacu ku mutekano no gukora neza.",
    mission: "Intego n'Icyerekezo Cyacu",
    mission_title: "Intego yacu ni ugutanga ibisubizo byizewe kandi by’umwuga ku bijyanye n’ibikoresho mu gihe duteza imbere iterambere rirambye mu baturage bacu. Intego yacu ni ukuba umutanga serivisi mwiza mu bijyanye no gutwara abantu n’ibintu ndetse no mu mutungo utimukanwa, uzwiho ireme n’icyizere.",
    company: "Isosiyete yashinzwe",
    company_t: "Batangiye imirimo yabo n'amakamyo atatu n'itsinda rito, bibanda kuri serivisi zo gutwara abantu mu gace.",
    expand: "Kwagura Imirimo",
    expand_t: "Yongereye amakamyo agera ku 10 kandi atangira gukorera abakiriya bo mu karere ibikoresho bigezweho byo gutwara abantu.",
    leader: "Umuyobozi Wizewe",
    leader_t: "Muri iki gihe, Omega Logistics Ltd ni ikirango kizwi cyane mu bijyanye n'ibijyanye n'ubwikorezi n'imicungire y'umutungo.",
    team_title: "Itsinda ryacu ryihariye",
    job_role: "Umuyobozi Mukuru akaba n'uwashinze",
    job_rolep: "Kuyobora ikigo mu cyerekezo n'ubwitange mu gukora neza.",
    leader_pa: "Fiola yashinze Omega Logistics Ltd ifite intego yo kuvugurura uburyo bwo gutwara abantu n'ibintu bwizewe kandi bunoze muri Afurika.",
    operations: "Umuyobozi ushinzwe ibikorwa",
    operations_title: "Gutanga serivisi nziza no kugeza ibicuruzwa ku bakiriya bose ku gihe.",
    operations_pa: "John agenzura ko ibikoresho byose bikorwa neza kandi bihujwe, ashimangira imikorere myiza n'ibyishimo by'abakiriya.",
    finance: "Umuyobozi w'Imari",
    finance_title: "Gucunga imari y'ikigo no kwemeza iterambere rirambye.",
    finance_pa: "Mark acunga imari yose y'ikigo, aharanira iterambere, uburambe, n'imikorere y'ibaruramari isobanutse.",
    software: "Umuhanga mu by'ikoranabuhanga",
    software_title: "Gucunga porogaramu za mudasobwa n'urubuga rwa interineti by'ikigo no kwemeza iterambere rirambye.",
    software_pa: "Cyusa acunga sisitemu za Omega zo gukoresha ikoranabuhanga n'urubuga, yubaka ibisubizo by'ikoranabuhanga byagutse kuri iyo sosiyete.",
    ready: "Ushaka Gukomeza?",
    ready_p: "Reka dukemure ibyo ukeneye mu bijyanye n'ibikoresho mu buryo bunonosoye kandi bwitondewe.",
    company_name: "Omega Logistics Ltd",
    footer_p: "Isosiyete y'umwuga ihuza ubucuruzi hirya no hino muri Afurika y'Iburasirazuba n'ahandi.",
    custom: "Gasutamo",
    air: "Ubwikorezi bwo mu cyirere",
    maritime: "Ubwikorezi bwo mu nyanja",
    warehouse: "Ububiko",
    last_footer: "© 2025 Omega Logistics Ltd. Uburenganzira Bwose Bwateganijwe na",
    last_footerp: "Urubuga rwakozwe kandi rutunganywa na Cyusa Chris",
    hero_subtitle: "Ifite uburambe bw'imyaka irenga 10, Omega Logistics Ltd itanga serivisi z’ubwikorezi zizewe muri Afurika y’Iburasirazuba.",
    hero_cta: "Saba Serivisi",
    hero_ctaa: "Twandicyire",
    home: "Ahabanza",
    about: "Ibyerecyeye twe",
    services: "Serivisi",
    contact: "Twandicyire",
    quick: "Ihuza Ryihuse",
    
  },
  sw: {
    about_title: "Kuhusu, Omega Logistics",
    about_subtitlee: "Kwa uzoefu wa zaidi ya miaka 10, Omega Logistics Ltd hutoa suluhisho za usafiri zinazoaminika.",
    story: "Hadithi Yetu",
    story_title: "Ilianzishwa zaidi ya miaka 10 iliyopita, Omega Logistics Ltd imekua kutoka huduma ndogo ya usafirishaji hadi kuwa mmoja wa watoa huduma wanaoaminika zaidi wa vifaa katika eneo hilo. Kujitolea kwetu kwa usalama, ufanisi, na kuridhika kwa wateja.",
    mission: "Dhamira na Maono Yetu",
    mission_title: "Dhamira yetu ni kutoa suluhisho za vifaa vya kuaminika na kitaalamu huku tukikuza ukuaji endelevu katika jamii zetu. Maono yetu ni kuwa mtoa huduma anayeongoza katika vifaa vya usafiri wa kitaalamu, anayetambuliwa kwa ubora na uaminifu.",
    company: "Kampuni Ilianzishwa",
    company_t: "Walianza shughuli zao na malori 3 na timu ndogo, wakizingatia huduma za usafiri wa ndani.",
    expand: "Meli Iliyopanuliwa",
    expand_t: "Kuongeza idadi ya magari hadi malori 10 na kuanza kuwahudumia wateja wa kikanda kwa kutumia suluhisho za hali ya juu za usafirishaji.",
    leader: "Kiongozi Anayeaminika",
    leader_t: "Leo, Omega Logistics Ltd ni chapa inayojulikana katika vifaa vya kitaalamu vya usafirishaji",
    team_title: "Kutana, Timu Yetu Iliyojitolea",
    job_role: "Mkurugenzi Mtendaji na Mwanzilishi",
    job_rolep: "Kuongoza kampuni kwa maono na kujitolea kwa ubora.",
    leader_pa: "Fiola ilianzisha Omega Logistics Ltd ikiwa na dhamira ya kufafanua upya uaminifu na ubora wa usafiri barani Afrika.",
    operations: "Meneja wa Uendeshaji",
    operations_title: "Kuhakikisha usafirishaji mzuri na usafirishaji kwa wakati unaofaa kwa wateja wote.",
    operations_pa: "John anahakikisha usafirishaji laini na ulioratibiwa katika meli zote, akihakikisha ufanisi na kuridhika kwa wateja.",
    finance: "Meneja wa Fedha",
    finance_title: "Kusimamia fedha za kampuni na kuhakikisha ukuaji endelevu.",
    finance_pa: "Mark anashughulikia fedha zote za kampuni, akihakikisha ukuaji, uendelevu, na uwazi katika uhasibu.",
    software: "Msanidi Programu wa Tovuti",
    software_title: "Kusimamia programu na tovuti ya kampuni na kuhakikisha ukuaji endelevu.",
    software_pa: "Cyusa anasimamia mifumo ya kidijitali na tovuti ya Omega, akijenga suluhisho za kiteknolojia zinazoweza kupanuliwa kwa kampuni.",
    ready: "Uko Tayari Kusonga Mbele?",
    ready_p: "Turuhusu kushughulikia mahitaji yako ya vifaa kwa usahihi na uangalifu.",
    company_name: "Omega Logistics Ltd",
    footer_p: "Kampuni ya kitaalamu ya usafirishaji inayounganisha biashara kote Afrika Mashariki na kwingineko.",
    custom: "kibali cha forodha",
    air: "Usafirishaji wa Anga",
    maritime: "Usafirishaji wa Bahari",
    warehouse: "Ghala",
    last_footer: "© 2025  Omega Logistics Ltd. Haki Zote Zimehifadhiwa.",
    last_footerp: "Tovuti Imeundwa na Kutengenezwa na Cyusa Chris",
    hero_subtitle: "Kwa uzoefu wa zaidi ya miaka 10, Omega Logistics Ltd hutoa suluhisho za usafiri zinazoaminika kote Afrika Mashariki.",
    hero_cta: "Omba Huduma",
    hero_ctaa: "Wasiliana Nasi",
    home: "Nyumbani",
    about: "Kuhusu",
    services: "Huduma",
    contact: "Wasiliana",
  },
};

// ---------- Language logic ----------
  const langPopup = document.getElementById('languagePopup');
  const saved = localStorage.getItem('omega_lang');

  function applyLanguage(lang){
    if(!translations[lang]) return;
    document.querySelectorAll('[data-lang]').forEach(el=>{
      const key = el.getAttribute('data-lang');
      if(translations[lang][key]) el.innerText = translations[lang][key];
    });
  }

  // Called from header language menu
  function selectLanguage(lang){
    localStorage.setItem('omega_lang', lang);
    applyLanguage(lang);
    document.getElementById('langMenu').style.display = 'none';
  }

  // Called from initial popup
  function chooseLanguage(lang){
    localStorage.setItem('omega_lang', lang);
    applyLanguage(lang);
    hideLanguagePopup();
  }

  function hideLanguagePopup(){
    langPopup.style.display = 'none';
  }

  function toggleLangMenu(){
    const m = document.getElementById('langMenu');
    m.style.display = (m.style.display === 'block') ? 'none' : 'block';
  }

  // On load: apply saved language and hide popup if chosen
  document.addEventListener('DOMContentLoaded', ()=>{
    const lang = localStorage.getItem('omega_lang') || 'en';
    applyLanguage(lang);

    // Show popup if not chosen before
    if(!localStorage.getItem('omega_lang')){
      langPopup.style.display = 'flex';
    } else {
      langPopup.style.display = 'none';
    }
  });
    // Close language menu when clicking outside
  document.addEventListener('click',(e)=>{
    const langMenu = document.getElementById('langMenu');
    const btn = document.querySelector('.lang-btn');
    if(!langMenu.contains(e.target) && !btn.contains(e.target)) langMenu.style.display='none';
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


    // Header background on scroll
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
      if(window.scrollY > 50) header.classList.add('scrolled');
      else header.classList.remove('scrolled');
    });

    function openModal(id) {
  const modal = document.getElementById(id);
  modal.style.display = "flex";
}

function closeModal(id) {
  const modal = document.getElementById(id);
  modal.style.display = "none";
}

// Close if clicking outside the modal box
window.onclick = function(event) {
  document.querySelectorAll('.modal').forEach(modal => {
    if (event.target === modal) {
      modal.style.display = "none";
    }
  });
}
