# Verificació d'accessibilitat

Autoavaluació interna del recurs, no certificació WCAG. Data: 4 de desembre de 2026 (actualitzat el 5 de desembre de 2026).

## Evidència prèvia confirmada

[Auditoria 6](https://github.com/miquelangelfuentes/transparencia-ia-presentacions/actions/runs/47423389426), commit 571b890: 14 escaneigs axe-core WCAG 2.0/2.1 A/AA sense infraccions detectades, 10 proves funcionals superades, cap error JavaScript i cap petició a serveis externs. Quatre escaneigs amb comprovacions de contrast indeterminades. Vegeu [evaluacion-vcer.md](evaluacion-vcer.md).

## Proves ampliades

El workflow VCER QA executa tests/vcer-extended.mjs localment i sobre GitHub Pages, tests/validate-exports.py per comprovar fitxers i tests/check-deployment.py per comparar els tres HTML amb el commit. Els artefactes contenen els contrastos calculats a partir dels estils computats, recorreguts de focus, arbre AX de Chromium, fitxers PNG/PPTX i informe d'XML. Els contrasts de text exportat es calculen sobre el fons previst; amb transparència cal verificar el fons de destinació. No s'equipara l'arbre AX amb una prova d'un lector de pantalla. Les proves de teclat automatitzades no equivalen a una comprovació humana exhaustiva. Els PPTX es validen estructuralment, no amb PowerPoint.

## Estat de les comprovacions específiques

| Comprovació | Estat | Evidència necessària |
|---|---|---|
| NVDA o Narrador de Windows | Pendent | Anuncis de controls i canvis de classificació, lectura de la versió textual, diàlegs i descàrregues |
| Focus i ús complet amb teclat | Verificat amb proves de navegador | 224 visites de focus per entorn, amb contorn i sense obstruccions en la mostra; no equival a una revisió humana exhaustiva |
| Zoom real del navegador al 200 % | Superat | Chromium: tres pàgines sense desbordament horitzontal, inclosa la previsualització |
| PNG i PPTX | Superat a PowerPoint i en revisió visual (amb avís de fons transparent) | Les 6 variants (temes clar `#edf2f5`, fosc `#001824` i negre `#000000`, en opac i transparent) i la variant amb marc passen el comprovador de Microsoft PowerPoint 16.0 Build 20625 amb 0 incidències; les exportacions fosques i negres transparents requereixen fons fosc de destinació |

Anoteu la data, el navegador/lector o aplicació, el commit, els passos i el resultat. No s'atribueix cap comprovació manual al responsable fins que la confirmi. El criteri VCER 5 es manté pendent fins a disposar d'evidències suficients. Referència: [WCAG 2.2](https://www.w3.org/TR/WCAG22/). El subconjunt d'axe-core configurat no cobreix tots els criteris WCAG 2.2.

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

**Conclusió de l'auditoria 11 (abans de la verificació amb Microsoft PowerPoint):** es tanca la fase de correccions tècniques, sense incidències automatitzades confirmades pendents. No es declara conformitat WCAG completa ni es dona per feta una prova amb NVDA, el Narrador de Windows o el comprovador de PowerPoint. La revisió visual amb Impress i PNG correspon a la mostra anterior; les exportacions transparents requereixen un fons de destinació adequat. El criteri VCER 5 continua sense puntuar en espera de les comprovacions específiques pendents; el criteri 6 conserva la puntuació anterior fins que s'acreditin els permisos. No s'incorpora cap segell públic.

## Verificació amb Microsoft PowerPoint i UIA de Windows (4/12/2026)

1. **Microsoft PowerPoint 16.0 Build 20625 (totes les variants PPTX)**: exportades des de Microsoft Edge `158.0.4370.45` les 6 variants del generador `index.html` (temes clar, fosc i negre, amb fons opac i transparent) més una variant amb marc a les icones. L'script `tests/validate-exports.py` confirma les 6 variants principals amb tots els textos a contrast igual o superior a `4,5:1` sobre el fons previst (`#edf2f5`, `#001824` i `#000000`). En obrir totes 7 presentacions amb Microsoft PowerPoint, totes es carreguen amb marcador semàntic de títol en primera posició, text alternatiu a les icones MMM i marcatge decoratiu (`adec:decorative`) a la línia de l'eix horitzontal i als marcs opcionals; l'Asistente de accesibilidad indica **0 problemes** a totes les categories (contrast de text, text alternatiu, títols, ordre de lectura, taules i accés programàtic).
2. **Inspecció visual de renderitzats i PNG**: revisats visualment els 7 renderitzats generats per PowerPoint (`1920x1080`) i les composicions dels 3 PNG transparents (`clar`, `fosc` i `negre`) sobre el seu fons previst, sense retalls ni solapaments. Es confirma visualment que els `.pptx` transparents `fosc` i `negre` sobre el fons blanc per defecte de PowerPoint requereixen aplicar un fons fosc a la diapositiva de destinació per mantenir la llegibilitat (el comprovador automàtic de PowerPoint no ho marca com a error).
3. **Capa UI Automation (UIA) de Windows a Microsoft Edge `158.0.4370.45`**: inspeccionat l'arbre UIA (`UIAutomationCore.dll`) sobre el generador (`index.html`), la guia d'etiquetes (`mmmlabel.html`) i la declaració d'ús d'IA (`transparencia-projecte.html`). S'hi exposen la descripció accessible del llenç de previsualització i del diàleg ampliat, les 4 regions `aria-live="polite"`, els 3 selectors de descàrrega de la guia i l'estructura d'encapçalaments i enllaços. Aquesta inspecció tècnica no substitueix una prova humana amb **NVDA o Narrador de Windows**, que continua pendent per completar l'avaluació del criteri de manteniment VCER 5 (definit a [evaluacion-vcer.md](evaluacion-vcer.md)).

## Revalidació automatitzada posterior (5/12/2026)

Els canvis posteriors fins al commit [`a4429b0`](https://github.com/miquelangelfuentes/transparencia-ia-presentacions/commit/a4429b0) —vora grisa `#505050` en tema clar, categories MMM en una sola columna a mòbil (`≤ 860 px`) i comptadors en una sola línia, redacció de l'eix «menys / més mediació de la IA» i de les descripcions amb «l'equip autor», exportació PPTX en quadres editables per paràgrafs (`paraBox`), passos numerats (`1.`, `2.`, `3.`) i botó d'alt contrast per a la guia MMM a la capçalera— han superat les dues execucions automàtiques de GitHub Actions:

- **[VCER QA (`47499625199`)](https://github.com/miquelangelfuentes/transparencia-ia-presentacions/actions/runs/47499625199)**: proves estàtiques, escaneigs `axe-core`, comprovacions de disposició mòbil i comptadors en una línia, proves ampliades en local i sobre GitHub Pages, comparació del desplegament i validació XML/contrast dels sis PNG i sis PPTX exportats (superat).
- **[Visual accessibility and real browser zoom (`47499625236`)](https://github.com/miquelangelfuentes/transparencia-ia-presentacions/actions/runs/47499625236)**: zoom real al 200 % i recorreguts de focus de teclat sense obstruccions en local i sobre GitHub Pages (superat).

La revalidació manual en Microsoft PowerPoint després de la conversió a quadres editables per paràgrafs (commit `13c16e2`) i la prova humana amb **NVDA o Narrador de Windows** continuen pendents.
