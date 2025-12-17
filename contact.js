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
    touch: "Get in Touch With Us",
    contact_para: "We’re here to help with your logistics. Reach out anytime!",
    contact_subtitle: "Contact Information",
    contact_paragraph: "Feel free to reach out to us through any of the following methods.",
    company_name: "Omega Logistics Ltd",
    address_p: "Our Address",
    call_us: "Call Us",
    email_lan: "Email",
    send_message: "Send a Message",
    your_message: "Your Message",
    footer_p: "Professional logistics company connecting businesses across East Africa and beyond.",
    home: "Home",
    about: "About",
    quick: "Quick Links",
    custom: "Customs Clearance",
    air: "Air Freight",
    warehouse: "Warehousing",
    maritime: "Ocean Freight",
    about_span: "Omega Logistics Ltd",
    services: "Services",
    contact: "Contact",
    last_footer: "© 2025 Omega Logistics Ltd. All Rights Reserved.",
    last_footerp: "Website Designed & Developed by Cyusa Chris",

  },

  fr: {
    touch: "Montez Contactez-nous",
    contact_para: "Nous sommes là pour vous aider avec vos besoins en logistique et en immobilier. N'hésitez pas à nous contacter !",
    contact_subtitle: "Coordonnées",
    contact_paragraph: "N'hésitez pas à nous contacter par l'une des méthodes suivantes.",
    company_name: "Omega Logistique Ltée",
    address_p: "Notre adresse",
    call_us: "Appelez-nous",
    email_lan: "E-mail",
    send_message: "Envoyez-nous un message",
    your_message: "votre message",
    footer_p: "Entreprise de logistique professionnelle reliant les entreprises à travers l'Afrique de l'Est et au-delà.",
    home: "Page d'accueil",
    about: "À propos",
    quick: "liens rapides",
    custom: "Dédouanement",
    air: "Fret aérien",
    warehouse: "Entreposage",
    maritime: "Fret maritime",
    about_span: "Omega Logistique",
    services: "Services",
    contact: "Contact",
    last_footer: "© 2025 Omega Logistics Ltd. Tous droits réservés.",
    last_footerp: "Site Web conçu et développé par Cyusa Chris",
  },
  rw: {
    touch: "Twandicyire",
    contact_para: "Turi hano kugufasha mu bijyanye n'ibikoresho byawe. Twandikire igihe icyo ari cyo cyose!",
    contact_subtitle: "Amakuru yo guhamagara",
    contact_paragraph: "Udusabe kutwandikira ukoresheje ubwo buryo bukurikira.",
    company_name: "Omega Logistics Ltd",
    address_p: "Aderesi yacu",
    call_us: "Mwaduhamagara",
    email_lan: "Imeri",
    send_message: "Twoherereze ubutumwa",
    your_message: "ubutumwa bwawe",
    footer_p: "Isosiyete y'umwuga ihuza ubucuruzi hirya no hino muri Afurika y'Iburasirazuba n'ahandi.",
    home: "Ahabanza",
    about: "Ibyerecyeye twe",
    quick: "Ihuza Ryihuse",
    custom: "Gasutamo",
    air: "Ubwikorezi bwo mu cyirere",
    warehouse: "Ububiko",
    maritime: "Ubwikorezi bwo mu nyanja",
    about_span: "Omega Logistics Ltd",
    services: "Serivisi",
    contact: "Twandicyire",
    last_footer: "© 2025 Omega Logistics Ltd. Uburenganzira Bwose Bwateganijwe na",
    last_footerp: "Urubuga rwakozwe kandi rutunganywa na Cyusa Chris",
    },
  sw: {
    touch: "Wasiliana Nasi",
    contact_para: "Tuko hapa kukusaidia na vifaa vyako. Wasiliana nasi wakati wowote!",
    contact_subtitle: "Taarifa za Mawasiliano",
    contact_paragraph: "Jisikie huru kuwasiliana nasi kupitia njia yoyote kati ya zifuatazo.",
    company_name: "Omega Logistics Ltd",
    address_p: "Anwani Yetu",
    call_us: "Tupigie Simu",
    email_lan: "Barua pepe",
    send_message: "Tuma Ujumbe",
    your_message: "Ujumbe Wako",
    footer_p: "Kampuni ya kitaalamu ya usafirishaji inayounganisha biashara kote Afrika Mashariki na kwingineko.",
    home: "Nyumbani",
    about: "kuhusu",
    quick: "Viungo vya Haraka",
    custom: "Kibali cha Forodha",
    air: "Usafirishaji wa Anga",
    warehouse: "Ghala",
    maritime: "Usafirishaji wa Bahari",
    about_span: "Omega Logistics Ltd",
    services: "Huduma",
    contact: "Wasiliana",
    last_footer: "© 2025 Omega Logistics Ltd. Haki Zote Zimehifadhiwa.",
   last_footerp: "Tovuti Imeundwa na Kutengenezwa na Cyusa Chris",

  },

}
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


    fetch("https://ipapi.co/json/")
  .then(res => res.json())
  .then(data => {
    document.getElementById("userCountry").value = data.country_name;
  })
  .catch(err => console.log("Location fetch failed", err));

        // Smooth scroll
    document.querySelectorAll('nav a').forEach(link => {
      link.addEventListener('click', (e) => {
        e;
        document.querySelector(link.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
      });
    });

    // Header background on scroll
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
      if(window.scrollY > 50) header.classList.add('scrolled');
      else header.classList.remove('scrolled');
    });

        (function() {
    emailjs.init("Bc9Pk3GQOmk8XQtqg"); // Replace with your EmailJS public key
    })();

    document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    emailjs.sendForm("service_672kjt2", "template_uxjczbc", this, "Bc9Pk3GQOmk8XQtqg")

    .then(() => {
      document.getElementById("statusMessage").textContent = "✅ Message sent successfully!";
      this.reset();
    }, (error) => {
      document.getElementById("statusMessage").textContent = "❌ Failed to send message. Please try again.";
      console.error("EmailJS error:", error);
    });
});

