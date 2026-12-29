/* Service worker – CA1 Demi-fond – N'EPS numérique – Emilie BIDAULT et Quentin DELISLE
   L'application fonctionne hors connexion. */
const VERSION = "demi-fond-test-24";
const SHELL = [
  "./fonts/atkinson-next.woff2",
  "./img/jeu-zombie-frac.webp", "./img/jeu-zombie-frac-fond.jpg", "./img/jeu-zombie-frac-titre.jpg",
  "./img/jeu-gare-aux-loups.webp", "./img/jeu-gare-aux-loups-fond.jpg", "./img/jeu-gare-aux-loups-titre.jpg",
  "./img/jeu-run-express.webp", "./img/jeu-run-express-fond.jpg", "./img/jeu-run-express-titre.jpg",
  "./img/jeu-kart-endurance.webp", "./img/jeu-kart-endurance-fond.jpg", "./img/jeu-kart-endurance-titre.jpg",
  "./img/kart/aspi.png",
  "./img/kart/banane.png",
  "./img/kart/bombe.png",
  "./img/kart/brouillard.png",
  "./img/kart/c1.png",
  "./img/kart/c2.png",
  "./img/kart/c3.png",
  "./img/kart/c4.png",
  "./img/kart/cbleue.png",
  "./img/kart/champ.png",
  "./img/kart/crouge.png",
  "./img/kart/cverte.png",
  "./img/kart/dore.png",
  "./img/kart/eclair.png",
  "./img/kart/encre.png",
  "./img/kart/etoile.png",
  "./img/kart/fusee.png",
  "./img/kart/klaxon.png",
  "./img/kart/lievre.png",
  "./img/kart/plume.png",
  "./img/kart/regulier.png",
  "./img/kart/relais.png",
  "./img/kart/stand.png",
  "./img/kart/turbo.png",
  "./img/loups/accusation.png",
  "./img/loups/balle.png",
  "./img/loups/bucher.png",
  "./img/loups/chasseur.png",
  "./img/loups/contamination.png",
  "./img/loups/etoile.png",
  "./img/loups/gardien.png",
  "./img/loups/hurlement.png",
  "./img/loups/lievre.png",
  "./img/loups/loup.png",
  "./img/loups/lune.png",
  "./img/loups/m1.png",
  "./img/loups/m2.png",
  "./img/loups/m3.png",
  "./img/loups/m4.png",
  "./img/loups/m5.png",
  "./img/loups/maire.png",
  "./img/loups/mission.png",
  "./img/loups/morsure.png",
  "./img/loups/oeil.png",
  "./img/loups/potions.png",
  "./img/loups/sorciere.png",
  "./img/loups/tir.png",
  "./img/loups/traque.png",
  "./img/loups/villageois.png",
  "./img/loups/voyante-d.png",
  "./img/loups/voyante.png",
  "./img/jeu-kart-endurance.jpg", "./img/jeu-zombie-frac.jpg", "./img/jeu-run-express.jpg", "./img/jeu-gare-aux-loups.jpg",
  "./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png", "./icons/icon-180.png", "./lib/zxing-reader.js", "./lib/zxing_reader.wasm",
  /* Illustrations : WebP préchargées ; les JPEG de secours (iPad avant iOS 14) sont mis en cache au premier affichage */
  "./img/accueil-heros.webp",
  "./img/chap-apres.webp",
  "./img/chap-avant.webp",
  "./img/chap-parcours.webp",
  "./img/chap-pendant.webp",
  "./img/eps-piste.webp",
  "./img/ex-acceleration.webp",
  "./img/ex-chevilles.webp",
  "./img/ex-coordination.webp",
  "./img/ex-educatifs.webp",
  "./img/ex-lente.webp",
  "./img/ex-marche.webp",
  "./img/ex-mobilite.webp",
  "./img/ex-progressive.webp",
  "./img/fa-balade.webp",
  "./img/fa-conversation.webp",
  "./img/fa-decouverte.webp",
  "./img/fa-meneur.webp",
  "./img/fa-objectif.webp",
  "./img/fa-relais.webp",
  "./img/fa-rythme.webp",
  "./img/outils.webp",
  "./img/perso-parc.webp",
  "./img/r-carnet.webp",
  "./img/r-choix.webp",
  "./img/r-courir.webp",
  "./img/r-echauf.webp",
  "./img/r-famille.webp",
  "./img/r-prep.webp",
  "./img/r-recup.webp",
  "./img/rc-calme.webp",
  "./img/rc-entre.webp",
  "./img/rc-hydra.webp",
  "./img/rc-repos.webp",
  "./img/rc-sensations.webp",
  "./img/rc-sommeil.webp",
  "./img/rpe-1.webp",
  "./img/rpe-2.webp",
  "./img/rpe-3.webp",
  "./img/rpe-4.webp",
  "./img/rpe-5.webp",
  "./img/s-allures.webp",
  "./img/s-coach.webp",
  "./img/s-conversation.webp",
  "./img/s-ensemble.webp",
  "./img/s-metronome.webp",
  "./img/s-pause.webp",
  "./img/s-plaisir.webp",
  "./img/s-premiers.webp",
  "./img/secu.webp",
  "./img/w-echauffement.webp",
  "./img/seq-sequence.webp",
  "./img/pres-appel.webp",
  "./img/inap-role.webp",
  "./img/bal-balise.webp",
  "./img/ct-contrat.webp"
];

self.addEventListener("install", e => {
  // cache: "reload" : chaque fichier est redemandé au serveur, jamais repris du cache HTTP du navigateur
  // (sinon une image remplacée pourrait rester l'ancienne après la mise à jour). Option ignorée sans risque par les anciens navigateurs.
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.indexOf("demi-fond-test-") === 0 && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Polices Google : servies depuis le cache, mises à jour en arrière-plan
  if (url.host === "fonts.googleapis.com" || url.host === "fonts.gstatic.com") {
    e.respondWith(caches.open(VERSION + "-fonts").then(async c => {
      const hit = await c.match(req);
      const net = fetch(req).then(r => { if (r.ok || r.type === "opaque") c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
    return;
  }
  if (url.origin !== location.origin) return;
  // Numéro de la dernière version : toujours demandé au réseau, jamais au cache
  if (url.pathname.slice(-12) === "version.json") {
    e.respondWith(fetch(req, { cache: "no-store" }).catch(() => new Response("{}", { headers: { "Content-Type": "application/json" } })));
    return;
  }
  // Page : réseau d'abord (pour recevoir les mises à jour), cache si hors connexion
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put("./index.html", copy)); return r; })
      .catch(() => caches.match("./index.html")));
    return;
  }
  // Illustrations absentes du cache (JPEG de secours) : redemandées au serveur pour ne pas garder une ancienne version
  const fresh = url.pathname.indexOf("/img/") >= 0 ? new Request(req, { cache: "reload" }) : req;
  e.respondWith(caches.match(req).then(hit => hit || fetch(fresh).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return r; })));
});
