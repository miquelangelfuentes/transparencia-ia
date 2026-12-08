# Transparència en l'ús de la IA

Generador de diapositives per explicar com s'ha utilitzat la intel·ligència artificial generativa en l'elaboració d'una presentació. Adaptació al català del [generador de LearnWithAI.org](https://learnwithai.org/ai_discloser/), basat en les etiquetes [Me & My Machine (MMM)](https://mmmlabel.tech).

**[Obriu el generador](https://miquelangelfuentes.github.io/transparencia-ia/)** - **[Més informació sobre les etiquetes MMM](https://miquelangelfuentes.github.io/transparencia-ia/mmmlabel.html)** (traducció al català de `mmmlabel.tech`)

Adaptació catalana: Miquel Àngel Fuentes Arjona. Consulteu la [declaració d’ús d’IA](transparencia-projecte.html), el [registre de decisions](DECISIONS.md) i la [guia de manteniment](CONTRIBUTING.md).

## Com funciona

1. Introduïu, si voleu, el títol de la presentació, el vostre nom i una nota complementària.
2. Feu clic en cada tasca per assignar-li una de les quatre etiquetes que indiquen l'ús de la IA. També podeu arrossegar les tasques a les columnes, etiquetar blocs sencers o afegir tasques personalitzades. El recompte indica quantes tasques heu resolt. Podeu plegar els blocs per centrar-vos en les tasques que us interessen.
3. Marqueu com a "No aplicable" les tasques que no formen part de la presentació. Si heu fet totes les tasques aplicables restants sense IA, confirmeu-ho a la casella del tercer pas. La casella permet afegir l'etiqueta "Sense IA" a la diapositiva.
4. Trieu les opcions de la diapositiva i descarregueu-la en PNG o PPTX editable.

Amb el teclat, premeu Tab per seleccionar una tasca, 1–4 per assignar-hi un nivell, N per marcar-la com a no aplicable i 0, Supr o Retrocés per retirar-ne l'etiqueta.

## Personalització i exportació

Podeu triar el registre formal, informal o personalitzat (per nivell), el format 16:9 o 4:3, la tipografia Inter o del sistema, el tema de la diapositiva (fosc, negre o clar) i la vora de les icones (segons el tema, blanca, negra, grisa, transparent o invertida). L'opció «Segons el tema» aplica la vora grisa en tema clar i la variant invertida en temes fosc i negre. El tema de la interfície és independent i segueix la configuració del sistema per defecte. També podeu exportar amb fons transparent, afegir un marc discret (`1 px`) a les icones o incloure les descripcions de les etiquetes. El botó «Amplieu» obre una previsualització amb zoom fins al 200 %, i sota la previsualització es mostra la versió textual de cada diapositiva. En pantalles petites, les quatre columnes s'apilen verticalment i la barra inferior alterna entre les tasques i la previsualització.

Si totes les tasques d'un bloc comparteixen etiqueta, l'opció d'agrupació permet mostrar-les amb el nom del bloc. Quan no caben en una sola diapositiva, el generador les reparteix en diverses diapositives numerades. El PPTX inclou totes les diapositives i l'exportació PNG genera un ZIP amb una imatge per diapositiva si n'hi ha més d'una.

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

[Exemple il·lustratiu de diapositiva (SVG)](examples/diapositiva-exemple.svg).

## Ús en local i privacitat

Per fer-lo servir sense connexió, descarregueu el repositori i obriu [`index.html`](index.html) o [`mmmlabel.html`](mmmlabel.html) al navegador: la tipografia Inter i les icones MMM hi són incrustades i no es carrega cap recurs extern. El paquet complet d'etiquetes (PNG, SVG i PDF en set variants) és a [`mmmlabels/`](mmmlabels/) i també es pot descarregar des de la [guia MMM](https://miquelangelfuentes.github.io/transparencia-ia/mmmlabel.html#descarregues).

Totes les dades del formulari, la classificació i les preferències es desen únicament al navegador (`localStorage`) i els fitxers exportats es generen al dispositiu, sense enviar res a cap servidor. El nom és opcional i el botó de reinici esborra els continguts conservant les preferències; en dispositius compartits, eviteu dades personals i reinicieu el formulari en acabar.

## Crèdits i reutilització

Les traduccions al català i els gràfics adaptats de les etiquetes MMM es publiquen sota la llicència [Creative Commons Reconeixement 4.0 Internacional (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/deed.ca), amb el vistiplau per escrit de Rens van der Vorst del 7 de desembre de 2026. La llicència no s’estén als fitxers originals sense modificar ni al codi.

Atribució per copiar:

> [Me & My Machine (MMM)](https://mmmlabel.tech/), de Fontys University of Applied Sciences, welgeen i technofilosofie.com. Traducció al català i adaptació gràfica de Miquel Àngel Fuentes Arjona. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ca).

[Descarregueu l’atribució en text pla](mmmlabels/ATRIBUCIO.txt).

- Generador original: [LearnWithAI.org](https://learnwithai.org/ai_discloser/), iniciativa de la Universitat de Maine.
- Etiquetes i icones: [Me & My Machine](https://mmmlabel.tech), iniciativa de Fontys University of Applied Sciences, welgeen i technofilosofie.com. El web original indica que es poden utilitzar gratuïtament en qualsevol context. El 7 de desembre de 2026, Rens van der Vorst (technofilosofie.com) va concedir per escrit permís per a la traducció catalana, les variants gràfiques i la seva integració i distribució dins d’aquest projecte educatiu no comercial.
- Tipografia Inter: Rasmus Andersson, [SIL Open Font License 1.1](https://openfontlicense.org/).
- Icones d'interfície: [Tabler Icons](https://github.com/tabler/tabler-icons), Paweł Kuna i col·laboradors, [llicència MIT](licenses/Tabler-MIT.txt).
- Favicon: creació pròpia del responsable de l'adaptació amb IA generativa.

El codi font propi de l'adaptació es publica sota la [GNU General Public License v3.0](LICENSE) (GPL-3.0-only), amb l'abast especificat a [LICENSE-SCOPE.md](LICENSE-SCOPE.md). Els recursos de tercers mantenen les seves llicències i condicions. Consulteu [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) abans de redistribuir o modificar el conjunt. Pel que fa al generador original, Jon Ippolito ha donat una resposta favorable a la petició de crear una versió en una altra llengua amb citació de l’original ([conversa de LinkedIn](https://lnkd.in/p/d2GgV7fa), 4/12/2026). El permís específic per redistribuir el codi original sota una llicència lliure no consta a la conversa aportada. Les versions anteriors distribuïdes sota MIT conserven els permisos concedits ([avís MIT original](licenses/MIT-previous.txt)).
