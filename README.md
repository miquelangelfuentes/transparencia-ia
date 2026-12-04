# Generador de diapositives de transparència d'IA

Adaptació en català del generador de diapositives de transparència sobre l'ús de la intel·ligència artificial generativa de [LearnWithAI.org](https://learnwithai.org/ai_discloser/), basat en les etiquetes **Me & My Machine** ([mmmlabel.tech](https://mmmlabel.tech)).

## Com funciona

1. **Dades de la presentació (opcional):** afegiu el títol, el vostre nom i una nota breu.
2. **Classificació de tasques:** partiu d'una llista de tasques habituals d'una presentació (agrupades en blocs com recerca, planificació, redacció, elements visuals o accessibilitat) o afegiu-ne de pròpies; per a cadascuna on hagi intervingut la IA, feu-hi clic per triar-ne el nivell, arrossegueu-la fins a la columna d'etiqueta corresponent o premeu `1`–`4` per assignar-li un nivell (`0` per tornar-la a *Sense etiquetar*).
3. **Confirmació i exportació:** marqueu si la resta de tasques s'han creat sense IA (això afegeix una línia final de confirmació a la diapositiva), trieu el registre (**Formal** o **Informal**), el format (`16:9` o `4:3`), la tipografia (**Inter** o **Sistema**) i el tema (**Fosc**, **Negre**, **Clar** o fons transparent), i opcionalment si voleu mostrar la descripció de cada etiqueta a la diapositiva; finalment, descarregueu la diapositiva en **PNG** o en **PPTX** editable (també podeu reiniciar-ho tot amb *Torneu a començar*).

## Característiques

- **Fitxer HTML únic i autònom ([`index.html`](index.html)):** inclou la tipografia *Inter* i les icones *Me & My Machine* incrustades en base64; funciona directament obrint-lo en qualsevol navegador modern, sense servidor ni connexió.
- **Exportació en PNG i PPTX editable:** genera directament al navegador tant imatges PNG fidels a la previsualització com presentacions `.pptx` editables compatibles amb PowerPoint, Google Slides i LibreOffice Impress.
- **Doble registre lingüístic:** permet alternar entre la **versió formal** (per defecte) i la **versió informal** dels noms de les etiquetes, acompanyats d'una descripció explicativa a la interfície.
- **Cerca i accessibilitat:** filtre de cerca sense distinció d'accents i navegació completa amb teclat.
- **Persistència local:** desa automàticament les seleccions al navegador mitjançant `localStorage`.

## Escala d'etiquetes

Les columnes *Versió informal* i *Versió formal* són els noms que apareixen a la diapositiva (segons el registre triat), i la *Descripció* es mostra com a text explicatiu a la interfície (i opcionalment també a la diapositiva). El nivell `0` s'aplica opcionalment al pas 3 per declarar que la resta de tasques sense etiquetar s'han fet sense IA.

| Nivell | Versió informal | Versió formal | Descripció |
| :---: | :--- | :--- | :--- |
| 0 | De collita pròpia | Sense IA | Creat sense IA generativa. |
| 1 | Un cop de mà | Amb suport de la IA | La IA hi ha ajudat, però el gruix de la feina s'ha fet de manera humana. |
| 2 | Colze a colze | Cocreació | S'ha anat construint conjuntament amb la IA, iteració rere iteració. |
| 3 | A collibè | Majoritàriament IA | S'ha guiat i seleccionat el resultat, però la IA n'ha fet la major part. |
| 4 | En safata | Gairebé íntegrament IA | Amb una sola instrucció i retocs mínims; la IA ha pres gairebé totes les decisions. |

## Ús en local i allotjament web

- **En local:** descarregueu o cloneu el repositori i obriu [`index.html`](index.html) al navegador.
- **Al web (GitHub Pages):** el repositori conté `index.html` i `.nojekyll` (per servir el lloc estàtic sense processament Jekyll) a l'arrel, i es pot publicar directament des de `Settings → Pages` (branca `main`, carpeta `/ (root)`).

## Crèdits i reutilització

Aquesta adaptació en català es comparteix lliurement amb finalitat educativa i divulgativa; si la reutilitzeu o n'allotgeu una còpia, manteniu els crèdits a les fonts originals:

- **Generador original:** [LearnWithAI.org — AI disclosure slide generator](https://learnwithai.org/ai_discloser/) (recurs educatiu obert; els autors demanen citar *LearnWithAI.org*).
- **Etiquetes i icones Me & My Machine:** [mmmlabel.tech](https://mmmlabel.tech), Fontys University of Applied Sciences (ús lliure i gratuït).
- **Tipografia Inter:** Rasmus Andersson, sota llicència [SIL Open Font License 1.1](https://openfontlicense.org/).

Consulteu [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) per a més detalls sobre els recursos de tercers incrustats.
