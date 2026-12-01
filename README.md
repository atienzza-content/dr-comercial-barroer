# Dr. Comercial · BARROER

Eina interna per trobar i seguir distribuïdors gourmet de Catalunya per a BARROER. És una web estàtica: es publica gratis amb GitHub Pages i funciona al Mac i al mòbil.

- **41 distribuïdors de partida**: oleoteques, botigues gourmet, concept stores, distribuïdors HORECA i empreses de lots, amb la font de cada dada.
- **Accés amb usuari i contrasenya.**
- **Afegir amb IA** (Google Gemini): llegeix una captura d'Instagram, una targeta o un aparador; analitza un text o un enllaç; o busca a Google distribuïdors nous per comarca.
- **Excel**: exporta la vista actual (amb una pestanya de contactes) i importa fitxers per afegir o actualitzar fitxes.
- **Seguiment**: estat de cada distribuïdor, diari de contactes, data del proper seguiment i avís quan toca.
- **Vistes**: llista, taula, pipeline (arrossegant fitxes) i mapa.

---

## 1. Publicar-la a GitHub (10 minuts)

1. Entra a [github.com](https://github.com) i crea un repositori nou: **New repository**.
   - Nom: `dr-comercial-barroer` (o el que vulguis).
   - Visibilitat: **Public** (amb el pla gratuït, GitHub Pages només funciona amb repositoris públics; mira el punt 6).
2. Dins del repositori buit, clica **uploading an existing file** (o **Add file > Upload files**).
3. Arrossega **tot el contingut** d'aquesta carpeta (no la carpeta en si): `index.html`, `app.js`, `styles.css`, `config.js`, `data.js`, la carpeta `vendor`, les icones i la resta. Clica **Commit changes**.
4. Ves a **Settings > Pages**. A *Build and deployment*, tria **Deploy from a branch**, branca **main** i carpeta **/ (root)**. Desa.
5. En un o dos minuts la web serà a:
   `https://EL-TEU-USUARI.github.io/dr-comercial-barroer/`
6. Al mòbil: obre l'enllaç i, a Safari, **Compartir > Afegir a la pantalla d'inici**. S'obre com una app.

Per actualitzar-la més endavant, puja els fitxers nous al mateix repositori: GitHub Pages es refresca sol.

## 2. Accés

| Usuari | Contrasenya inicial |
|---|---|
| `pep` | `barroer2026` |

**Canvia-la el primer dia:** obre l'app > **Configuració > Usuaris**, escriu el teu usuari i una contrasenya nova, clica **Generar línia**, i enganxa la línia a `config.js` substituint la de `pep`. Puja `config.js` a GitHub. Des d'aquí també pots afegir usuaris per a altres persones.

La contrasenya no es guarda en clar: `config.js` només conté un hash SHA-256.

## 3. IA

L'alta amb IA fa servir **Google Gemini** amb una clau teva:

1. Crea una clau gratuïta a [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey).
2. A l'app: **Configuració > IA**, enganxa-la i clica **Provar la clau**.

La clau es guarda només al navegador on l'enganxes (no va mai a GitHub). L'app tria automàticament el model Flash més recent; el pots fixar a mà a la mateixa pantalla. Tot el que entra per IA queda marcat com a **IA** fins que marques «Dades verificades» a la fitxa.

Tres maneres d'afegir amb IA:
- **Captura o foto**: arrossega, tria o enganxa (⌘+V) una imatge.
- **Text o enllaç**: bio d'Instagram, signatura d'un correu, una URL o només «nom, ciutat».
- **Descobrir nous**: tria província, comarca i tipus; la IA busca a Google negocis que encara no tens i et deixa triar quins afegir.

A cada fitxa, **Completar amb IA** omple els camps buits (web, Instagram, comarca, què porten…).

## 4. On es guarden les dades

Les fitxes, els estats i el diari de contactes es guarden **al navegador** (localStorage) del dispositiu on treballes. No es pugen a GitHub.

- **Excel**: *Exportar Excel* descarrega la vista filtrada; a *Configuració > Dades* pots exportar-ho tot. Pots editar l'Excel i tornar-lo a importar: les fitxes amb el mateix ID (o el mateix nom o web) s'actualitzen i les noves s'afegeixen. També accepta Excels propis amb columnes com «Nom», «Ciutat», «Web», «Telèfon»…
- **Canviar de dispositiu**: *Configuració > Dades > Descarregar còpia de seguretat* al Mac, i *Restaurar una còpia* al mòbil.
- **No esborris les dades del navegador** sense haver exportat abans.

Si més endavant vols que el Mac i el mòbil comparteixin les dades en temps real, el pas següent és connectar una base de dades al núvol (Firebase o Supabase).

## 5. Ampliar la base inicial

La base de partida és a `data.js`. Si hi afegeixes fitxes noves (amb un `id` nou, per exemple `s-042`) i puges `version: 2`, l'app les afegirà als navegadors que ja la fan servir sense tocar els canvis que hi hagi.

## 6. Seguretat, sense maquillatge

- El login protegeix l'accés casual, però és una web estàtica: el codi i `data.js` es poden llegir des del repositori públic. La base inicial només conté informació pública de negocis.
- Les teves notes, estats i contactes **no** són al repositori: viuen al navegador.
- Si vols el repositori privat, GitHub Pages hi funciona amb un pla de pagament (GitHub Pro).
- La web porta `noindex` i `robots.txt` perquè els cercadors no la indexin.

## Fitxers

```
index.html        Estructura
styles.css        Disseny
app.js            Lògica (login, filtres, fitxes, IA, Excel, mapa)
config.js         Usuaris i context de marca per a la IA
data.js           41 distribuïdors de partida, amb fonts
vendor/           SheetJS (Excel), Leaflet (mapa) i la tipografia Archivo
manifest.json     Instal·lació com a app al mòbil
```

Llicències de tercers: SheetJS Community Edition (Apache 2.0), Leaflet (BSD-2), tipografia Archivo (SIL Open Font License), mapes © OpenStreetMap i © CARTO.
