// URL relatives : le navigateur appelle le même serveur que celui
// (Nginx), qui fait suivre /api/ vers le back-end.
const valeur = document.getElementById("valeur");
const backend = document.getElementById("backend");
const erreur = document.getElementById("erreur");

function afficher(donnees) {
  valeur.textContent = donnees.valeur;
  backend.textContent = donnees.backend;
  erreur.hidden = true;
}

async function appeler(url, methode) {
  try {
    const r = await fetch(url, { method: methode });
    if (!r.ok) throw new Error("HTTP " + r.status);
    afficher(await r.json());
  } catch (e) {
    erreur.hidden = false;
  }
}

document.getElementById("plus").addEventListener("click", () =>
  appeler("/api/compteur", "POST"));
document.getElementById("raz").addEventListener("click", () =>
  appeler("/api/compteur/raz", "POST"));

// Rafraîchissement toutes les 2 secondes
appeler("/api/compteur", "GET");
setInterval(() => appeler("/api/compteur", "GET"), 2000);