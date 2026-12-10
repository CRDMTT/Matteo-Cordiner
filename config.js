/* =========================================================
   SITE CONFIGURATION
   Edit this file to update contact details, videos, and variable
   content. Empty sections (clients, testimonials, behind the scenes)
   remain hidden until you add content.
   ========================================================= */

window.SITE = {
  nome: "Matteo Cordiner",
  email: ["matteo.cordiner", "gmail.com"], // username and domain kept separate
  instagram: "mat_racing_video",         // without @
  vimeo: "https://vimeo.com/showcase/12483584?share=copy&fl=sm&fe=fs",
  whatsapp: ["349", "637", "7139"],       // number parts, without + or spaces
  citta: "Rome",

  // Vimeo URL for the background video. It loops silently without controls.
  heroVideo: "https://vimeo.com/1254190330?share=copy&fl=sv&fe=ci",

  // Optional portrait image for the About page, e.g. "img/matteo.jpg".
  fotoProfilo: "",
};

/* ---------------------------------------------------------
   STATS (section below services). Update the values as needed.
   --------------------------------------------------------- */
window.STATS = [
  { valore: "24h", testo: "to deliver event highlights" },
  { valore: "3",   testo: "areas of focus: motorsport, weddings, and brands" },
  { valore: "6+",  testo: "years working across web and video" },
  { valore: "1",   testo: "point of contact, from first message to delivery" },
];

/* ---------------------------------------------------------
   CLIENTS (optional). Add white PNG or SVG logos on a transparent
   background in /img. The section stays hidden if the list is empty.
   Example: { nome: "Team name", logo: "img/clients/team-name.svg" }
   --------------------------------------------------------- */
window.CLIENTI = [
];

/* ---------------------------------------------------------
   BEHIND THE SCENES (optional). Add photos in /img.
   Example: { img: "img/bts/rally-01.jpg", didascalia: "Rally practice" }
   --------------------------------------------------------- */
window.BACKSTAGE = [
];

/* ---------------------------------------------------------
   TESTIMONIALS (optional). Only use genuine client quotes.
   Example: { testo: "Client quote.", autore: "Full Name", ruolo: "Team manager, Team name" }
   --------------------------------------------------------- */
window.TESTIMONIANZE = [
];

/* ---------------------------------------------------------
   PORTFOLIO VIDEOS
   - id: Vimeo video ID (vimeo.com/123456789 -> "123456789")
   - hash: ONLY for unlisted videos. Example URL:
           vimeo.com/123456789/abcdef1234 -> hash = "abcdef1234"
   - cat: "motorsport" | "weddings" | "brand" | "color"
   - titolo: text displayed with the video
   - stills: optional array of local images for the project page
   Copy a video entry and update its values to add another project.
   --------------------------------------------------------- */
window.VIDEOS = [
  { id: "1243314658", hash: "", cat: "motorsport", titolo: "ROME RALLY - HIGHLIGHTS" },
  { id: "1243318324", hash: "", cat: "motorsport", titolo: "ROME RALLY - HIGHLIGHTS" },
  { id: "1243314908", hash: "", cat: "motorsport", titolo: "GUARCINO CAMPOCATINO - HIGHLIGHTS" },
  { id: "1251714855", hash: "", cat: "motorsport", titolo: "DR TRACK DAY" },
  { id: "1243307510", hash: "", cat: "brand", titolo: "DBBAR - OPENING" },
  { id: "1243307911", hash: "", cat: "brand", titolo: "KNIVES AT THE CASTLE - HIGHLIGHTS" },
  { id: "1251714676", hash: "", cat: "brand", titolo: "DBBAR - LENTILS & COTECHINO" },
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
  { id: "1243315775", hash: "", cat: "color", titolo: "ROME RALLY" },
];
