# Transparència en l'ús de la IA

Generador de diapositives per explicar com s'ha utilitzat la intel·ligència artificial generativa en l'elaboració d'una presentació. Adaptació al català del [generador de LearnWithAI.org](https://learnwithai.org/ai_discloser/), basat en les etiquetes [Me & My Machine (MMM)](https://mmmlabel.tech).

**[Obriu el generador](https://miquelangelfuentes.github.io/transparencia-ia-presentacions/)** - **[Més informació sobre les etiquetes MMM](https://miquelangelfuentes.github.io/transparencia-ia-presentacions/mmmlabel.html)** (traducció al català de `mmmlabel.tech`)

## Com funciona

1. Introduïu, si voleu, el títol de la presentació, el vostre nom i una nota complementària.
2. Feu clic en cada tasca per assignar-li una de les cinc etiquetes MMM, inclosa «Sense IA». També podeu arrossegar les tasques a les columnes, etiquetar blocs sencers o afegir tasques personalitzades. El recompte indica quantes tasques heu resolt. Podeu plegar els blocs per centrar-vos en les tasques que us interessen.
3. Marqueu com a «No aplicable» les tasques que no formen part de la presentació. Si heu fet totes les tasques aplicables restants sense IA, confirmeu-ho a la casella del tercer pas. Una tasca sense etiquetar no és, per si sola, una declaració de treball sense IA.
4. Trieu les opcions de la diapositiva i descarregueu-la en PNG o PPTX editable.

Amb el teclat, premeu Tab per seleccionar una tasca, 0–4 per assignar-hi un nivell, N per marcar-la com a no aplicable i Supr o Retrocés per retirar-ne l'etiqueta.

## Personalització i exportació

Podeu triar el registre formal o informal, el format 16:9 o 4:3, la tipografia Inter o del sistema i el tema de la diapositiva (fosc, negre o clar). El tema de la interfície és independent i, per defecte, segueix la configuració del sistema. També podeu exportar amb fons transparent o incloure les descripcions de les etiquetes. El botó «Amplieu» obre una previsualització amb zoom del 100 % al 200 %. En pantalles petites, la navegació inferior permet alternar entre les tasques i la previsualització.

Si totes les tasques d'un bloc tenen la mateixa etiqueta, l'opció d'agrupació permet mostrar-les amb el nom del bloc. Sense aquesta opció, es mantenen els noms de les tasques. Quan no caben en una sola diapositiva, el generador les reparteix en diverses diapositives numerades, que podeu consultar a la previsualització. El PPTX inclou totes les diapositives i l'exportació PNG genera un ZIP amb una imatge per diapositiva si n'hi ha més d'una.

## Escala d'etiquetes

| Nivell | Versió informal | Versió formal | Descripció |
| :---: | :--- | :--- | :--- |
| 0 | De collita pròpia | Sense IA | Elaborat sense utilitzar IA generativa. |
| 1 | Un cop de mà | Amb suport de la IA | La IA ha donat suport a la tasca, però les persones usuàries han fet la major part de la feina. |
| 2 | Colze a colze | Cocreació | Les persones usuàries i la IA han contribuït a elaborar i revisar el contingut en un procés iteratiu. |
| 3 | A collibè | Majoritàriament IA | La IA ha fet la major part de la feina sota l'orientació de les persones usuàries, que n'han seleccionat el resultat. |
| 4 | En safata | Gairebé íntegrament IA | La IA ha generat el contingut amb indicacions i retocs mínims de les persones usuàries. Ha pres gairebé totes les decisions. |

El nivell 0 es pot assignar a cada tasca individualment. La casella de confirmació del tercer pas permet declarar que les tasques aplicables que queden sense etiquetar s'han fet sense IA. Si assigneu explícitament el nivell 0, l'exportació incorpora la columna corresponent. «No aplicable» exclou una tasca de la declaració i no és un nivell MMM.

## Exemple d'ús

En una presentació, podeu haver verificat les fonts sense IA, revisat el text amb el seu suport i generat algunes imatges gairebé íntegrament amb IA. Assigneu «Amb suport de la IA» al text de les diapositives i «Gairebé íntegrament IA» a les imatges. Marqueu les tasques absents de la presentació com a no aplicables i confirmeu la resta només si realment les heu fet sense IA.

[Exemple il·lustratiu de diapositiva (SVG)](examples/diapositiva-exemple.svg). Representació vectorial del mateix esquema de renderització, no una captura del navegador.

## Ús en local i privacitat

Descarregueu el repositori i obriu [`index.html`](index.html) en un navegador modern (i [`mmmlabel.html`](mmmlabel.html) per a la traducció completa de `mmmlabel.tech`). Els fitxers contenen la tipografia Inter i les icones MMM incrustades. No necessita servidor ni connexió a Internet. Les seleccions es desen localment al navegador amb `localStorage`; el formulari i els fitxers exportats es processen al dispositiu.

Per allotjar-lo amb GitHub Pages, seleccioneu la branca `main` i la carpeta arrel a Settings → Pages.

## Crèdits i reutilització

- Generador original: [LearnWithAI.org](https://learnwithai.org/ai_discloser/), iniciativa de la Universitat de Maine.
- Etiquetes i icones: [Me & My Machine](https://mmmlabel.tech), iniciativa de Fontys University of Applied Sciences, welgeen i technofilosofie.com. El web original indica que es poden utilitzar gratuïtament en qualsevol context.
- Tipografia Inter: Rasmus Andersson, [SIL Open Font License 1.1](https://openfontlicense.org/).

Les aportacions pròpies a l'adaptació es publiquen sota la llicència MIT amb l'abast delimitat a [LICENSE](LICENSE). Aquesta llicència no s'estén als recursos de tercers. Consulteu [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) abans de redistribuir o modificar el conjunt.
