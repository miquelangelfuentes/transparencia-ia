# Rúbrica VCER: Recomanable (89 % provisional)

**Versió avaluada:** [21a72b1](https://github.com/miquelangelfuentes/transparencia-ia-presentacions/commit/21a72b18f3b87e651ddc57a97fee80706b5c342c), 4 de desembre de 2026. Abast: generador, guia MMM, declaració d'ús d'IA i documentació. Autoavaluació tècnica de manteniment, no certificació externa. Correspondència dels tres HTML amb el desplegament públic verificada a l'auditoria 11. El criteri 5 continua sense puntuar fins a completar les comprovacions amb lector de pantalla i PowerPoint; resten pendents els permisos de reutilització del criteri 6. No es publicarà cap segell a la interfície.

## Rúbrica

| Criteri | Punts | Evidència |
|---|---:|---|
| 1. Contingut (eliminatori) | 2 | Les cinc definicions MMM mantenen la distinció original, inclòs l'esforç humà superior al nivell 1; la guia diferencia participació de la IA i qualitat. Cal mantenir la revisió humana de futures traduccions. |
| 2. Dades personals (eliminatori) | 2 | Camps opcionals, processament local, exportació sense nom, reinici i absència de codi d'analítica o enviament de dades introduïdes. |
| 3. Entendre què fa | 2 | Genera declaracions PNG/PPTX a partir de tasques classificades; l'avís del formulari i el README expliquen la persistència local i l'absència d'enviaments a serveis externs. |
| 4. Dependències | 2 | HTML, tipografies i icones locals; cap biblioteca o API remota requerida. Els enllaços externs són opcionals. |
| 5. Accessibilitat | — | Auditoria 11: 14 escaneigs axe-core sense infraccions detectades, 10/10 proves bàsiques i 39/39 ampliades per entorn, 15/15 contrastos complementaris i 6/6 variants d'exportació. Auditoria visual 3: 12/12 proves i 224 visites de focus per entorn, zoom real al 200 %. Pendent de comprovació específica amb lector de pantalla i PowerPoint. |
| 6. Material aliè | 0 | Criteri conservador: autorització favorable de l'autor per crear una versió en una altra llengua amb atribució, però no hi consta una llicència general de redistribució del codi preexistent per tercers. Tampoc s'ha acreditat explícitament l'abast de la redistribució de les variants MMM modificades. No implica una infracció demostrada. |
| 7. Rastre | 2 | DECISIONS.md, nota retrospectiva amb justificacions, i historial Git. |
| 8. Ús d'IA | 2 | Declaració a transparencia-projecte.html, contribucions i comprovacions humanes descrites, limitacions explícites. |
| 9. Llicència | 2 | Autoria de l'adaptació i enllaç GPL v3 visibles; LICENSE i LICENSE-SCOPE.md delimiten el codi propi. |
| 10. Reutilització | 2 | Codi font disponible, comentaris i CONTRIBUTING.md amb instruccions de modificació i proves. |

**Resultat:** 16/18 = 88,89 %. Els dos criteris eliminatoris obtenen 2/2. Si el criteri 5 obté 2/2 i el 6 no canvia, el resultat serà 18/20 (90 %). Només es podrà acreditar 20/20 si es verifica també el criteri 6.

## Inventari de dades i funcions

El títol, nom opcional i nota es desen amb bindText/save a localStorage; les tasques personalitzades (incloent el text introduït), classificacions, exclusions, confirmació de tasques sense IA i preferències també es desen al mateix estat. El cercador i el text d'una tasca abans d'afegir-la no es desen. El reinici elimina continguts i conserva preferències. La guia només actualitza la preferència de tema en el mateix estat. Les variants i mides de descàrrega no es desen. El PNG, ZIP i PPTX es generen al navegador; els noms de fitxer no inclouen el nom de la persona. Les dades escrites poden aparèixer al contingut exportat; l'alternativa textual és local. No s'ha detectat cap funció de còpia al porta-retalls, seguiment o enviament de formularis a un servei aliè. El servei d'allotjament pot tenir els seus propis registres tècnics, fora de l'abast del codi. Eviteu dades d'alumnat innecessàries.

## Recursos i dependències

Inventari complet de fitxers MMM: 7 variants × 5 etiquetes, amb 20 PNG (64, 128, 256, 512 px), 30 SVG (32, 64, 128, 256, 512 px i gran) i 5 PDF per variant. Total 385: 140 PNG, 210 SVG, 35 PDF. Variants: color, color-white, color-gray, color-transparent, color-inverted, black-transparent i white-transparent. El generador incorpora cinc mapes de cinc PNG; la guia incorpora els mapes invertit i amb vora grisa; la declaració enllaça un PNG local. El fitxer d'exemple SVG incorpora cinc icones MMM. Font Inter: dos subconjunts WOFF2 incrustats, SIL OFL 1.1; també s'utilitzen fonts del sistema. Favicon SVG i PNG: creació pròpia del responsable amb IA generativa, confirmada el 4/12/2026. Quatre pictogrames SVG d'interfície: Tabler Icons (maximize, list, photo i chevron-down), Paweł Kuna i col·laboradors, llicència MIT acreditada a licenses/Tabler-MIT.txt i al mateix HTML. No hi ha àudio ni vídeo incrustat. Inventari de fitxers i lectura del codi, no inspecció visual individual dels 385 fitxers.

Enllaços externs opcionals, només quan s'hi navega: learnwithai.org/ai_discloser/ (generador original); mmmlabel.tech (projecte original), quatre PNG d'exemples vb-MMMLABEL-{manmade,cyborg,piggy,lazyprompter}.png i downloads/proces.zip; welgeen.nl i technofilosofie.com (impulsors); mailto:info@technofilosofie.com (contacte); gnu.org/licenses/gpl-3.0.html (llicència); github.com/miquelangelfuentes/transparencia-ia-presentacions i els enllaços al directori mmmlabels, DECISIONS.md, LICENSE-SCOPE.md i THIRD_PARTY_NOTICES.md (codi i documentació); lnkd.in/p/d2GgV7fa (autorització). El fetch de la guia és exclusivament a fitxers del mateix web. Sense connexió, el generador funciona localment per disseny; la guia permet accedir als fitxers locals però la creació de ZIP pot fallar amb file://; els enllaços externs no funcionen.

## Evidències de permisos

- LearnWithAI: [conversa aportada pel responsable](https://lnkd.in/p/d2GgV7fa), 4/12/2026. Resposta favorable a la petició de crear una versió en una altra llengua amb citació, seguida de la precisió que seria una traducció catalana pròpia. No s'afirma que sigui una llicència GPL del codi original.
- MMM: [projecte original](https://mmmlabel.tech/) i THIRD_PARTY_NOTICES.md. Permís d'ús gratuït en qualsevol context; cal aclarir redistribució de variants modificades i traducció.
- Inter: licenses/Inter-OFL.txt.
- Codi propi: LICENSE i LICENSE-SCOPE.md.
- No s'inclou la captura de LinkedIn al repositori: conté informació de la interfície i de tercers no necessària. Es conserva l'enllaç aportat.

## Verificacions realitzades (4/12/2026)

| Prova | Resultat |
|---|---|
| Compilació sintàctica dels 4 scripts JS incrustats | Superada |
| Inventari de les 66 agrupacions de descàrrega | 330 rutes úniques, totes existents; cap fitxer MMM absent de l'inventari |
| Mapes invertits de generador i guia | Idèntics |
| Alternativa textual amb estat buit | Superada en DOM simulat |
| Alternativa textual amb estat sense IA | Superada en DOM simulat |
| Alternativa textual amb tasques, descripcions, nota, pàgina 2/3 i caràcters especials | Superada en DOM simulat |
| CRC32 amb vector estàndard 123456789 | Superada |
| ZIP STORE amb nom UTF-8, capçalera, directori central, recompte i CRC | Superada |
| Navegador real, axe-core, contrast efectiu, teclat complet, exportació real i correspondència amb GitHub Pages | Pendents; l'entorn de revisió no té accés de xarxa directe al repositori o al web |

Les proves aïllades no són una certificació d'accessibilitat ni validen l'obertura dels PPTX en PowerPoint. Les proves de navegador es poden reproduir segons tests/README.md. No s'han executat encara en aquest entorn.

## Prioritats pendents

1. Executar les proves de navegador i completar manualment teclat, lector de pantalla i contrast (també quan s'exporta amb transparència).
2. Conservar les autoritzacions explícites de reutilització del codi i de les variants de tercers.
3. Verificar el desplegament públic i obrir els fitxers PNG/PPTX en aplicacions reals; registrar resultats amb data i commit.

Aquest document és un registre de manteniment al repositori, no una menció a la interfície ni un segell VCER.

## Seguiment de proves d'accessibilitat (4/12/2026)

Versió del recurs: d5fbb8d (HTML); execucions de QA: [primera](https://github.com/miquelangelfuentes/transparencia-ia-presentacions/actions/runs/47421203916), [segona](https://github.com/miquelangelfuentes/transparencia-ia-presentacions/actions/runs/47421349302). La primera execució va superar vcer-static.mjs (4 scripts, 330 rutes, 66 grups, 3 casos de previsualització, CRC32 i ZIP correctes, mapes invertits idèntics), però la instal·lació de Chromium va fallar perquè Playwright 1.56.1 no admet Ubuntu 26.04. S'ha fixat Ubuntu 24.04 al workflow, que ara es dispara en canvis rellevants del recurs. La segona execució ha superat les proves estàtiques i ha executat Chromium. La primera anàlisi axe-core no va detectar infraccions ni resultats incomplets. Han passat la classificació amb teclat i la persistència del formulari amb alternativa textual. La prova s'ha interromput en intentar fer clic directament en un input de ràdio visualment ocult pel seu label; és un error de l'automatització, no una infracció d'accessibilitat demostrada.

### Contrast calculat a partir dels tokens CSS

Mínim dels contrastos dels colors de text respecte dels tres fons definits (bg, surface, surface-raised); fórmula de luminància relativa WCAG. No és una auditoria de tots els estats renderitzats.

| Element | Clar | Fosc | Negre |
|---|---:|---:|---:|
| Text principal | 13,83 | 12,09 | 16,74 |
| Text secundari | 6,02 | 6,09 | 7,18 |
| Text atenuat | 5,47 | 6,27 | 7,18 |
| Text de les etiquetes MMM | 5,26 | 6,55 | 8,01 |
| Vora line-strong sobre surface-raised | 1,91 | 2,21 | 1,76 |

Els textos analitzats superen 4,5:1. Les vores dels controls poden incomplir el llindar de 3:1 quan són necessàries per identificar-los; cal revisar el contrast renderitzat i corregir-lo si escau. Les comprovacions manuals amb teclat i lector de pantalla continuen pendents. No es modifica la puntuació del criteri 5 fins a disposar d'evidències suficients.

### Correccions posteriors

S'han reforçat les vores dels controls als tres temes i s'ha ajustat la jerarquia dels encapçalaments de la versió textual. La prova de canvi de tema ara actua sobre el label visible i comprova l'estat del control. L'origen del favicon ha estat confirmat pel responsable. Es manté pendent la verificació completa de navegador i lector de pantalla, i els permisos de redistribució dels materials de tercers.

Els quatre pictogrames d'interfície s'han substituït pels equivalents oficials de Tabler Icons. L'origen i la llicència MIT estan documentats; es mantenen pendents els permisos de LearnWithAI i MMM i les verificacions d'accessibilitat.

### Correcció de les incidències de la tercera auditoria

L'[execució 3](https://github.com/miquelangelfuentes/transparencia-ia-presentacions/actions/runs/47422019203) va detectar contrast insuficient als dos botons principals de la guia en els temes clar i fosc (1,57:1 i 2,4:1), desbordament de la previsualització a 390 px i resultats incomplets d'axe-core en el contrast de la previsualització i l'atribut ARIA del grup de descàrregues. Es van superar classificació amb teclat, persistència i alternativa textual, signatures de PNG i PPTX, ZIP de la guia i absència d'errors JavaScript i peticions externes. S'ha eliminat la transició de color de fons dels botons (evita contrast transitori en canviar de tema), afegit role=group al contenidor de descàrregues, establert un fons opac a la previsualització i ajustat mides mínimes, salts de línia i columnes dels controls mòbils. Les proves inclouen ara amplades de 320 i 390 px, diagnòstic de desbordament i espera de fonts i renderització. Les verificacions encara no equivalen a una certificació WCAG.

## Resultat de la sisena auditoria automatitzada (4/12/2026)

**Commit del recurs:** [571b890](https://github.com/miquelangelfuentes/transparencia-ia-presentacions/commit/571b890120038b11349ad1208efa6700d8689aa6). **Execució:** [VCER QA núm. 6](https://github.com/miquelangelfuentes/transparencia-ia-presentacions/actions/runs/47423389426), finalitzada amb èxit. Entorn: Ubuntu 24.04, Node.js 22, Playwright 1.56.1, Chromium i axe-core 4.10.3. Les proves es fan sobre el codi servit localment per HTTP, no sobre GitHub Pages.

### Auditoria axe-core (WCAG 2.0 i 2.1, A i AA)

| Escenari | Infraccions detectades | Comprovacions indeterminades |
|---|---:|---|
| generator initial | 0 | Cap |
| generator populated light | 0 | color-contrast (2 elements) |
| generator populated dark | 0 | color-contrast (2 elements) |
| generator populated black | 0 | color-contrast (2 elements) |
| generator mobile tasks 390 | 0 | Cap |
| generator mobile preview 390 | 0 | Cap |
| generator mobile tasks 320 | 0 | Cap |
| generator mobile preview 320 | 0 | color-contrast (1 elements) |
| guide mobile 320 | 0 | Cap |
| guide mobile 390 | 0 | Cap |
| guide light | 0 | Cap |
| guide dark | 0 | Cap |
| guide black | 0 | Cap |
| disclosure | 0 | Cap |

Resultat: 14 escaneigs sense infraccions detectades. Deu escaneigs sense comprovacions indeterminades; quatre amb contrast pendent de verificació. Cal comprovar el títol de previsualització i el botó Amplieu en els tres temes, i el botó Previsualització a 320 px. Una comprovació indeterminada no és una infracció confirmada ni una prova superada.

### Proves funcionals

| Prova | Resultat |
|---|---|
| keyboard classification | Superada |
| persisted form and text preview | Superada |
| PNG and PPTX downloads | Superada |
| mobile tasks 390 | Superada |
| mobile preview 390 | Superada |
| mobile tasks 320 | Superada |
| mobile preview 320 | Superada |
| guide mobile 320 | Superada |
| guide mobile 390 | Superada |
| guide ZIP download | Superada |

Total: 10/10. Cap error JavaScript, cap petició a serveis externs i cap error d'execució. Les descàrregues PNG, PPTX i ZIP s'han validat per la seva signatura binària; no s'ha comprovat l'obertura ni l'accessibilitat dels fitxers amb aplicacions d'escriptori. Les proves estàtiques també han passat.

### Verificacions finals pendents

- Revisar els contrastos que axe-core no ha pogut determinar.
- Completar el recorregut amb teclat i lector de pantalla.
- Validar visualment les exportacions PNG i PPTX, també amb fons transparent, i comprovar el PPTX amb una aplicació de presentacions.
- Verificar la correspondència amb el desplegament públic.
- Aclarir els permisos de redistribució del codi original LearnWithAI i de les etiquetes MMM modificades.

El favicon, Inter i les quatre icones Tabler tenen la procedència documentada. La puntuació continua sent provisional: 16/18 (89 %), amb el criteri 5 sense puntuar. Aquesta execució no acredita per si sola la conformitat WCAG ni modifica la puntuació del criteri 6.

El protocol ampliat i les verificacions manuals es centralitzen a [ACCESSIBILITY.md](ACCESSIBILITY.md). Els resultats nous es registraran quan les execucions hagin conclòs; no s'atribueixen proves manuals no efectuades.

## Resultats de l'auditoria 7 i revisió visual (4/12/2026)

[Execució 7](https://github.com/miquelangelfuentes/transparencia-ia-presentacions/actions/runs/47424547971), commit 355f2b6: 38/38 proves ampliades en local i 38/38 al desplegament públic; 15/15 contrasts calculats en cada entorn; tabulació de 61 controls del generador, 38 de la guia i 9 de la declaració en cada entorn. Els contrastos que axe-core havia deixat indeterminats queden resolts (mínim 6,50:1 dels elements analitzats). Els tres HTML de GitHub Pages coincideixen byte a byte amb el repositori. Sis PNG i sis PPTX per entorn validats estructuralment, amb textos alternatius i contrast de text respecte del fons previst.

S'ha descarregat l'artefacte 15889319203 de l'execució 7 i s'han inspeccionat visualment les sis exportacions PNG del desplegament públic, incloses les transparents compostes sobre el fons previst. S'han obert els sis PPTX amb LibreOffice Impress i renderitzat la primera diapositiva de cadascun. No s'observen retalls ni desplaçaments significatius en la mostra. Les icones de les categories sense tasques estan atenuades de manera intencionada, amb denominació textual visible. Les exportacions transparents fosca i negra sobre el fons blanc per defecte d'Impress tenen un contrast insuficient: cal un fons de destinació fosc. No s'ha executat el comprovador de Microsoft PowerPoint (no disponible). Tampoc no s'ha executat NVDA ni el Narrador de Windows; la inspecció AX de Chromium no els substitueix.

El workflow visual addicional comprova el zoom real de Chromium mitjançant chrome.tabs.setZoom i registra captures dels controls enfocats, amb verificació de focus visible i possibles obstruccions. Els resultats d'aquesta execució s'han de validar abans de tancar el criteri.

## Prova amb zoom real i focus de teclat

[Execució visual 1](https://github.com/miquelangelfuentes/transparencia-ia-presentacions/actions/runs/47426484294), commit 10276c6: zoom del navegador Chromium confirmat amb chrome.tabs.getZoom = 2, amplada CSS de 1280 a 640 i alçada de 761 a 380. Les tres pàgines no tenen desbordament horitzontal; la vista de previsualització i el diàleg ampliat també han superat les proves. La guia MMM (38 controls) i la declaració (9 controls) superen els recorreguts de focus al 100 % i 200 %. Al generador, la primera prova va detectar 5 camps amb contorn de focus no explícit al 100 % (la captura mostra un halo existent), i incidències de focus al 200 %: la barra inferior pot ocultar controls enfocats. El recorregut va registrar 61 controls al 100 %, 45 a Tasques i 24 a Previsualització al 200 %, amb 5, 20 i 4 observacions respectivament. S'han reforçat els contorns dels camps i afegit marge de desplaçament i un ajust de focus quan coincideix amb la barra inferior. La validació posterior resta pendent de resultat. Les captures inicials al 200 % de Playwright apareixien retallades, de manera que la prova següent usa Page.captureScreenshot de Chromium sense clip. Les mesures de zoom i les proves de posició del focus de la primera execució són independents d'aquest retall de captura.

La inspecció de l'XML del PPTX mostra que el títol és un quadre de text editable anomenat Títol, però no un marcador de posició semàntic de títol. Cal validar si el comprovador de PowerPoint el reconeix i revisar l'ordre de lectura. La primera captura AX del generador no contenia una descripció del canvas mentre la secció textual era plegada; amb la secció desplegada i contingut assignat sí que es va verificar la descripció. Cal contrastar aquest comportament amb un lector de pantalla. No s'ha afirmat que s'hagi utilitzat NVDA, el Narrador o PowerPoint.

## Revalidació del focus i del zoom (4/12/2026)

[Execució visual 2](https://github.com/miquelangelfuentes/transparencia-ia-presentacions/actions/runs/47426981021), commit 9bac7e9: **12/12 proves en local i 12/12 sobre GitHub Pages**, incloent 224 visites de focus per entorn (61 + 45 + 24 + 38 + 38 + 9 + 9), totes amb contorn visible i sense obstrucció segons les comprovacions geomètriques. Zoom natiu al 200 % confirmat a les tres pàgines (640 px d'amplada CSS, sense desbordament horitzontal). L'[auditoria general 9](https://github.com/miquelangelfuentes/transparencia-ia-presentacions/actions/runs/47426981042) supera els 14 escaneigs axe-core sense infraccions detectades, les 10 proves bàsiques i les 38 proves ampliades del desplegament públic; l'execució local supera 37/38, amb un únic timeout de descàrrega a la variant negra transparent, fet que impedeix validar una de les sis exportacions locals. El desplegament coincideix amb el commit. S'ha ampliat el temps d'espera de l'automatització de descàrregues de 15 a 45 segons i afegit diagnòstic de l'estat; no s'ha diagnosticat un defecte del generador a partir d'aquest timeout aïllat.

S'ha afegit una descripció accessible del canvas independent del desplegable, amb comprovació AX en estat plegat, desplegat i ampliat. S'ha convertit el títol de cada PPTX en un marcador semàntic de títol i situat com a primer element de lectura; es valida l'XML i no s'afirma que el comprovador de PowerPoint hagi estat executat. El control de transparència adverteix sobre el fons de destinació necessari. Les noves comprovacions encara necessiten una execució satisfactòria. Continuen pendents les proves amb un lector de pantalla de Windows i el comprovador de PowerPoint, que no són disponibles en aquest entorn.

## Auditoria 10 i diagnòstic de descàrregues (4/12/2026)

[Execució visual 3](https://github.com/miquelangelfuentes/transparencia-ia-presentacions/actions/runs/47427513560): 12/12 proves en cadascun dels dos entorns i 224 visites de focus sense incidències per entorn. [Auditoria general 10](https://github.com/miquelangelfuentes/transparencia-ia-presentacions/actions/runs/47427513520): 14 escaneigs axe-core sense infraccions detectades, 10/10 proves bàsiques, 38/39 proves ampliades en cadascun dels dos entorns. L'arbre AX valida la descripció del canvas en els tres estats (plegat, desplegat i ampliat). Les cinc variants PPTX que es van descarregar per entorn superen la validació del marcador de títol, l'XML i els textos alternatius. Els tres HTML publicats coincideixen amb el commit.

La mateixa descàrrega (PNG negre transparent, onzena del recorregut) va excedir 45 segons en tots dos entorns, mentre el generador indicava que havia creat la imatge. El patró és compatible amb el límit de ràfegues de Blink: 10 sol·licituds i interval de reinici d'un segon (vegeu [kBurstDownloadLimit i ShouldThrottleDownload al codi font de Chromium](https://chromium.googlesource.com/chromium/src/+/20b282181eb210b1feaffcf88bdcc6c3be8c0727/third_party/blink/renderer/core/frame/local_frame.cc)). S'ha ajustat l'automatització perquè deixi un mínim de 1,2 segons entre descàrregues completades i l'acció següent; la hipòtesi encara s'ha de confirmar amb la nova execució. No s'ha alterat el generador per aquest motiu. S'ha reforçat la validació de contrast dels PPTX: ara la prova falla si qualsevol text queda per sota de 4,5:1 sobre el fons previst.

## Resultat final de l'auditoria automatitzada 11 (4/12/2026)

[Execució VCER QA 11](https://github.com/miquelangelfuentes/transparencia-ia-presentacions/actions/runs/47428433670), commit [21a72b1](https://github.com/miquelangelfuentes/transparencia-ia-presentacions/commit/21a72b18f3b87e651ddc57a97fee80706b5c342c): tots els passos han finalitzat correctament. L'ajust del ritme de descàrrega ha eliminat el timeout de les proves anteriors. No s'ha modificat el generador per aquest motiu.

| Verificació | Local | Web públic |
|---|---:|---:|
| Proves estàtiques | Superades | No escau |
| Escaneigs axe-core sense infraccions detectades | 14/14 | No executats en aquesta fase |
| Proves funcionals bàsiques | 10/10 | No executades en aquesta fase |
| Proves ampliades | 39/39 | 39/39 |
| Contrast calculat de la interfície | 15/15 | 15/15 |
| Variants PNG i PPTX descarregades i validades | 6/6 de cada format | 6/6 de cada format |
| Errors JavaScript i peticions externes en les proves | 0 | 0 |

Els quatre escaneigs amb comprovacions de contrast indeterminades d'axe-core queden coberts pels càlculs complementaris. Els sis PPTX de cada entorn superen la validació d'integritat ZIP i XML, del marcador semàntic de títol en primera posició, dels textos alternatius i del contrast textual mínim de 4,5:1 sobre el fons previst. Els tres HTML de GitHub Pages coincideixen byte a byte amb el commit. La descripció accessible del canvas supera la comprovació AX en estat plegat, desplegat i ampliat.

La darrera auditoria visual del mateix codi HTML ([execució visual 3](https://github.com/miquelangelfuentes/transparencia-ia-presentacions/actions/runs/47427513560), commit 896feda) obté 12/12 proves i 224 visites de focus sense incidències per entorn, inclòs el zoom natiu al 200 %. El commit 21a72b1 només modifica les proves i la documentació, no els HTML.

**Conclusió:** es tanca la fase de correccions tècniques, sense incidències automatitzades confirmades pendents. No es declara conformitat WCAG completa ni es dona per feta una prova amb NVDA, el Narrador de Windows o el comprovador de PowerPoint. La revisió visual amb Impress i PNG correspon a la mostra anterior; les exportacions transparents requereixen un fons de destinació adequat. El criteri VCER 5 continua sense puntuar en espera de les comprovacions específiques pendents; el criteri 6 conserva la puntuació anterior fins que s'acreditin els permisos. No s'incorpora cap segell públic.
