// Configuration centrale — Cap Canin
// Modifiez vos liens d'affiliation 1TPE ici une seule fois :
// chaque page du site sera mise à jour automatiquement avec le tag de suivi (&tk=).

window.CAP_CANIN_CONFIG = {
  brand: "Cap Canin",
  domain: "https://cap-canin.pages.dev", // Remplacez par votre domaine personnalisé si besoin
  contactEmail: "contact@cap-canin.example", // Remplacez par votre vrai e-mail

  // Liens d'affiliation 1TPE (base se terminant par &tk=)
  links: {
    methode15: "https://1tpe.net/go.php?dat=ZHptYW4wNS5uZW9haWQuMw==&tk=",
    proprete: "https://1tpe.net/go.php?dat=ZHptYW4wNS5ib25jaGllbi4x&tk=",
    lecons7: "https://1tpe.net/go.php?dat=ZHptYW4wNS5ib25jaGllbi4y&tk=",
    aboiements: "https://1tpe.net/go.php?dat=ZHptYW4wNS5ib25jaGllbi41&tk=",
    // Remplacez cette ligne par votre lien de paiement vendeur 1TPE dès la validation du produit
    vendeur30j: "https://cap-canin.pages.dev/offre-30-jours.html#prix"
  },

  products: {
    methode15: {
      title: "Dressez Votre Chien en 15 Minutes par jour",
      price: "33 €",
      badge: "N°1 recommandé",
      summary: "Guide complet de 340+ pages pour éduquer son chien ou chiot facilement, par courtes séances quotidiennes."
    },
    proprete: {
      title: "Apprenez la Propreté à Votre Chiot ou Chien !",
      price: "27 €",
      badge: "Spécial Propreté",
      summary: "Méthode pas-à-pas simple et bienveillante pour éliminer les accidents à la maison (satisfait ou remboursé)."
    },
    lecons7: {
      title: "Les 7 Leçons Essentielles Pour Dresser Votre Chien",
      price: "27 €",
      badge: "Laisse & Rappel",
      summary: "7 leçons concrètes pour le rappel, la marche en laisse sans tirer et l'obéissance au quotidien."
    },
    aboiements: {
      title: "La Méthode \"STOP Aux Aboiements !\" (+ 3 Bonus)",
      price: "27 €",
      badge: "Spécial Aboiements",
      summary: "Programme ciblé pour comprendre et réduire les aboiements excessifs à la maison comme en absence."
    }
  }
};
