/* =========================================================
   Dr. Comercial · BARROER — base inicial de distribuïdors
   Recerca feta el desembre de 2026 a partir de fonts públiques
   (enllaçades a cada fitxa al camp "fonts").
   Les dades de contacte surten de directoris públics: confirma-les
   abans del primer contacte. Quan l'app ja té dades guardades,
   aquest fitxer només afegeix fitxes noves (no sobreescriu canvis).
   ========================================================= */

window.DRC_SEED = {
  version: 1,
  items: [
    /* ---------------- BARCELONA ---------------- */
    {
      id: 's-001', nom: 'Oli Sal', tipus: 'Oleoteca', canals: ['Consumidor final', 'Online'],
      ciutat: 'Barcelona', comarca: 'Barcelonès', provincia: 'Barcelona',
      adreca: 'Travessera de Gràcia, 170 (Gràcia)', web: 'https://olisal.com',
      instagram: 'https://www.instagram.com/olisal.bcn/',
      focus: "Olis d'oliva verge extra presentats per zones geogràfiques, més sals i vinagres. Presentacions i tastos. Oberta el 2011 per Sandra Stefani.",
      motiu_encaix: "Ja ven l'oli com a condiment de categoria, al costat de sals i vinagres. És el context exacte de BARROER.",
      encaix: 5, prioritat: 'Alta', verificat: true,
      fonts: ['https://www.timeout.es/barcelona/es/tiendas/oli-sal', 'https://devourtours.com/blog/where-to-buy-olive-oil-in-barcelona/'],
      lat: 41.4036, lng: 2.1564
    },
    {
      id: 's-002', nom: 'Olisoliva (Mercat de Santa Caterina)', tipus: 'Oleoteca', canals: ['Consumidor final', 'Online'],
      ciutat: 'Barcelona', comarca: 'Barcelonès', provincia: 'Barcelona',
      adreca: 'Mercat de Santa Caterina', web: 'https://www.olisoliva.com',
      focus: "Parada-botiga d'olis al Mercat de Santa Caterina, amb tastos. Gran part de la clientela és estrangera.",
      motiu_encaix: "Clientela que tasta i compra per endur-se'n. La llauna viatja bé i fa de regal amb criteri.",
      encaix: 5, prioritat: 'Alta', verificat: false,
      notes: "Confirmar que la web i la parada segueixen actives.",
      fonts: ['https://ddd.uab.cat/pub/artpub/2014/131889/ara_a2014n1448p32.pdf', 'https://view.ceros.com/timeout/tiendas-aceite-barcelona'],
      lat: 41.3862, lng: 2.1782
    },
    {
      id: 's-003', nom: 'Orolíquido', tipus: 'Oleoteca', canals: ['Consumidor final'],
      ciutat: 'Barcelona', comarca: 'Barcelonès', provincia: 'Barcelona',
      adreca: 'Barri Gòtic', instagram: 'https://www.instagram.com/oroliquidobarcelona/',
      focus: "Boutique d'olis d'oliva, també aromatitzats.",
      motiu_encaix: "Botiga monoproducte d'oli al centre turístic. Bona per a la versió regal.",
      encaix: 4, prioritat: 'Mitjana', verificat: false,
      fonts: ['https://view.ceros.com/timeout/tiendas-aceite-barcelona'],
      lat: 41.3835, lng: 2.1745
    },
    {
      id: 's-004', nom: 'Entre Latas', tipus: 'Botiga gourmet', canals: ['Consumidor final'],
      ciutat: 'Barcelona', comarca: 'Barcelonès', provincia: 'Barcelona',
      adreca: 'Carrer de Torrijos, 16 (Gràcia)',
      focus: "La primera botiga de Barcelona dedicada només a conserves i producte en llauna.",
      motiu_encaix: "BARROER és una llauna. Aquí la llauna és el criteri de selecció.",
      encaix: 5, prioritat: 'Alta', verificat: false,
      notes: "Confirmar que segueix oberta.",
      fonts: ['https://www.timeout.com/barcelona/shopping/entre-latas'],
      lat: 41.4024, lng: 2.1594
    },
    {
      id: 's-005', nom: 'Mundana', tipus: 'Concept store', canals: ['Consumidor final'],
      ciutat: 'Barcelona', comarca: 'Barcelonès', provincia: 'Barcelona',
      adreca: "Carrer d'Aribau, 34",
      focus: "Botiga gourmet de disseny dels germans Anna i Jaume Colomer (ell és dissenyador industrial). Marques catalanes, conserves, oli (Lágrimas del Canigó), llibres i objectes.",
      motiu_encaix: "Tria el producte català pel disseny i pel contingut alhora. Encaix directe amb la llauna i la veu de BARROER.",
      encaix: 5, prioritat: 'Alta', verificat: true,
      fonts: ['https://en.ara.cat/food/the-shop-that-sells-sun-dried-tomatoes-cultivated-in-the-vall-d-aran-as-unique-design-object_1_5721417.html'],
      lat: 41.3875, lng: 2.1610
    },
    {
      id: 's-006', nom: 'Celler de Gelida', tipus: 'Vinoteca', canals: ['Consumidor final', 'HORECA'],
      ciutat: 'Barcelona', comarca: 'Barcelonès', provincia: 'Barcelona',
      adreca: 'Sants',
      focus: "Vinoteca des de 1895 amb més de 5.000 vins i destil·lats. Ha incorporat una selecció d'olis catalans (Cooperativa de Godall, Lacrima Olea Mil·lenària) per tractar l'oli com el vi.",
      motiu_encaix: "Diuen que volen «la millor selecció d'olis de Catalunya» i la venen com a regal. Encaix de criteri i de canal.",
      encaix: 5, prioritat: 'Alta', verificat: true,
      fonts: ['https://www.diaridetarragona.com/ebre/198148/l-oli-d-oliveres-millenaries-s-obre-pas-al-mercat-gurmet-eb18807012.html'],
      lat: 41.3765, lng: 2.1368
    },
    {
      id: 's-007', nom: 'Vila Viniteca · La Teca', tipus: 'Distribuïdor gourmet',
      canals: ['HORECA', 'Botigues', 'Consumidor final', 'Online'],
      ciutat: 'Barcelona', comarca: 'Barcelonès', provincia: 'Barcelona',
      adreca: 'Carrer dels Agullers, 7 (el Born)', web: 'https://www.vilaviniteca.es',
      focus: "Detallista, distribuïdor, majorista, importador i exportador. Més de 400 formatges, pernils i conserves exclusives. Magatzem a Esparreguera i flota pròpia.",
      motiu_encaix: "Són darrere de moltes cartes de restaurants top. Llistó alt: anar-hi amb fitxa, preu i estoc tancats.",
      encaix: 4, prioritat: 'Alta', verificat: true,
      fonts: ['https://thisisbarcelona.com/ca/gastronomia/enoteques/vila-viniteca', 'https://www.trustedshops.eu/buyerrating/info_X70DDEF874AD96C1DF85A5419FECA24FA.html'],
      lat: 41.3830, lng: 2.1823
    },
    {
      id: 's-008', nom: 'Lafuente · Colmado Quílez', tipus: 'Botiga gourmet', canals: ['Consumidor final', 'Online'],
      ciutat: 'Barcelona', comarca: 'Barcelonès', provincia: 'Barcelona',
      adreca: 'Rambla de Catalunya, 65', web: 'https://lafuente.es',
      instagram: 'https://www.instagram.com/lafuentequilez/',
      focus: "Colmado modernista obert el 1906, de la família Lafuente des de 1974. Tres botigues a Barcelona amb olis espanyols i italians de categoria gourmet.",
      motiu_encaix: "Aparador emblemàtic. Funciona si BARROER entra com a condiment i no com un oli més del lineal.",
      encaix: 4, prioritat: 'Mitjana', verificat: true,
      fonts: ['https://culinarybackstreets.com/?p=52918', 'https://view.ceros.com/timeout/tiendas-aceite-barcelona'],
      lat: 41.3922, lng: 2.1635
    },
    {
      id: 's-009', nom: 'Colmado Múrria', tipus: 'Botiga gourmet', canals: ['Consumidor final'],
      ciutat: 'Barcelona', comarca: 'Barcelonès', provincia: 'Barcelona',
      adreca: 'Eixample i parada al Time Out Market',
      focus: "Colmado des de 1898. Delicatessen catalana i internacional, barra de tapeig i restaurant de vuit places.",
      motiu_encaix: "Icona de la ciutat. Bon aparador per a regal i turisme gastronòmic.",
      encaix: 4, prioritat: 'Mitjana', verificat: true,
      fonts: ['https://timeout.com/barcelona/shopping/colmado-murria-time-out-market', 'https://thisisbarcelona.com/es/gastronomia/restaurantes/colmado-murria'],
      lat: 41.3946, lng: 2.1680
    },
    {
      id: 's-010', nom: 'Colmado Casa Buendía', tipus: 'Botiga gourmet', canals: ['Consumidor final'],
      ciutat: 'Barcelona', comarca: 'Barcelonès', provincia: 'Barcelona',
      adreca: "Dreta de l'Eixample",
      focus: "Colmado tradicional amb molta selecció de producte català (per exemple, l'Oli Nou d'Olis Gasull).",
      motiu_encaix: "Ja ven oli català de temporada. Clientela de barri amb poder adquisitiu.",
      encaix: 4, prioritat: 'Mitjana', verificat: false,
      fonts: ['https://view.ceros.com/timeout/tiendas-aceite-barcelona', 'https://www.timeout.es/barcelona/es/tiendas/los-9-mejores-colmados-de-barcelona'],
      lat: 41.3955, lng: 2.1645
    },
    {
      id: 's-011', nom: 'Idoni', tipus: 'Botiga gourmet', canals: ['Consumidor final'],
      ciutat: 'Barcelona', comarca: 'Barcelonès', provincia: 'Barcelona',
      adreca: 'Sant Antoni',
      focus: "Botiga de producte català amb vocació social. Surt a les guies de botigues on trobar olis catalans.",
      motiu_encaix: "Només producte català. Cal veure si encaixa amb el to de disseny.",
      encaix: 3, prioritat: 'Mitjana', verificat: false,
      fonts: ['https://view.ceros.com/timeout/tiendas-aceite-barcelona'],
      lat: 41.3792, lng: 2.1612
    },
    {
      id: 's-012', nom: 'El Rebost de Sant Antoni', tipus: 'Botiga gourmet', canals: ['Consumidor final'],
      ciutat: 'Barcelona', comarca: 'Barcelonès', provincia: 'Barcelona',
      adreca: "Carrer del Comte d'Urgell, 42", web: 'https://elrebostdesantantoni.com',
      focus: "Xarcuteria i delicatessen de barri amb producte seleccionat.",
      motiu_encaix: "Taulell de xarcuteria: l'oli d'acabat hi té sentit com a compra d'impuls.",
      encaix: 3, prioritat: 'Mitjana', verificat: true,
      fonts: ['https://www.gamberorosso.it/notizie/rubriche/storie/el-rebost-barcellona-norcineria/'],
      lat: 41.3806, lng: 2.1588
    },
    {
      id: 's-013', nom: 'Club del Gourmet (El Corte Inglés)', tipus: 'Gran magatzem', canals: ['Consumidor final', 'Online'],
      ciutat: 'Barcelona', comarca: 'Barcelonès', provincia: 'Barcelona',
      adreca: 'Pl. de Catalunya, 14 i Av. Diagonal, 617', web: 'https://www.elcorteingles.es/club-del-gourmet/',
      focus: "Delicatessen amb selecció de productes emblemàtics de Barcelona i Catalunya pensada per a regal.",
      motiu_encaix: "Volum de regal i turisme. Compra centralitzada: millor quan BARROER ja tingui rotació.",
      encaix: 3, prioritat: 'Baixa', verificat: true,
      fonts: ['https://thisisbarcelona.com/ca/botigues/club-del-gourmet'],
      lat: 41.3871, lng: 2.1702
    },
    {
      id: 's-014', nom: 'DPQ · Distribució Primera Qualitat', tipus: 'Distribuïdor gourmet', canals: ['HORECA', 'Botigues'],
      ciutat: 'Barcelona', comarca: 'Barcelonès', provincia: 'Barcelona',
      adreca: 'Carrer de la Marina, 126', web: 'https://dpq.cat', telefon: '932315588',
      focus: "Més de 20 anys distribuint producte gourmet a Barcelona i rodalies: formatges, embotits, conserves, pastes. Proveïdors locals i espanyols. Entre 11 i 50 treballadors.",
      motiu_encaix: "Mida adequada per a una marca petita i cartera de restaurants i botigues gourmet.",
      encaix: 4, prioritat: 'Alta', verificat: true,
      fonts: ['https://bestfoodimporters.com/company/distribucio-primera-qualitat-sl/'],
      lat: 41.3965, lng: 2.1868
    },
    {
      id: 's-015', nom: 'Productes Lycamar', tipus: 'Distribuïdor HORECA', canals: ['HORECA'],
      ciutat: 'Barcelona', comarca: 'Barcelonès', provincia: 'Barcelona',
      focus: "Producte gourmet per a HORECA a Barcelona, Girona i Tarragona: olives, conserves, melmelades, xocolata, cava.",
      motiu_encaix: "Ja porta condiments i conserves gourmet a restaurants de tot Catalunya.",
      encaix: 3, prioritat: 'Mitjana', verificat: false,
      fonts: ['https://proveedores.com/proveedores/productes-lycamar/', 'https://ranking-empresas.eleconomista.es/PRODUCTES-LYCAMAR.html'],
      lat: 41.3900, lng: 2.1550
    },
    {
      id: 's-016', nom: 'Condal Chef', tipus: 'Distribuïdor HORECA', canals: ['HORECA', 'Botigues'],
      ciutat: 'Sant Andreu de la Barca', comarca: 'Baix Llobregat', provincia: 'Barcelona',
      adreca: 'Ctra. de Martorell, 98-100', web: 'https://condalchef.com', telefon: '936531420',
      focus: "Distribució HORECA de producte gourmet, alimentació i begudes (molta cervesa artesana) des de 1965. Forma part del Grup Gálvez. Reparteix a Barcelona i Girona.",
      motiu_encaix: "Entrada a bars i restaurants de l'àrea de Barcelona. Catàleg molt ampli: BARROER hi pot quedar diluït.",
      encaix: 3, prioritat: 'Mitjana', verificat: true,
      fonts: ['https://www.proveedores.com/proveedores/condal-chef/', 'https://bestfoodimporters.com/company/condal-chef-s-l/', 'https://internationalbeveragenetwork.com/43388/disnerga-sa---condal-chef-sl'],
      lat: 41.4469, lng: 1.9706
    },
    {
      id: 's-017', nom: 'Oleoteca Terrassa', tipus: 'Oleoteca', canals: ['Consumidor final', 'Botigues'],
      ciutat: 'Terrassa', comarca: 'Vallès Occidental', provincia: 'Barcelona',
      focus: "Oleoteca que ven a client final i també distribueix els seus productes.",
      motiu_encaix: "Especialista en oli amb vocació de distribució.",
      encaix: 4, prioritat: 'Mitjana', verificat: false,
      fonts: ['https://proveedores.com/aceite-de-oliva-gourmet/terrassa'],
      lat: 41.5632, lng: 2.0089
    },
    {
      id: 's-018', nom: 'Terra Pagesa (Unió de Pagesos)', tipus: 'Plataforma online', canals: ['Botigues', 'HORECA'],
      ciutat: 'Barcelona', comarca: 'Barcelonès', provincia: 'Barcelona',
      adreca: 'Biomarket, Mercabarna',
      focus: "Centre d'Intercanvi Alimentari de Proximitat d'Unió de Pagesos i l'Ajuntament: marketplace i logística per portar producte de petits productors catalans a Barcelona.",
      motiu_encaix: "Pensat per a pagesos. Cal confirmar si una marca que no és el productor directe hi té cabuda.",
      encaix: 2, prioritat: 'Baixa', verificat: true,
      fonts: ['https://alimentaciosostenible.barcelona/ca/que-fem/centre-dintercanvi-alimentari-de-proximitat-terra-pagesa', 'https://alimentaciosostenible.barcelona/en/news/terra-pagesa-opens-a-logistics-centre-at-the-biomarket-to-bring-local-produce-to-barcelona-1461688'],
      lat: 41.3290, lng: 2.1320
    },
    {
      id: 's-019', nom: 'Lola y Mas', tipus: 'Plataforma online', canals: ['Online', 'Consumidor final'],
      ciutat: 'Argentona', comarca: 'Maresme', provincia: 'Barcelona',
      focus: "Botiga i ecommerce de productes ecològics certificats i de proximitat.",
      motiu_encaix: "Demana certificació ecològica. Només si BARROER la té.",
      encaix: 2, prioritat: 'Baixa', verificat: true,
      fonts: ['https://parcs.diba.cat/en/web/litoral/detall/-/contingut/189633/lola-y-mas'],
      lat: 41.5536, lng: 2.4017
    },
    {
      id: 's-020', nom: 'Xarxa Pagesa', tipus: 'Plataforma online', canals: ['Online', 'Consumidor final'],
      ciutat: '', comarca: '', provincia: '', web: 'https://xarxapagesa.cat',
      focus: "Associació per la sobirania alimentària amb botiga online sense intermediaris: producte ecològic, de proximitat i amb criteris de justícia social. Molt activa a Instagram.",
      motiu_encaix: "Criteri agroecològic estricte. Encaix baix si no hi ha certificació.",
      encaix: 2, prioritat: 'Baixa', verificat: true,
      fonts: ['https://3tombs.substack.com/p/3-botigues-on-line-per-comprar-a'],
      lat: null, lng: null
    },
    {
      id: 's-021', nom: 'Món Sant Benet · La Botiga', tipus: 'Botiga gourmet', canals: ['Consumidor final', "Regal d'empresa"],
      ciutat: 'Sant Fruitós de Bages', comarca: 'Bages', provincia: 'Barcelona',
      web: 'https://monsantbenet.com',
      focus: "Botiga de producte del territori (vins, mels, embotits, fruita i verdura, oli d'oliveres mil·lenàries) amb lots per a empreses i regals a mida.",
      motiu_encaix: "Fa lots d'empresa i regal amb producte local.",
      encaix: 3, prioritat: 'Mitjana', verificat: true,
      fonts: ['https://monsantbenet.com/en/shop'],
      lat: 41.7442, lng: 1.8742
    },
    {
      id: 's-022', nom: 'La Calaixera (CET)', tipus: 'Lots i regals', canals: ["Regal d'empresa"],
      ciutat: '', comarca: '', provincia: 'Barcelona', web: 'https://cetlacalaixera.cat',
      focus: "Centre especial de treball que prepara lots de Nadal amb producte català de proximitat d'altres marques (vins, fruits secs, conserves, cava).",
      motiu_encaix: "Compra producte de tercers per als lots. Canal directe per a l'avatar del regal d'empresa.",
      encaix: 4, prioritat: 'Mitjana', verificat: true,
      notes: "Confirmar ubicació i calendari de compres per als lots.",
      fonts: ['https://cetlacalaixera.cat/wp-content/uploads/2026/01/cataleg-digital-proximitat-cat-2025.pdf'],
      lat: null, lng: null
    },

    /* ---------------- GIRONA ---------------- */
    {
      id: 's-023', nom: 'Abricoc', tipus: 'Botiga gourmet', canals: ['Consumidor final', 'Online'],
      ciutat: 'Fonteta (la Bisbal d\'Empordà)', comarca: 'Baix Empordà', provincia: 'Girona',
      adreca: "C. de l'1 d'Octubre, 6",
      focus: "Botiga d'Alba Plana (2019) on tot l'alimentari és català i la meitat és de l'Empordà. Tastos d'olis, caixes regal i venda online.",
      motiu_encaix: "Selecció amb criteri i aparador molt cuidat. Fa caixes regal: BARROER hi encaixa per format i per to.",
      encaix: 5, prioritat: 'Alta', verificat: true,
      fonts: ['https://en.ara.cat/food/the-unique-emporda-oils-that-are-tasted-with-cheeses-liver-pate-and-sweet-sausage-in-shop-in-fonteta_1_5764378.html', 'https://elespanol.com/cocinillas/20240503/pequena-tienda-pueblo-ampurdan-vende-mejores-quesos-artesanos-cataluna/851914933_0.html'],
      lat: 41.9395, lng: 3.0610
    },
    {
      id: 's-024', nom: 'Delicat Plural', tipus: 'Distribuïdor gourmet', canals: ['Botigues', 'HORECA'],
      ciutat: 'Bordils', comarca: 'Gironès', provincia: 'Girona',
      adreca: 'C/ Indústria, 1', telefon: '659956847',
      focus: "Comercialització i distribució d'alimentació selecta: oli, vinagre, infusions, xocolata, xarcuteria selecta, dolços i sals.",
      motiu_encaix: "Catàleg de condiments: oli, vinagre i sals junts. El posicionament de BARROER s'hi explica sol.",
      encaix: 5, prioritat: 'Alta', verificat: true,
      fonts: ['https://proveedores.com/proveedores/delicat-plural/'],
      lat: 42.0436, lng: 2.9097
    },
    {
      id: 's-025', nom: 'Deli.cat', tipus: 'Botiga gourmet', canals: ['Consumidor final'],
      ciutat: 'Girona', comarca: 'Gironès', provincia: 'Girona',
      focus: "Botiga gourmet de referència per a aficionats al producte d'alta qualitat.",
      motiu_encaix: "Botiga gourmet a la capital. Per verificar el tipus de selecció.",
      encaix: 3, prioritat: 'Mitjana', verificat: false,
      fonts: ['https://proveedores.com/vinos-gourmet/girona'],
      lat: 41.9831, lng: 2.8249
    },
    {
      id: 's-026', nom: 'Cal Formatger', tipus: 'Botiga gourmet', canals: ['Consumidor final'],
      ciutat: 'Girona', comarca: 'Gironès', provincia: 'Girona',
      adreca: 'Barri Vell',
      focus: "Formatgeria al barri vell de Girona.",
      motiu_encaix: "Formatge i oli d'acabat: maridatge natural al taulell.",
      encaix: 3, prioritat: 'Mitjana', verificat: true,
      fonts: ['https://costabrava.org/en/?p=115660'],
      lat: 41.9862, lng: 2.8255
    },
    {
      id: 's-027', nom: 'La Formatgeria Espai Gastronòmic', tipus: 'Botiga gourmet', canals: ['Consumidor final'],
      ciutat: 'Llançà', comarca: 'Alt Empordà', provincia: 'Girona',
      focus: "Formatges seleccionats i locals. Prepara safates per emportar.",
      motiu_encaix: "Clientela de costa i de temporada que compra producte local.",
      encaix: 3, prioritat: 'Mitjana', verificat: true,
      fonts: ['https://costabrava.org/en/?p=115660'],
      lat: 42.3636, lng: 3.1528
    },
    {
      id: 's-028', nom: 'El Parral', tipus: 'Botiga gourmet', canals: ['Consumidor final'],
      ciutat: 'Capmany', comarca: 'Alt Empordà', provincia: 'Girona',
      focus: "Botiga i espai d'enoturisme amb vins i productes locals de l'Alt Empordà, amb tast.",
      motiu_encaix: "Visitant que tasta i compra producte de la zona.",
      encaix: 3, prioritat: 'Mitjana', verificat: true,
      fonts: ['https://costabrava.org/en/?p=115660'],
      lat: 42.3747, lng: 2.9214
    },
    {
      id: 's-029', nom: 'Xarcuteria Selecta Solé', tipus: 'Botiga gourmet', canals: ['Consumidor final'],
      ciutat: 'Sant Feliu de Guíxols', comarca: 'Baix Empordà', provincia: 'Girona',
      focus: "Formatges artesans nacionals i internacionals, pernil (punt de venda Joselito), producte gourmet i conserves.",
      motiu_encaix: "Botiga gourmet de costa amb clientela de segona residència.",
      encaix: 3, prioritat: 'Mitjana', verificat: true,
      fonts: ['https://utemporda.com/en/place/xarcuteria-selecta-sole/5af447c3a60dc62da0465e02'],
      lat: 41.7810, lng: 3.0280
    },
    {
      id: 's-030', nom: 'Marquez Distribucions', tipus: 'Distribuïdor HORECA', canals: ['HORECA', 'Botigues'],
      ciutat: 'Sant Feliu de Guíxols', comarca: 'Baix Empordà', provincia: 'Girona',
      focus: "Distribució de begudes i productes d'alimentació a la Costa Brava des de 1975.",
      motiu_encaix: "Cartera d'hostaleria de costa, a prop de Lloret.",
      encaix: 3, prioritat: 'Mitjana', verificat: false,
      fonts: ['https://proveedores.com/vinos-gourmet/girona'],
      lat: 41.7850, lng: 3.0360
    },
    {
      id: 's-031', nom: 'Good Wine', tipus: 'Distribuïdor HORECA', canals: ['HORECA'],
      ciutat: 'Palamós', comarca: 'Baix Empordà', provincia: 'Girona',
      focus: "Distribució de begudes i productes d'alimentació elaborats.",
      motiu_encaix: "Restaurants de la Costa Brava. Per confirmar si porta gourmet de petit productor.",
      encaix: 3, prioritat: 'Mitjana', verificat: false,
      fonts: ['https://proveedores.com/vinos-gourmet/girona'],
      lat: 41.8458, lng: 3.1289
    },
    {
      id: 's-032', nom: 'Grup de Distribució Costa Brava', tipus: 'Distribuïdor HORECA', canals: ['HORECA'],
      ciutat: 'Sils', comarca: 'Selva', provincia: 'Girona', web: 'https://www.grupcostabrava.com',
      focus: "Gran distribuïdor d'hostaleria (501-1.000 treballadors). Inclou Cafè Crem.",
      motiu_encaix: "Molta capil·laritat a la costa. Massa gran per a la primera collita; útil més endavant.",
      encaix: 2, prioritat: 'Baixa', verificat: true,
      fonts: ['https://bestfoodimporters.com/company/grup-de-distribucio-costa-brava/', 'https://proveedores.com/proveedores/cafe-crem/'],
      lat: 41.8083, lng: 2.7442
    },
    {
      id: 's-033', nom: 'Coll-Verd', tipus: 'Distribuïdor gourmet', canals: ['HORECA', 'Botigues'],
      ciutat: 'Vilamalla', comarca: 'Alt Empordà', provincia: 'Girona',
      focus: "Elaboració de foie gras i productes d'ànec, i distribució de productes gourmet.",
      motiu_encaix: "Productor que també distribueix gourmet. Encaix per confirmar.",
      encaix: 2, prioritat: 'Baixa', verificat: true,
      fonts: ['https://www.paginasamarillas.es/m/gourmet/girona/', 'https://infonif.economia3.com/ficha-empresa/coll-verd-productes-del-anec-sa'],
      lat: 42.2167, lng: 2.9667
    },
    {
      id: 's-034', nom: 'Agrobotiga El Magatzem', tipus: 'Agrobotiga', canals: ['Consumidor final'],
      ciutat: 'Hostalric', comarca: 'Selva', provincia: 'Girona',
      focus: "Botiga de producte local de la Selva (nous de Sant Hilari, cigrons de Tordera).",
      motiu_encaix: "Producte local de comarca. Encaix moderat amb un condiment de disseny.",
      encaix: 2, prioritat: 'Baixa', verificat: true,
      fonts: ['https://costabrava.org/en/?p=115660'],
      lat: 41.7481, lng: 2.6361
    },

    /* ---------------- LLEIDA ---------------- */
    {
      id: 's-035', nom: 'Disaliment', tipus: 'Distribuïdor gourmet', canals: ['HORECA', 'Botigues'],
      ciutat: 'Torrefarrera', comarca: 'Segrià', provincia: 'Lleida',
      adreca: 'C. Llevant, 1 (Pol. Ind. Torrefarrera)', web: 'https://disaliment.com', telefon: '973750707',
      focus: "Distribució d'alimentació: gourmet, oli i vinagre, conserves, pasta, espècies, cafè.",
      motiu_encaix: "Té categoria d'oli i vinagre i cobreix Lleida i el Pirineu.",
      encaix: 3, prioritat: 'Mitjana', verificat: true,
      fonts: ['https://www.paginasamarillas.es/f/torrefarrera/disaliment_234798437_000000001.html', 'https://bestfoodimporters.com/company/disaliment-sl/'],
      lat: 41.6736, lng: 0.6067
    },
    {
      id: 's-036', nom: 'Especifics 2000', tipus: 'Distribuïdor HORECA', canals: ['HORECA'],
      ciutat: 'Lleida', comarca: 'Segrià', provincia: 'Lleida',
      adreca: 'Av. de la Indústria, parc. 414, nau 18', web: 'https://www.especifics2000.es', telefon: '973184041',
      focus: "Distribuïdor de producte gourmet per a restauració a Lleida, Tarragona i rodalies.",
      motiu_encaix: "Especialista gourmet per a restaurants a ponent i Tarragona.",
      encaix: 3, prioritat: 'Mitjana', verificat: true,
      fonts: ['https://bestfoodimporters.com/company/especifics-2000-s-l/'],
      lat: 41.6290, lng: 0.6420
    },
    {
      id: 's-037', nom: 'Disfran', tipus: 'Distribuïdor HORECA', canals: ['HORECA'],
      ciutat: 'Lleida', comarca: 'Segrià', provincia: 'Lleida',
      adreca: 'Pol. Camí dels Frares, C/ 0, parc. 13, nau 4', telefon: '973236974',
      focus: "Distribució per a professionals: productes gourmet, cafès d'especialitat i vins.",
      motiu_encaix: "Cartera professional a Lleida. Encaix per confirmar.",
      encaix: 2, prioritat: 'Baixa', verificat: true,
      fonts: ['https://bestfoodimporters.com/company/disfran-s-l/'],
      lat: 41.6050, lng: 0.6050
    },
    {
      id: 's-038', nom: 'Exclusivas Pinyol', tipus: 'Distribuïdor gourmet', canals: ['HORECA', 'Botigues'],
      ciutat: 'Lleida', comarca: 'Segrià', provincia: 'Lleida',
      focus: "Distribució de producte gourmet d'alta qualitat en exclusiva.",
      motiu_encaix: "Treballa marques en exclusiva: interessant si BARROER ofereix exclusivitat de zona.",
      encaix: 3, prioritat: 'Mitjana', verificat: false,
      fonts: ['https://proveedores.com/cava-gourmet/lleida-ciudad'],
      lat: 41.6200, lng: 0.6280
    },
    {
      id: 's-039', nom: 'Vinicia', tipus: 'Vinoteca', canals: ['Consumidor final'],
      ciutat: 'Lleida', comarca: 'Segrià', provincia: 'Lleida',
      focus: "Botiga de vins i caves amb aperitius gourmet i olis d'oliva de proximitat.",
      motiu_encaix: "Ja ven oli de proximitat al costat del vi.",
      encaix: 3, prioritat: 'Mitjana', verificat: false,
      fonts: ['https://wanderlog.com/place/details/9875688/vinicia--la-teva-botiga-de-vins-a-lleida'],
      lat: 41.6150, lng: 0.6230
    },

    /* ---------------- TARRAGONA ---------------- */
    {
      id: 's-040', nom: 'Rebost Català', tipus: 'Lots i regals', canals: ["Regal d'empresa", 'Online'],
      ciutat: 'Alforja', comarca: 'Baix Camp', provincia: 'Tarragona',
      focus: "Ecommerce de regals gastronòmics i lots de Nadal per a empreses amb producte 100% català. Mig centenar de productors i més de cent referències.",
      motiu_encaix: "Busca justament producte català amb personalitat. Canal directe per a l'avatar del regal.",
      encaix: 5, prioritat: 'Alta', verificat: true,
      fonts: ['https://www.diaridetarragona.com/economia/81834/lotes-navidenos-de-proximidad-20211011-0015-chdt202110110015.html'],
      lat: 41.2117, lng: 0.9739
    },
    {
      id: 's-041', nom: 'Exclusives Subirats', tipus: 'Distribuïdor HORECA', canals: ['HORECA', 'Botigues'],
      ciutat: 'Amposta', comarca: 'Montsià', provincia: 'Tarragona',
      focus: "Distribució de productes i subministraments per a hostaleria i comerços a Amposta i Tarragona, amb servei a tot Catalunya.",
      motiu_encaix: "Cobertura a les Terres de l'Ebre. Generalista.",
      encaix: 2, prioritat: 'Baixa', verificat: true,
      fonts: ['https://www.paginasamarillas.es/f/torrefarrera/disaliment_234798437_000000001.html'],
      lat: 40.7131, lng: 0.5806
    }
  ]
};
