// Mode sombre : le choix enregistré d'abord, sinon le réglage de l'appareil
const racine = document.documentElement;
let choix = null;
try {
  choix = localStorage.getItem("theme");
} catch {
  // Stockage bloqué : on suit l'appareil
}
const sombre = choix ? choix === "sombre" : matchMedia("(prefers-color-scheme: dark)").matches;
racine.classList.toggle("sombre", sombre);

document.addEventListener("DOMContentLoaded", () => {
  const bouton = document.getElementById("theme");
  bouton.setAttribute("aria-pressed", sombre);
  bouton.addEventListener("click", () => {
    const actif = racine.classList.toggle("sombre");
    bouton.setAttribute("aria-pressed", actif);
    try {
      localStorage.setItem("theme", actif ? "sombre" : "clair");
    } catch {
      // Le choix vaut au moins pour cette visite
    }
  });
});
