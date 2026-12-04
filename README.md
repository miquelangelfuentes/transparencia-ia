# Generador de diapositives de transparència d'IA

Adaptació en català del generador de diapositives de transparència sobre l'ús de la intel·ligència artificial generativa de [LearnWithAI.org](https://learnwithai.org/ai_discloser/), basat en les etiquetes **Me & My Machine** ([mmmlabel.tech](https://mmmlabel.tech)).

Un cop activat GitHub Pages, l'eina estarà disponible a:
`https://miquelangelfuentes.github.io/transparencia-ia-presentacions/`

## Característiques

- **Fitxer HTML únic i autònom (`index.html`)**: inclou les tipografies *Sansation* i les icones *Me & My Machine* incrustades en base64; funciona directament en local obrint el fitxer al navegador, sense servidor ni dependències externes.
- **Doble registre lingüístic**: permet alternar en temps real entre la **versió formal** (per defecte) i la **versió informal** de les etiquetes, amb l'etiqueta descriptiva corresponent com a subtítol explicatiu.
- **Classificació per tasques**: clic per triar nivell, arrossegar i deixar anar amb el ratolí, dreceres de teclat (`1`–`4` i `0`), filtre de cerca (sense distinció d'accents) i tasques personalitzades.
- **Exportació fidel a PNG**: dibuixa la diapositiva en un `<canvas>` HTML5 en format `16:9` (1920×1080) o `4:3` (1440×1080), tema `Fosc` o `Clar`, i opció de **fons transparent** per superposar-la a qualsevol presentació.
- **Persistència local**: desa automàticament l'estat al navegador mitjançant `localStorage`.

## Escala d'etiquetes

| Nivell | Versió informal | Versió formal | Etiqueta descriptiva |
| :---: | :--- | :--- | :--- |
| 0 | De collita pròpia | Sense IA | Creat sense IA |
| 1 | Un cop de mà | Amb suport de la IA | Creat amb el suport de la IA |
| 2 | Colze a colze | Cocreació | Cocreat amb IA |
| 3 | A collibè | Majoritàriament IA | Generat principalment per IA |
| 4 | En safata | Gairebé íntegrament IA | Generat per IA amb una aportació humana mínima |

## Ús en local

1. Descarrega o clona el repositori.
2. Obre [`index.html`](index.html) amb qualsevol navegador web modern.

## Publicació a GitHub Pages

1. Ves a **Settings → Pages** del repositori a GitHub.
2. A **Build and deployment → Source**, selecciona **Deploy from a branch**.
3. Tria la branca `main` i la carpeta `/ (root)` i fes clic a **Save**.

## Crèdits i atribucions

- **Generador original**: [LearnWithAI.org — AI disclosure slide generator](https://learnwithai.org/ai_discloser/).
- **Etiquetes i icones Me & My Machine**: [mmmlabel.tech](https://mmmlabel.tech) (Fontys University of Applied Sciences).
- **Tipografia Sansation**: Bernd Montag (SIL Open Font License 1.1).

Consulta [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) per a més detalls sobre els recursos de tercers incrustats.
