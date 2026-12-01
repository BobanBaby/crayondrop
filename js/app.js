/**
 * ============================================================================
 * SHARED INTERACTIVITY: i18n (EN/ES), Currency (USD/INR), Validation & Funnel
 * ============================================================================
 */

(function () {
  const I18N = {
    en: {
      navFree: "Free Pack",
      navShop: "Shop All",
      navBundle: "Mega Bundle",
      eyebrowHome: "✨ Screen-Free Fun for Ages 3–6",
      heroTitle: "Get 10 Free Printable Worksheets for Ages 3–6",
      bullet1: "Develop Handwriting & Scissor Skills",
      bullet2: "Learn Numbers, Colors, Shapes",
      namePlaceholder: "What's your name?",
      emailPlaceholder: "Enter your email address",
      sendFreeBtn: "Send me free worksheets",
      consentPrefix: "By clicking the button, you agree to our ",
      privacyLink: "Privacy and Data Processing Policy",
      browseCatalog: "Browse all printable packs →",
      tenPages: "pages",
      chipPdf: "Instant PDF",
      chipSize: "A4 & US Letter",
      chipPrint: "Print Unlimited",
      stepsTitle: "Print & Play in 3 Easy Steps",
      step1Title: "Grab Your Pack",
      step1Desc: "Start with 10 free sample worksheets or pick a themed activity pack for ages 3–6.",
      step2Title: "Instant Inbox Delivery",
      step2Desc: "Receive high-resolution PDF files in seconds—no shipping delays or waiting.",
      step3Title: "Print Anytime",
      step3Desc: "Print at home as many times as you like for quiet mornings, travel, or homeschooling.",
      catalogEyebrow: "Instant PDF Downloads • A4 & US Letter",
      catalogTitle: "Printable Activity Packs",
      catalogSubtitle: "Screen-free learning games, crafts, and early math packs designed for curious kids ages 3–6.",
      filterAll: "All",
      filter34: "Ages 3–4",
      filter46: "Ages 4–6",
      filterMath: "Math & Logic",
      filterCrafts: "Science & Crafts",
      bundleRibbon: "Best Value • Save 35%",
      bundleCta: "Get All 6 Packs Bundle",
      digitalDownload: "Digital Download",
      learnMore: "Learn more",
      freeBannerText: "Want to try before buying? Grab 10 free printable worksheets!",
      freeBannerCta: "Get Free Pack",
      backToCatalog: "← All Printable Packs",
      forYouIf: "This pack is for you if...",
      whatsInside: "What's Inside?",
      samplePreviews: "Sample Pages Inside",
      parentReviews: "What Parents Say",
      faqTitle: "Quick Questions",
      faqQ1: "What paper sizes are included?",
      faqA1: "Every pack includes print-ready PDFs formatted for both A4 (India/Europe) and US Letter paper.",
      faqQ2: "How do I receive my printables?",
      faqA2: "Immediately after checkout you get an instant download link plus a backup copy sent to your email.",
      faqQ3: "Can I print the pages multiple times?",
      faqA3: "Yes! Print as many copies as you need for your home, siblings, or personal classroom.",
      bonusTitle: "Bonus for you!",
      checkoutTitle: "Get My Printables",
      totalLabel: "Total",
      purchaseBtn: "Purchase",
      footerPrivacy: "Privacy and Data Processing Policy",
      errName: "Please enter your name.",
      errEmail: "Please enter a valid email address.",
      offerProgress: "Almost complete",
      offerIncludes: "It includes:",
      offerDecline: "No thanks. Just send me 10 free printable worksheets",
      successTitleFree: "Your 10 Free Worksheets Are Ready!",
      successTitlePaid: "Thank You! Your Printables Are Ready!",
      successSubtitle: "We've also sent a copy to your email:",
      downloadBtn: "Download Printable PDF Now",
      followUs: "Follow us for daily play ideas & new printables:"
    },
    es: {
      navFree: "Pack Gratis",
      navShop: "Ver Todo",
      navBundle: "Mega Bundle",
      eyebrowHome: "✨ Diversión Sin Pantallas (Edades 3–6)",
      heroTitle: "Obtén 10 Hojas Imprimibles Gratis para Edades 3–6",
      bullet1: "Desarrolla la Escritura y el Uso de Tijeras",
      bullet2: "Aprende Números, Colores y Formas",
      namePlaceholder: "¿Cómo te llamas?",
      emailPlaceholder: "Tu correo electrónico",
      sendFreeBtn: "Enviarme hojas gratis",
      consentPrefix: "Al hacer clic, aceptas nuestra ",
      privacyLink: "Política de Privacidad y Datos",
      browseCatalog: "Ver todos los packs imprimibles →",
      tenPages: "páginas",
      chipPdf: "PDF al Instante",
      chipSize: "A4 y Carta",
      chipPrint: "Impresión Ilimitada",
      stepsTitle: "Imprime y Juega en 3 Pasos",
      step1Title: "Elige tu Pack",
      step1Desc: "Empieza con 10 hojas gratis o elige un pack temático para edades 3–6.",
      step2Title: "Entrega Inmediata",
      step2Desc: "Recibe archivos PDF de alta calidad en segundos, sin esperas ni envíos.",
      step3Title: "Imprime Cuando Quieras",
      step3Desc: "Imprime en casa todas las veces que quieras para tardes tranquilas o viajes.",
      catalogEyebrow: "Descargas PDF al Instante • A4 y Carta",
      catalogTitle: "Packs de Actividades Imprimibles",
      catalogSubtitle: "Juegos educativos sin pantallas, manualidades y matemáticas para niños de 3–6 años.",
      filterAll: "Todos",
      filter34: "Edades 3–4",
      filter46: "Edades 4–6",
      filterMath: "Mates y Lógica",
      filterCrafts: "Ciencia y Arte",
      bundleRibbon: "Mejor Valor • Ahorra 35%",
      bundleCta: "Obtener los 6 Packs",
      digitalDownload: "Descarga Digital",
      learnMore: "Ver más",
      freeBannerText: "¿Quieres probar antes? ¡Descarga 10 hojas imprimibles gratis!",
      freeBannerCta: "Pack Gratis",
      backToCatalog: "← Todos los Packs",
      forYouIf: "Este pack es para ti si...",
      whatsInside: "¿Qué incluye?",
      samplePreviews: "Páginas de Muestra",
      parentReviews: "Opiniones de Familias",
      faqTitle: "Preguntas Frecuentes",
      faqQ1: "¿Qué tamaños de papel incluye?",
      faqA1: "Cada pack incluye PDFs listos para imprimir en tamaño A4 y Carta (US Letter).",
      faqQ2: "¿Cómo recibo mis imprimibles?",
      faqA2: "Justo al finalizar obtienes el enlace de descarga instantánea y una copia en tu correo.",
      faqQ3: "¿Puedo imprimir las páginas varias veces?",
      faqA3: "¡Sí! Imprime todas las copias que necesites para tu casa o tus hijos.",
      bonusTitle: "¡Bono para ti!",
      checkoutTitle: "Obtener Mis Imprimibles",
      totalLabel: "Total",
      purchaseBtn: "Comprar",
      footerPrivacy: "Política de Privacidad y Tratamiento de Datos",
      errName: "Por favor escribe tu nombre.",
      errEmail: "Por favor escribe un correo válido.",
      offerProgress: "Casi listo",
      offerIncludes: "Incluye:",
      offerDecline: "No gracias, solo envíame las 10 hojas imprimibles gratis",
      successTitleFree: "¡Tus 10 Hojas Gratis Están Listas!",
      successTitlePaid: "¡Gracias! Tus Imprimibles Están Listos!",
      successSubtitle: "También enviamos una copia a tu correo:",
      downloadBtn: "Descargar PDF Imprimible Ahora",
      followUs: "Síguenos para más ideas y nuevos imprimibles:"
    }
  };

  window.getLang = function () {
    return localStorage.getItem("tr_lang") || "en";
  };

  window.getCurrency = function () {
    return localStorage.getItem("tr_currency") || "INR";
  };

  window.formatPrice = function (priceObj) {
    const cur = window.getCurrency();
    const val = priceObj[cur] ?? priceObj.USD;
    if (cur === "INR") {
      return "₹" + Number(val).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
    return "$" + Number(val).toFixed(2);
  };

  window.t = function (key) {
    const lang = window.getLang();
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  };

  window.setLang = function (lang) {
    localStorage.setItem("tr_lang", lang);
    applyTranslations();
    if (typeof window.onStoreStateChange === "function") {
      window.onStoreStateChange();
    }
  };

  window.setCurrency = function (cur) {
    localStorage.setItem("tr_currency", cur);
    updateFloatingControls();
    if (typeof window.onStoreStateChange === "function") {
      window.onStoreStateChange();
    }
  };

  function updateFloatingControls() {
    const lang = window.getLang();
    const cur = window.getCurrency();
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.langBtn === lang);
    });
    document.querySelectorAll("[data-cur-btn]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.curBtn === cur);
    });
  }

  window.applyTranslations = function () {
    updateFloatingControls();
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = window.t(key);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", window.t(key));
    });
  };

  window.renderFloatingControls = function () {
    // Controls are now rendered inside the sticky navbar
  };

  window.renderNavbar = function () {
    if (document.querySelector(".site-nav")) return;
    const path = window.location.pathname;
    const nav = document.createElement("header");
    nav.className = "site-nav";
    nav.innerHTML = `
      <div class="site-nav__inner">
        <a href="index.html" class="nav-brand">
          <img src="assets/papernest-logo.svg" alt="PaperNest" class="nav-brand__logo" />
          <span class="nav-brand__name">PaperNest</span>
        </a>
        <nav class="nav-links" aria-label="Main navigation">
          <a href="index.html" data-i18n="navFree" class="${path.endsWith("index.html") || path === "/" ? "active" : ""}">Free Pack</a>
          <a href="products.html" data-i18n="navShop" class="${path.endsWith("products.html") ? "active" : ""}">Shop All</a>
          <a href="product.html?id=complete-bundle" data-i18n="navBundle" class="${window.location.search.includes("complete-bundle") ? "active" : ""}">Mega Bundle</a>
        </nav>
        <div class="nav-controls">
          <div class="pill-toggle" aria-label="Currency switcher">
            <button type="button" data-cur-btn="INR">₹</button>
            <button type="button" data-cur-btn="USD">$</button>
          </div>
          <div class="pill-toggle" aria-label="Language switcher">
            <button type="button" data-lang-btn="en">EN</button>
            <button type="button" data-lang-btn="es">ES</button>
          </div>
        </div>
      </div>
    `;
    document.body.prepend(nav);
    nav.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => window.setLang(btn.dataset.langBtn));
    });
    nav.querySelectorAll("[data-cur-btn]").forEach((btn) => {
      btn.addEventListener("click", () => window.setCurrency(btn.dataset.curBtn));
    });
  };

  window.renderFooter = function () {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    const cfg = window.STORE_CONFIG;
    footer.className = "site-footer";
    footer.innerHTML = `
      <span>${cfg.brandName} © ${cfg.copyrightYear}</span>
      <a href="privacy-policy.html" data-i18n="footerPrivacy">${window.t("footerPrivacy")}</a>
    `;
  };

  window.validateCheckoutForm = function (nameInput, emailInput, nameErr, emailErr) {
    let ok = true;
    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nameVal) {
      nameInput.classList.add("invalid");
      if (nameErr) nameErr.classList.add("visible");
      ok = false;
    } else {
      nameInput.classList.remove("invalid");
      if (nameErr) nameErr.classList.remove("visible");
    }

    if (!emailRegex.test(emailVal)) {
      emailInput.classList.add("invalid");
      if (emailErr) emailErr.classList.add("visible");
      ok = false;
    } else {
      emailInput.classList.remove("invalid");
      if (emailErr) emailErr.classList.remove("visible");
    }
    return ok;
  };

  document.addEventListener("DOMContentLoaded", () => {
    window.renderNavbar();
    window.renderFooter();
    window.applyTranslations();
  });
})();
