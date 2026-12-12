# Guia de manteniment i reutilització

Abans de modificar o redistribuir el recurs, llegiu [LICENSE-SCOPE.md](LICENSE-SCOPE.md) i [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Estructura

- `index.html`: generador de diapositives (interfície, estils, estat local, classificació, renderització canvas, exportació PNG/ZIP i generació OOXML del PPTX).
- `mmmlabel.html`: guia de l'escala Me & My Machine (MMM) i descàrrega de les etiquetes.
- `mmmlabels/`: cinc etiquetes en set variants (color amb vora negra, blanca o grisa; color amb marc; color invertit; negre transparent i blanc transparent) i en formats PNG, SVG i PDF.
- `transparencia-projecte.html`: autoria i declaració d'ús d'IA.
- `tools/regenerate-gray.py`: regenera els PNG, PDF i els mapes base64 incrustats (`ICONS_GRAY`) de la variant grisa a partir dels SVG (requereix `cairosvg`, `Pillow` i `pypdf`; també executable amb `.github/workflows/regenerate-gray.yml`).
- `tests/`: proves estàtiques, de navegador, visuals i de validació d'exportacions de l'avaluació interna (vegeu [tests/README.md](tests/README.md)).

## Modificacions habituals

- Tasques: a `index.html`, editeu `SECTIONS` i mantingueu identificadors únics i estables per preservar la compatibilitat amb `localStorage`; no reutilitzeu identificadors existents per a tasques diferents.
- Etiquetes: editeu `BASE_LABELS` (`index.html`), `mmmlabel.html` i la taula del `README.md` conjuntament. Mantingueu els nivells 0–4, l'eix "menys / més mediació de la IA" i la correspondència amb les definicions de `mmmlabel.tech`.
- Temes: reviseu les variables CSS de `index.html` i `mmmlabel.html`, i `SLIDE_THEMES` a `index.html`. Comproveu el contrast dels textos en tots els temes, inclòs el fons transparent quan s'insereixi en una presentació.
- Icones: mantingueu sincronitzats els fitxers de `mmmlabels/` amb els mapes incrustats de `index.html` (`ICONS`, `ICONS_WHITE`, `ICONS_GRAY`, `ICONS_TRANSPARENT`, `ICONS_INVERTED`) i `mmmlabel.html` (`ICONS_INVERTED`, `ICONS_GRAY`); les cinc entrades corresponen, en ordre, a `manmade`, `handyman`, `cyborg`, `piggybacker` i `lazyprompter`. Per a la variant grisa, `tools/regenerate-gray.py` actualitza automàticament els PNG, els PDF i `ICONS_GRAY` des dels SVG.
- Exportació: a `index.html`, `render` construeix `lastLayout`; `updateTextPreview` i `buildPptxParts` consumeixen aquesta maquetació (`paraBox` genera els quadres de text del PPTX amb `<a:lnSpc>` i `<a:spcAft>`, marcador semàntic de títol `p:ph type="title"` i formes auxiliars decoratives `adec:decorative`). Si canvieu l'estructura del layout o les dades mostrades, actualitzeu `render`, `buildPptxParts` i `updateTextPreview`, manteniu l'escapament XML i no inseriu dades de formulari amb HTML sense escapar.
- Emmagatzematge: a `index.html`, `defaultState`, `STORAGE_KEY`, `save` i el bloc de càrrega inicial defineixen les dades persistents; si en canvieu l'estructura, preserveu la compatibilitat i actualitzeu el text de privacitat del formulari.

## Proves abans de publicar

Arrenqueu un servidor local (`python -m http.server 8000` des de l'arrel) i executeu les proves automatitzades descrites a [tests/README.md](tests/README.md) (`tests/vcer-static.mjs`, `tests/vcer-browser.mjs`, `tests/vcer-extended.mjs`, `tests/validate-exports.py` i `tests/vcer-visual.mjs`, o els workflows de GitHub Actions `VCER QA` i `Visual accessibility and real browser zoom`). Complementeu-les obrint `index.html` i `mmmlabel.html` al navegador per revisar els modes clar, fosc i negre, l'amplada mòbil (inclosa la vista d'una sola columna ≤ 860 px), la navegació amb Tab, Enter, Escape i les dreceres de classificació (`1–4`, `N`, `0`), la creació de tasques personalitzades, el reinici, l'alternativa textual, els PNG i PPTX en un visor d'imatges o presentacions i la descàrrega de les set variants. Feu una prova amb lector de pantalla quan es modifiqui la interfície i no publiqueu cap conformitat d'accessibilitat sense verificar-la.
