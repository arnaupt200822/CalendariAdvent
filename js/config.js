/* =========================================================
   CONFIGURACIÓ GENERAL
   ---------------------------------------------------------
   Aquest és el primer fitxer que has d'editar.
   Els textos de cada dia són a la carpeta /content.
   ========================================================= */

window.ADVENT_CONFIG = {
  /* Nom de la persona a qui va dedicat el calendari */
  herName: "Carla",

  /* Títol i subtítol de la portada */
  title: "El nostre Nadal",
  subtitle:
    "Vint-i-quatre finestres, vint-i-quatre records i una sola persona amb qui vull passar-los tots.",

  /* Any del calendari. L'1 de desembre s'obre la primera finestra. */
  year: 2026,

  /* Zona horària per calcular el canvi de dia */
  timezone: "Europe/Madrid",

  /* -------------------------------------------------------
     MODE DE PREVISUALITZACIÓ
     Afegeix ?preview=LA_TEVA_CLAU a l'adreça per obrir les
     24 finestres i provar-ho tot abans de publicar.

     Aquí no hi ha la clau, només el seu resum SHA-256.
     Per canviar-la: obre tools/genera-clau.html, escriu la
     clau nova i enganxa el hash que et doni aquí.
     ------------------------------------------------------- */
  previewKeyHash: "7d83cb186235911ca3d94a343a984fd7dc53a263e7b32fe7a84e9585150db058",

  /* Música de fons opcional.
     Desa un mp3 a assets/audio/ i escriu aquí la ruta.
     Si ho deixes buit, no apareix cap botó de música. */
  ambientMusic: "",

  /* Missatge final, quan s'han obert les 24 finestres */
  finale: {
    title: "Bon Nadal, {name}",
    text:
      "Ja has obert les vint-i-quatre finestres. I tot i que darrere de cadascuna hi havia una sorpresa petita, la veritat és que el regal més gran d'aquest any ets tu.\n\nGràcies per fer que els dies normals semblin festa, i els dies difícils, més lleugers. Que aquest Nadal ens trobi amb la mateixa sort que sempre: junts.",
    signature: "Sempre teu"
  }
};
