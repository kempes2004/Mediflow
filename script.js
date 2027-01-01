// Dictionnaire de traductions
const translations = {
    fr: {
        welcome: "Bienvenue sur MEDIFLOW",
        subtitle: "La plateforme médicale indépendante pour hôpitaux, cliniques et fournisseurs agréés.",
        btnRegister: "Inscrire mon établissement",
        btnLogin: "Se connecter",
        footer: "Tous droits réservés.",
        langButton: "EN"
    },
    en: {
        welcome: "Welcome to MEDIFLOW",
        subtitle: "The independent medical platform for hospitals, clinics, and approved suppliers.",
        btnRegister: "Register my facility",
        btnLogin: "Log in",
        footer: "All rights reserved.",
        langButton: "FR"
    }
};

let currentLang = 'fr'; // Langue par défaut

// Fonction pour mettre à jour les textes
function updateLanguage() {
    const t = translations[currentLang];
    
    document.getElementById('welcome-text').textContent = t.welcome;
    document.getElementById('subtitle-text').textContent = t.subtitle;
    document.getElementById('btn-register').textContent = t.btnRegister;
    document.getElementById('btn-login').textContent = t.btnLogin;
    document.getElementById('footer-text').textContent = t.footer;
    document.getElementById('lang-toggle').textContent = t.langButton;
    
    // Met à jour la langue déclarée dans le HTML
    document.documentElement.lang = currentLang;
}

// Quand on clique sur le bouton de langue, on inverse la langue
document.getElementById('lang-toggle').addEventListener('click', () => {
    currentLang = currentLang === 'fr' ? 'en' : 'fr';
    updateLanguage();
});

// Lance la fonction au chargement de la page
updateLanguage();
