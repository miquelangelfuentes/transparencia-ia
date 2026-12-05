# Proves de verificació VCER

Des de l'arrel del repositori:

```sh
node tests/vcer-static.mjs
npm install --no-save --no-package-lock playwright@1.56.1 axe-core@4.10.3
npx playwright install chromium
python -m http.server 8000
```

En un altre terminal, executeu `node tests/vcer-browser.mjs`. Es genera `vcer-browser-report.json` amb els resultats axe-core, inclosos els casos que requereixen revisió manual, les proves funcionals, les peticions externes i els errors JS. Es bloquegen les peticions HTTP(S) a altres orígens durant la prova. Les dependències són de desenvolupament, no del recurs publicat. Amb QA_URL es pot provar el desplegament (adreça acabada en /). L'exportació es comprova per la signatura binària; cal obrir també els fitxers.

La prova amb teclat automatitzada comprova una classificació, no totes les interaccions. Complementeu-la amb Tab/Maj+Tab, Enter, Espai i Escape, totes les opcions de classificació, els diàlegs, zoom, descàrregues, cerca, reinici i la versió mòbil. Reviseu amb lector de pantalla i contrast de cada tema, inclosos els fitxers exportats. Anoteu data, navegador, commit i resultat a l'informe. Axe-core no acredita per si sol la conformitat WCAG.

El workflow GitHub Actions, si està habilitat, es pot executar manualment des d'Actions > VCER QA > Run workflow. No afegeix cap segell ni modifica el web. Els informes són visibles segons la visibilitat del repositori.

## Proves ampliades

Executeu `node tests/vcer-extended.mjs` amb el servidor local en marxa (`http://127.0.0.1:8000/`), i després `python tests/validate-exports.py accessibility-evidence/local` per validar els PNG i PPTX descarregats. Amb `QA_URL` (per defecte `http://127.0.0.1:8000/` a `vcer-browser.mjs` i `vcer-extended.mjs`) i `QA_DIR` (per defecte `accessibility-evidence/local` a `vcer-extended.mjs`) podeu provar la versió publicada a GitHub Pages i desar resultats separats. `python tests/check-deployment.py` compara els tres HTML publicats a GitHub Pages amb la còpia local. Per verificar el zoom natiu al 200 % i la visibilitat del focus de teclat, executeu `node tests/vcer-visual.mjs` (o el workflow `.github/workflows/vcer-visual.yml`), que admet `QA_URL` (per defecte el web públic) i `QA_DIR` (per defecte `visual-accessibility-evidence`). Els resultats, arbres d'accessibilitat (AX) i exportacions es desen a `accessibility-evidence/`. Vegeu [ACCESSIBILITY.md](../ACCESSIBILITY.md) per al protocol manual.
