(function () {
  const cfg = window.CAP_CANIN_CONFIG || { links: {}, products: {} };

  // Injection automatique des liens d'affiliation 1TPE avec suivi sub-ID (&tk=)
  const pageKey = document.body.getAttribute("data-page") || "site";
  document.querySelectorAll("[data-aff]").forEach(function (el) {
    const key = el.getAttribute("data-aff");
    const slot = el.getAttribute("data-slot") || "cta";
    const base = cfg.links[key];
    if (!base) return;
    const tk = encodeURIComponent("cc_" + pageKey + "_" + slot);
    el.setAttribute("href", base + tk);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "nofollow sponsored noopener");
  });

  // Menu mobile
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      const open = nav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Accordéon FAQ
  document.querySelectorAll(".faq-item").forEach(function (item) {
    const btn = item.querySelector(".faq-q");
    const icon = item.querySelector(".faq-icon");
    if (!btn) return;
    btn.addEventListener("click", function () {
      const isOpen = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      if (icon) icon.textContent = isOpen ? "−" : "+";
    });
  });

  // Diagnostic rapide sur la page d'accueil
  const diagButtons = document.querySelectorAll(".diag-btn");
  const diagResult = document.getElementById("diag-result");
  const diagTitle = document.getElementById("diag-title");
  const diagDesc = document.getElementById("diag-desc");
  const diagLink = document.getElementById("diag-link");
  const diagGuide = document.getElementById("diag-guide");

  const diagMap = {
    proprete: {
      key: "proprete",
      guide: "proprete-chiot.html",
      guideLabel: "Lire le guide Propreté"
    },
    laisse: {
      key: "lecons7",
      guide: "laisse-rappel.html",
      guideLabel: "Lire le guide Laisse & Rappel"
    },
    aboiements: {
      key: "aboiements",
      guide: "aboiements.html",
      guideLabel: "Lire le guide Aboiements"
    },
    complet: {
      key: "methode15",
      guide: "methode-15-minutes.html",
      guideLabel: "Lire notre avis complet"
    }
  };

  if (diagButtons.length && diagResult) {
    diagButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        diagButtons.forEach(function (b) { b.classList.remove("selected"); });
        btn.classList.add("selected");
        const choice = btn.getAttribute("data-diag");
        const info = diagMap[choice];
        if (!info) return;
        const prod = cfg.products[info.key];
        const base = cfg.links[info.key];
        diagTitle.textContent = prod.title + " (" + prod.price + ")";
        diagDesc.textContent = prod.summary;
        diagLink.setAttribute("href", base + encodeURIComponent("cc_home_diag_" + choice));
        diagLink.setAttribute("target", "_blank");
        diagLink.setAttribute("rel", "nofollow sponsored noopener");
        diagGuide.setAttribute("href", info.guide);
        diagGuide.textContent = info.guideLabel;
        diagResult.classList.add("visible");
      });
    });
  }
})();
