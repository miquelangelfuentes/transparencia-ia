# Transparència en l'ús de la IA

Generador de diapositives per explicar com s'ha utilitzat la intel·ligència artificial generativa en l'elaboració d'una presentació. Adaptació al català del [generador de LearnWithAI.org](https://learnwithai.org/ai_discloser/), basat en les etiquetes [Me & My Machine (MMM)](https://mmmlabel.tech).

**[Obriu el generador](https://miquelangelfuentes.github.io/transparencia-ia-presentacions/)** - **[Més informació sobre les etiquetes MMM](https://miquelangelfuentes.github.io/transparencia-ia-presentacions/mmmlabel.html)** (traducció al català de `mmmlabel.tech`)

Adaptació catalana: Miquel Àngel Fuentes Arjona. Consulteu la [declaració d’ús d’IA](transparencia-projecte.html), el [registre de decisions](DECISIONS.md) i la [guia de manteniment](CONTRIBUTING.md).

## Com funciona

1. Introduïu, si voleu, el títol de la presentació, el vostre nom i una nota complementària.
2. Feu clic en cada tasca per assignar-li una de les quatre etiquetes que indiquen l'ús de la IA. També podeu arrossegar les tasques a les columnes, etiquetar blocs sencers o afegir tasques personalitzades. El recompte indica quantes tasques heu resolt. Podeu plegar els blocs per centrar-vos en les tasques que us interessen.
3. Marqueu com a "No aplicable" les tasques que no formen part de la presentació. Si heu fet totes les tasques aplicables restants sense IA, confirmeu-ho a la casella del tercer pas. La casella permet afegir l'etiqueta "Sense IA" a la diapositiva.
4. Trieu les opcions de la diapositiva i descarregueu-la en PNG o PPTX editable.

Amb el teclat, premeu Tab per seleccionar una tasca, 1–4 per assignar-hi un nivell, N per marcar-la com a no aplicable i 0, Supr o Retrocés per retirar-ne l'etiqueta.

## Personalització i exportació

Podeu triar el registre formal, informal o personalitzat (per nivell), el format 16:9 o 4:3, la tipografia Inter o del sistema, el tema de la diapositiva (fosc, negre o clar) i el color de la vora de les icones (segons el tema, blanca, negra, grisa, transparent o invertida). L'opció «Segons el tema» utilitza la vora grisa (`#505050`) en tema clar i la variant invertida en temes fosc i negre. El tema de la interfície és independent i, per defecte, segueix la configuració del sistema. També podeu exportar amb fons transparent, afegir un marc discret (`1 px`) a les icones o incloure les descripcions de les etiquetes. El botó «Amplieu» obre una previsualització amb zoom del 100 % al 200 %. En pantalles estretes (fins a `860 px`), les quatre categories MMM s'apilen en una sola columna amb l'eix vertical de mediació de la IA, i la navegació inferior permet alternar entre les tasques i la previsualització.

Si totes les tasques d'un bloc tenen la mateixa etiqueta, l'opció d'agrupació permet mostrar-les amb el nom del bloc. Sense aquesta opció, es mantenen els noms de les tasques. Quan no caben en una sola diapositiva, el generador les reparteix en diverses diapositives numerades, que podeu consultar a la previsualització. El PPTX inclou totes les diapositives amb marcador semàntic de títol, formes auxiliars marcades com a decoratives i els textos multilínia (subtítol, etiquetes, descripcions, llista de tasques de cada columna i nota) exportats en quadres de text editables per paràgrafs; l'exportació PNG genera un ZIP amb una imatge per diapositiva si n'hi ha més d'una.

## Escala d'etiquetes

| Etiqueta | Nivell | Versió informal | Versió formal | Descripció |
| :---: | :---: | :--- | :--- | :--- |
| <img src="mmmlabels/MMMLABELS-color-inverted/png/512px/manmade-color-inverted.png" alt="Sense IA" width="64"> | 0 | De collita pròpia | Sense IA | Elaborat sense utilitzar IA generativa. |
| <img src="mmmlabels/MMMLABELS-color-inverted/png/512px/handyman-color-inverted.png" alt="Amb suport de la IA" width="64"> | 1 | Un cop de mà | Amb suport de la IA | La IA ha donat suport en tasques auxiliars, mentre que l'equip autor ha assumit el gruix de l'elaboració i les decisions. |
| <img src="mmmlabels/MMMLABELS-color-inverted/png/512px/cyborg-color-inverted.png" alt="Cocreació" width="64"> | 2 | Colze a colze | Cocreació | L'equip autor i la IA han contribuït a elaborar i revisar el contingut en un procés iteratiu. |
| <img src="mmmlabels/MMMLABELS-color-inverted/png/512px/piggybacker-color-inverted.png" alt="Majoritàriament IA" width="64"> | 3 | A collibè | Majoritàriament IA | La IA ha creat la major part del contingut. Hi ha hagut múltiples indicacions, reformulacions i seleccions dels resultats. |
| <img src="mmmlabels/MMMLABELS-color-inverted/png/512px/lazyprompter-color-inverted.png" alt="Gairebé íntegrament IA" width="64"> | 4 | En safata | Gairebé íntegrament IA | La IA ha generat el contingut amb indicacions i retocs mínims de l'equip autor. La IA ha pres gairebé totes les decisions. |

El nivell 0 s'incorpora a la diapositiva mitjançant la casella del tercer pas, si totes les tasques que queden sense etiquetar s'han fet sense IA generativa. No s'assigna individualment. "No aplicable" exclou una tasca de la diapositiva i no és un nivell MMM.

## Exemple d'ús

En una presentació, podeu haver verificat les fonts sense IA, revisat el text amb el seu suport i generat algunes imatges gairebé íntegrament amb IA. Assigneu "Amb suport de la IA" al text de les diapositives i "Gairebé íntegrament IA" a les imatges. Marqueu les tasques absents de la presentació com a no aplicables i confirmeu la resta només si realment les heu fet sense IA.

[Exemple il·lustratiu de diapositiva (SVG)](examples/diapositiva-exemple.svg). Representació vectorial del mateix esquema de renderització, no una captura del navegador.

## Ús en local i privacitat

Descarregueu el repositori i obriu [`index.html`](index.html) en un navegador modern (i [`mmmlabel.html`](mmmlabel.html) per a la traducció completa de `mmmlabel.tech`). Els fitxers contenen la tipografia Inter i les icones MMM incrustades. El paquet complet es troba a [`mmmlabels/`](mmmlabels/): 385 fitxers en set variants (color amb vora negra, color amb vora blanca, color amb vora grisa #505050, color amb marc i dibuixos transparents, color invertit amb interior transparent, negre transparent i blanc transparent), en PNG (64, 128, 256 i 512 px), SVG (32, 64, 128, 256 i 512 px i format gran) i PDF. La [guia MMM](https://miquelangelfuentes.github.io/transparencia-ia-presentacions/mmmlabel.html#descarregues) permet descarregar cada etiqueta o generar un ZIP amb una selecció o amb el paquet complet. Les descàrregues ZIP es creen al navegador amb fitxers del mateix web i requereixen obrir-lo per HTTP(S); si s'obre l'HTML directament des del disc, les imatges continuen disponibles a la carpeta `mmmlabels/`. Les pàgines no carreguen recursos d'Internet per funcionar; els enllaços de crèdits i dels exemples originals són referències externes opcionals. No necessita servidor ni connexió a Internet. El títol, el nom opcional, la nota, les tasques personalitzades, la classificació i les preferències es desen al navegador amb `localStorage`; el formulari i els fitxers exportats es processen al dispositiu. El reinici elimina els continguts i conserva les preferències. En dispositius compartits, eviteu dades personals i reinicieu el formulari. Podeu exportar sense nom. La versió textual de cada diapositiva es troba sota la previsualització.

La variant amb vora grisa utilitza `#505050` en el tema clar: contrast de 8,06:1 sobre blanc i d'almenys 3,51:1 sobre els cinc colors MMM. Els PNG i PDF es regeneren des dels SVG, i els PNG de 512 px s'incrusten a les dues pàgines per conservar el funcionament fora de línia.

Per allotjar-lo amb GitHub Pages, seleccioneu la branca `main` i la carpeta arrel a Settings → Pages.

## Crèdits i reutilització

- Generador original: [LearnWithAI.org](https://learnwithai.org/ai_discloser/), iniciativa de la Universitat de Maine.
- Etiquetes i icones: [Me & My Machine](https://mmmlabel.tech), iniciativa de Fontys University of Applied Sciences, welgeen i technofilosofie.com. El web original indica que es poden utilitzar gratuïtament en qualsevol context.
- Tipografia Inter: Rasmus Andersson, [SIL Open Font License 1.1](https://openfontlicense.org/).
- Icones d'interfície: [Tabler Icons](https://github.com/tabler/tabler-icons), Paweł Kuna i col·laboradors, [llicència MIT](licenses/Tabler-MIT.txt). S'incrusten quatre SVG sense dependències remotes.
- Favicon: creació pròpia del responsable de l'adaptació amb IA generativa.

El codi font propi de l'adaptació es publica sota la [GNU General Public License v3.0](LICENSE) (GPL-3.0-only), amb l'abast especificat a [LICENSE-SCOPE.md](LICENSE-SCOPE.md). Els recursos de tercers mantenen les seves llicències i condicions. Consulteu [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) abans de redistribuir o modificar el conjunt: l’autor ha donat una resposta favorable a la petició de crear una versió en una altra llengua amb citació de l’original ([conversa de LinkedIn](https://lnkd.in/p/d2GgV7fa), 4/12/2026). El permís específic per redistribuir el codi original sota una llicència lliure no consta a la conversa aportada. Les versions anteriors distribuïdes sota MIT conserven els permisos concedits ([avís MIT original](licenses/MIT-previous.txt)).
