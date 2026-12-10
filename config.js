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
  vimeo: "https://vimeo.com/showcase/12483584?share=copy&fl=sm&fe=fs",
  whatsapp: ["349", "637", "7139"],       // parti del numero, senza + né spazi
  citta: "Roma",

  // URL Vimeo del video di sfondo: viene riprodotto in loop, senza audio e senza controlli.
  heroVideo: "https://vimeo.com/1254190330?share=copy&fl=sv&fe=ci",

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
   - cat:  "motorsport" | "matrimoni" | "brand" | "color"
   - titolo: testo mostrato sotto il video
   - stills: array opzionale di immagini locali da mostrare nella pagina progetto
   Per aggiungere un video basta copiare un blocco e cambiare i valori.
   --------------------------------------------------------- */
window.VIDEOS = [
  { id: "1243314658", hash: "", cat: "motorsport", titolo: "RALLY DI ROMA - HIGHLIGHTS" },
  { id: "1243318324", hash: "", cat: "motorsport", titolo: "RALLY DI ROMA - HIGHLIGHTS" },
  { id: "1243314908", hash: "", cat: "motorsport", titolo: "GUARCINO CAMPOCATINO - HIGHLIGHTS" },
  { id: "1251714855", hash: "", cat: "motorsport", titolo: "DR TRACK DAY" },
  { id: "1243307510", hash: "", cat: "brand", titolo: "DBBAR - OPENING" },
  { id: "1243307911", hash: "", cat: "brand", titolo: "COLTELLI AI CASTELLI - HIGHLIGHTS" },
  { id: "1251714676", hash: "", cat: "brand", titolo: "DBBAR - LENTICCHIE e COTECHINO" },
  { id: "1250621233", hash: "", cat: "brand", titolo: "DBBAR - ESPRESSO MARTINI" },
  { id: "1243315033", hash: "", cat: "brand", titolo: "BLOR - OPENING" },
  { id: "1250621566", hash: "", cat: "color", titolo: "Kart Lonato" },
  { id: "1250621563", hash: "", cat: "color", titolo: "Kart Lonato" },
  { id: "1250621677", hash: "", cat: "color", titolo: "Kart Lonato" },
  { id: "1250621679", hash: "", cat: "color", titolo: "Kart Lonato" },
  { id: "1250621675", hash: "", cat: "color", titolo: "Kart Lonato" },
  { id: "1250621673", hash: "", cat: "color", titolo: "Kart Lonato" },
  { id: "1250621733", hash: "", cat: "color", titolo: "Kart Lonato" },
  { id: "1250621562", hash: "", cat: "color", titolo: "Kart Lonato" },
  { id: "1250621619", hash: "", cat: "color", titolo: "Kart Lonato" },
  { id: "1243314657", hash: "", cat: "color", titolo: "VALLELUNGA" },
  { id: "1243314656", hash: "", cat: "color", titolo: "VALLELUNGA" },
  { id: "1243314655", hash: "", cat: "color", titolo: "VALLELUNGA" },
  { id: "1243314717", hash: "", cat: "color", titolo: "VALLELUNGA" },
  { id: "1243314845", hash: "", cat: "color", titolo: "VALLELUNGA" },
  { id: "1243315775", hash: "", cat: "color", titolo: "RALLY DI ROMA" },
];
