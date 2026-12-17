# ARA 1325 · Curador de Música Tradicional

**English** · [Português](README.pt-BR.md) · [Español](README.es.md) — [README.md](README.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Una rueda de viola que selecciona y contextualiza acervos de música tradicional.

Familia ARA 13xx · Cultura, Memoria y Futuro. Local y privado, solo biblioteca estándar, cero dependencias.

## Qué hace

ARA 1325 selecciona y contextualiza acervos de música tradicional. The web interface is complete in English, Portuguese and Spanish (EN/PT/ES selector, preference saved in localStorage, English by default). The same core powers the CLI, the JSON API and the page, always on `127.0.0.1:13250`.

Formato de entrada: pistas con title, region, genre, year, durationSec, contextScore (0-100) y rights (clear/unknown/restricted), más targetMinutes. See [`exemplo/tracks.json`](exemplo/tracks.json).

## Demo sin conexión (salida real)

```console
$ ./bin/ara1325 demo
{
  "agente": "ara1325",
  "referenceDate": "2026-12-17",
  "targetMinutes": 14,
  "summary": {
    "selected": 4,
    "totalMinutes": 12.8,
    "genres": 4,
    "regions": 4,
    "avgContext": 86.8,
    "warnings": 0
  },
  "items": [
    {
      "name": "Roda de Viola do Sertão",
      "detail": "moda de viola · Sertão · 1962 · rights clear",
      "score": 94.6
    },
    {
      "name": "Maracatu da Aurora",
      "detail": "maracatu · Recife · 1978 · rights clear",
      "score": 90.2
  ... (full JSON in the demo command)
```

## Captura de la interfaz

![print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Cómo ejecutar

```sh
./bin/ara1325 demo
./bin/ara1325 curate exemplo/tracks.json
./bin/ara1325 grafico assets/grafico.svg
./bin/ara1325 serve        # http://127.0.0.1:13250/
./bin/ara1325 --version
make check
```

Language: TypeScript (standard library only). CLI accepts `--lang en|pt|es`.

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1325","porta":13250}`
- `GET /api/demo` → deterministic offline demo as JSON
- `POST /api/curate` → same JSON as the `curate` command

## Pruebas

`make check` runs the test suite (including trilingual UI/README checks), regenerates the chart and diffs it byte for byte, and runs the demo and the example command.

## Privacidad

Local and private: binds only to `127.0.0.1:13250`, no external network, no CDN, no telemetry, no accounts. Your collection data never leaves this machine.

## Límites honestos

Razona solo sobre el JSON que proporcionas. No busca catálogos, audios, bases de derechos ni fuentes oficiales, y no verifica titularidad, autenticidad ni atribución cultural. Las puntuaciones son heurísticas transparentes para organizar tu propio acervo: confirma derechos y contexto con las personas e instituciones involucradas antes de publicar o reutilizar cualquier material.

## Licencia

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
