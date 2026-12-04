# Guia de manteniment i reutilització

Abans de modificar o redistribuir el recurs, llegiu [LICENSE-SCOPE.md](LICENSE-SCOPE.md) i [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Estructura

- index.html: interfície, estils, estat local, classificació, renderització canvas, exportació PNG/ZIP i generació OOXML del PPTX.
- mmmlabel.html: guia de l'escala i descàrrega de les etiquetes.
- mmmlabels/: cinc etiquetes, sis variants i formats PNG, SVG i PDF.
- transparencia-projecte.html: autoria i declaració d'ús d'IA.

## Modificacions habituals

- Tasques: editeu SECTIONS i mantingueu identificadors únics i estables; no reutilitzeu identificadors existents per a tasques diferents.
- Etiquetes: editeu BASE_LABELS, la guia MMM i la taula del README conjuntament. Mantingueu els nivells 0–4 i el significat original.
- Temes: reviseu les variables CSS de cada pàgina i SLIDE_THEMES del generador. Comproveu el contrast dels textos en tots els temes, inclòs el fons transparent quan s'insereixi en una presentació.
- Icones: mantingueu els fitxers de les variants i els mapes ICONS sincronitzats. Les cinc entrades corresponen, en ordre, a manmade, handyman, cyborg, piggybacker i lazyprompter.
- Exportació: render construeix lastLayout; updateTextPreview i buildPptxParts consumeixen aquesta maquetació. Si canvieu les dades, actualitzeu els tres formats i l'alternativa textual. Mantingueu l'escapament XML i no inseriu dades de formulari amb HTML sense escapar.
- Emmagatzematge: defaultState, STORAGE_KEY, save i la migració defineixen les dades persistents; si en canvieu l'estructura, preserveu la compatibilitat i actualitzeu l'avís de privacitat.

## Proves abans de publicar

Obriu index.html i mmmlabel.html localment o amb `python -m http.server 8000`. Comproveu el mode clar, fosc i negre; l'amplada mòbil; la navegació amb Tab, Enter, Escape i les dreceres; la classificació, l'edició i el reinici; l'alternativa textual amb una diapositiva buida, una sense IA i diverses diapositives; el PNG i el PPTX en un visor; la descàrrega de les sis variants. Executeu axe-core amb contingut generat i feu una prova amb lector de pantalla. No publiqueu una puntuació d'accessibilitat sense verificar-la.
