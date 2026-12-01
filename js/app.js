/**
 * ============================================================================
 * SHARED INTERACTIVITY: i18n (EN/ES), Currency (USD/INR), Validation & Funnel
 * ============================================================================
 */

(function () {
  const I18N = {
    en: {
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
      digitalDownload: "Digital Download",
      learnMore: "Learn more",
      freeBannerText: "Want to try before buying? Grab 10 free printable worksheets!",
      freeBannerCta: "Get Free Pack",
      backToCatalog: "← All Printable Packs",
      forYouIf: "This pack is for you if...",
      whatsInside: "What's Inside?",
      samplePreviews: "Sample Pages Inside",
      parentReviews: "What Parents Say",
      bonusTitle: "Bonus for you!",
      checkoutTitle: "Get My Printables",
      totalLabel: "Total",
      purchaseBtn: "Purchase",
      footerPrivacy: "Privacy and Data Processing Policy",
      errName: "Please enter your name.",
      errEmail: "Please enter a valid email address.",
      offerUrgency: "WAIT! Special 1-Hour Offer — 30% OFF ends in ",
      offerHeadline: "Get Our Complete 146-Page Play & Learn Mega Pack for 30% OFF!",
      offerYesBtn: "Yes! Add 146-Page Pack to My Order",
      offerDecline: "No thanks, just send my 10 free worksheets",
      successTitleFree: "Your 10 Free Worksheets Are Ready!",
      successTitlePaid: "Thank You! Your Printables Are Ready!",
      successSubtitle: "We've also sent a copy to your email:",
      downloadBtn: "Download Printable PDF Now",
      followUs: "Follow us for daily play ideas & new printables:"
    },
    es: {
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
      digitalDownload: "Descarga Digital",
      learnMore: "Ver más",
      freeBannerText: "¿Quieres probar antes? ¡Descarga 10 hojas imprimibles gratis!",
      freeBannerCta: "Pack Gratis",
      backToCatalog: "← Todos los Packs",
      forYouIf: "Este pack es para ti si...",
      whatsInside: "¿Qué incluye?",
      samplePreviews: "Páginas de Muestra",
      parentReviews: "Opiniones de Familias",
      bonusTitle: "¡Bono para ti!",
      checkoutTitle: "Obtener Mis Imprimibles",
      totalLabel: "Total",
      purchaseBtn: "Comprar",
      footerPrivacy: "Política de Privacidad y Tratamiento de Datos",
      errName: "Por favor escribe tu nombre.",
      errEmail: "Por favor escribe un correo válido.",
      offerUrgency: "¡ESPERA! Oferta especial de 1 hora — 30% DTO termina en ",
      offerHeadline: "¡Llévate nuestro Mega Pack de 146 Páginas con 30% de Descuento!",
      offerYesBtn: "¡Sí! Añadir el Pack de 146 Páginas",
      offerDecline: "No gracias, solo envíame las 10 hojas gratis",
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
          <a href="index.html" class="${path.endsWith("index.html") || path === "/" ? "active" : ""}">Free Pack</a>
          <a href="products.html" class="${path.endsWith("products.html") ? "active" : ""}">Shop All</a>
          <a href="product.html?id=complete-bundle" class="${window.location.search.includes("complete-bundle") ? "active" : ""}">Mega Bundle</a>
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
