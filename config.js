/* =========================================================
   CONFIGURAZIONE DEL SITO
   Questo è il file da modificare per contatti, video e contenuti
   variabili. Le sezioni vuote (clienti, testimonianze, dietro le
   quinte) restano nascoste finché non le riempi.
   ========================================================= */

window.SITE = {
  nome: "Matteo Cordiner",
  email: ["matteo.cordiner", "gmail.com"], // utente e dominio, in parti separate
  instagram: "mat_racing_video",         // senza @
  whatsapp: ["349", "637", "7139"],       // parti del numero, senza + né spazi
  citta: "Roma",

  // Video di sfondo previsto in media/hero.mp4. Lascia vuoto per disattivarlo.
  // Meglio un file leggero (sotto i 6-8 MB, 720p, senza audio).
  heroVideo: "media/hero.mp4",

  // Foto per la sezione "Chi sono" (opzionale), ad esempio "img/matteo.jpg"
  fotoProfilo: "",
};

/* ---------------------------------------------------------
   NUMERI (sezione sotto i servizi). Cambia i valori come vuoi.
   --------------------------------------------------------- */
window.STATS = [
  { valore: "24h", testo: "per consegnare gli highlights durante gli eventi" },
  { valore: "3",   testo: "mondi che seguo: motori, matrimoni, brand" },
  { valore: "6+",  testo: "anni di lavoro nel digitale, tra web e video" },
  { valore: "1",   testo: "solo referente, dal primo contatto alla consegna" },
];

/* ---------------------------------------------------------
   CLIENTI (opzionale). Loghi in /img, meglio PNG o SVG bianchi su
   sfondo trasparente. Se l'elenco è vuoto la sezione non appare.
   Esempio: { nome: "Nome team", logo: "img/clienti/nome-team.svg" }
   --------------------------------------------------------- */
window.CLIENTI = [
];

/* ---------------------------------------------------------
   DIETRO LE QUINTE (opzionale). Foto in /img.
   Esempio: { img: "img/bts/rally-01.jpg", didascalia: "Prove libere, Rally di ..." }
   --------------------------------------------------------- */
window.BACKSTAGE = [
];

/* ---------------------------------------------------------
   TESTIMONIANZE (opzionale). Usa solo frasi vere dei tuoi clienti.
   Esempio: { testo: "Frase del cliente.", autore: "Nome Cognome", ruolo: "Team manager, Nome team" }
   --------------------------------------------------------- */
window.TESTIMONIANZE = [
];

/* ---------------------------------------------------------
   VIDEO DAL PORTFOLIO
   - id:   il numero nell'URL di Vimeo (vimeo.com/123456789 -> "123456789")
   - hash: SOLO se il video è "non in elenco" (unlisted). L'URL è
           vimeo.com/123456789/abcdef1234 -> hash = "abcdef1234"
   - cat:  "motorsport" | "matrimoni" | "brand"
   - titolo: testo mostrato sotto il video
   Per aggiungere un video basta copiare un blocco e cambiare i valori.
   --------------------------------------------------------- */
window.VIDEOS = [
  { id: "1243314658", hash: "", cat: "motorsport", titolo: "RALLY DI ROMA - HIGHLIGHTS_2" },
  { id: "000000002", hash: "", cat: "motorsport", titolo: "GT Weekend – titolo di esempio" },
  { id: "000000003", hash: "", cat: "matrimoni",  titolo: "Wedding Film – titolo di esempio" },
  { id: "000000004", hash: "", cat: "brand",      titolo: "Spot per brand – titolo di esempio" },
];
