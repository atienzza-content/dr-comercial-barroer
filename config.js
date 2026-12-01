/* =========================================================
   Dr. Comercial · BARROER — configuració
   ---------------------------------------------------------
   Usuaris: la contrasenya no es guarda en clar, només el hash.
   Per afegir o canviar un usuari: obre l'app > Configuració >
   Usuaris, genera la línia i enganxa-la aquí. Després puja
   aquest fitxer a GitHub.

   Usuari per defecte:  pep
   Contrasenya:         barroer2026   (canvia-la el primer dia)
   ========================================================= */

window.DRC_CONFIG = {
  appName: 'Dr. Comercial',
  marca: 'BARROER',

  users: [
    { user: 'pep', nom: 'Pep', hash: 'b0fb46833d28a95a1ea642184f5c401660adb367525ed69a98e3c02679736b51' }
  ],

  // Dies que dura la sessió si marques "Recorda'm"
  sessionDays: 30,

  // Context que rep la IA per puntuar l'encaix de cada distribuïdor.
  briefIA:
    "BARROER és un oli d'oliva verge extra català de collita única i producció petita, " +
    "en llauna plateada mat. No competeix com a oli de cuina: es posiciona com a condiment " +
    "d'acabat, al costat d'una bona sal o un bon vinagre. Veu de marca seca i sòbria, disseny cuidat. " +
    "Busquem distribuïdors, botigues gourmet, oleoteques, concept stores i empreses de lots de regal " +
    "de Catalunya amb sensibilitat pel producte local, artesà i de petit productor. " +
    "Encaix alt = venen producte català seleccionat, tracten l'oli com a producte de categoria, " +
    "o tenen clientela de regal i disseny. Encaix baix = gran distribució generalista, " +
    "preu com a únic criteri, o només producte ecològic certificat."
};
