# Guia de manteniment i reutilització

Abans de modificar o redistribuir el recurs, llegiu [LICENSE-SCOPE.md](LICENSE-SCOPE.md) i [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Estructura

- `index.html`: interfície, estils, estat local, classificació, renderització canvas, exportació PNG/ZIP i generació OOXML del PPTX.
- `mmmlabel.html`: guia de l'escala i descàrrega de les etiquetes.
- `mmmlabels/`: cinc etiquetes, set variants i formats PNG, SVG i PDF.
- `transparencia-projecte.html`: autoria i declaració d'ús d'IA.
- `tools/regenerate-gray.py`: regenera els PNG, PDF i icones incrustades de la variant amb vora grisa (`#505050`) a partir dels SVG (també executable amb `.github/workflows/regenerate-gray.yml`).
- `tests/`: proves estàtiques, de navegador, visuals i de validació d'exportacions (vegeu [tests/README.md](tests/README.md)).

## Modificacions habituals

- Tasques: editeu `SECTIONS` i mantingueu identificadors únics i estables; no reutilitzeu identificadors existents per a tasques diferents.
- Etiquetes: editeu `BASE_LABELS`, la guia MMM i la taula del `README.md` conjuntament. Mantingueu els nivells 0–4, l'eix «menys / més mediació de la IA» i el significat original.
- Temes: reviseu les variables CSS de cada pàgina i `SLIDE_THEMES` del generador. Comproveu el contrast dels textos en tots els temes, inclòs el fons transparent quan s'insereixi en una presentació.
- Icones: mantingueu els fitxers de les variants i els mapes `ICONS*` sincronitzats. Les cinc entrades corresponen, en ordre, a `manmade`, `handyman`, `cyborg`, `piggybacker` i `lazyprompter`. Si modifiqueu els SVG de la variant grisa, executeu `tools/regenerate-gray.py` (o el workflow `regenerate-gray.yml`) per actualitzar PNG, PDF i `ICONS_GRAY` a `index.html` i `mmmlabel.html`.
- Exportació: `render` construeix `lastLayout`; `updateTextPreview` i `buildPptxParts` consumeixen aquesta maquetació. Al PPTX, `paraBox` exporta cada bloc multilínia en un únic quadre editable per paràgrafs (`<a:lnSpc>` i `<a:spcAft>`), amb marcador semàntic de títol (`p:ph type="title"`) i formes auxiliars decoratives (`adec:decorative`). Si canvieu les dades, actualitzeu els tres formats i l'alternativa textual, manteniu l'escapament XML i no inseriu dades de formulari amb HTML sense escapar.
- Emmagatzematge: `defaultState`, `STORAGE_KEY`, `save` i la migració defineixen les dades persistents; si en canvieu l'estructura, preserveu la compatibilitat i actualitzeu l'avís de privacitat.

## Proves abans de publicar

Executeu les proves automatitzades descrites a [tests/README.md](tests/README.md) (`tests/vcer-static.mjs`, `tests/vcer-browser.mjs`, `tests/vcer-extended.mjs`, `tests/validate-exports.py` i `tests/vcer-visual.mjs`, o els workflows de GitHub Actions `VCER QA` i `Visual accessibility and real browser zoom`). Complementeu-les obrint `index.html` i `mmmlabel.html` en local (`python -m http.server 8000`) per revisar els modes clar, fosc i negre, l'amplada mòbil (inclosa la vista d'una sola columna ≤ 860 px), la navegació amb Tab, Enter, Escape i dreceres, la classificació, el reinici, l'alternativa textual, les exportacions PNG i PPTX en un visor i la descàrrega de les set variants. Feu una prova amb lector de pantalla quan es modifiqui la interfície i no publiqueu cap conformitat d'accessibilitat sense verificar-la.
