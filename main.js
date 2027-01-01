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

  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  ecrire(document.querySelector(".metier"));
  poser(document.querySelector(".tuiles"));
});

// Le métier s'écrit lettre par lettre, une seule fois
async function ecrire(ligne) {
  const pause = (ms) => new Promise((suite) => setTimeout(suite, ms));
  const complet = document.createElement("span");
  complet.className = "complet";
  complet.textContent = ligne.textContent;
  const frappe = document.createElement("span");
  frappe.className = "frappe";
  frappe.setAttribute("aria-hidden", "true");
  ligne.replaceChildren(complet, frappe);

  const debut = "Développeur ";
  const fins = ["web", "full-stack", "web full-stack"];
  await pause(400);
  for (const lettre of debut) {
    frappe.textContent += lettre;
    await pause(60);
  }
  for (const fin of fins) {
    for (const lettre of fin) {
      frappe.textContent += lettre;
      await pause(60);
    }
    if (fin === fins.at(-1)) break;
    await pause(700);
    while (frappe.textContent.length > debut.length) {
      frappe.textContent = frappe.textContent.slice(0, -1);
      await pause(35);
    }
  }
}

// Les tuiles attendent d'être à l'écran pour se poser
function poser(tuiles) {
  [...tuiles.children].forEach((tuile, rang) => tuile.style.setProperty("--rang", rang));
  tuiles.classList.add("attente");
  new IntersectionObserver(
    ([entree], observateur) => {
      if (!entree.isIntersecting) return;
      tuiles.classList.replace("attente", "pose");
      observateur.disconnect();
    },
    { rootMargin: "0px 0px -15% 0px" }
  ).observe(tuiles);
}
