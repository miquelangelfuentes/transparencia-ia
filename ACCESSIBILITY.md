# Verificació d'accessibilitat

Autoavaluació interna del recurs, no certificació WCAG. Data: 4 de desembre de 2026.

## Evidència prèvia confirmada

[Auditoria 6](https://github.com/miquelangelfuentes/transparencia-ia-presentacions/actions/runs/47423389426), commit 571b890: 14 escaneigs axe-core WCAG 2.0/2.1 A/AA sense infraccions detectades, 10 proves funcionals superades, cap error JavaScript i cap petició a serveis externs. Quatre escaneigs amb comprovacions de contrast indeterminades. Vegeu [evaluacion-vcer.md](evaluacion-vcer.md).

## Proves ampliades

El workflow VCER QA executa tests/vcer-extended.mjs localment i sobre GitHub Pages, tests/validate-exports.py per comprovar fitxers i tests/check-deployment.py per comparar els tres HTML amb el commit. Els artefactes contenen els contrastos calculats a partir dels estils computats, recorreguts de focus, arbre AX de Chromium, fitxers PNG/PPTX i informe d'XML. Els contrasts de text exportat es calculen sobre el fons previst; amb transparència cal verificar el fons de destinació. No s'equipara l'arbre AX amb una prova d'un lector de pantalla. Les proves de teclat automatitzades no equivalen a una comprovació humana exhaustiva. Els PPTX es validen estructuralment, no amb PowerPoint.

## Comprovacions humanes pendents

| Comprovació | Estat | Evidència necessària |
|---|---|---|
| NVDA o Narrador de Windows | Pendent | Anuncis de controls i canvis de classificació, lectura de la versió textual, diàlegs i descàrregues |
| Focus i ús complet amb teclat | Pendent de revisió humana | Ordre, visibilitat i absència de bloquejos, inclosos estats dinàmics |
| Zoom real del navegador al 200 % | Pendent de revisió humana | Sense pèrdua de contingut o operabilitat |
| PNG i PPTX | Pendent de revisió humana | Inspecció visual de les sis variants i comprovador d'accessibilitat de PowerPoint; fons de destinació per a la transparència |

Anoteu la data, el navegador/lector o aplicació, el commit, els passos i el resultat. No s'atribueix cap comprovació manual al responsable fins que la confirmi. El criteri VCER 5 es manté pendent fins a disposar d'evidències suficients. Referència: [WCAG 2.2](https://www.w3.org/TR/WCAG22/). El subconjunt d'axe-core configurat no cobreix tots els criteris WCAG 2.2.
