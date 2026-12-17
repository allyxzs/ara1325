# ARA 1325 · Traditional Music Curator

**English** · [Português](README.pt-BR.md) · [Español](README.es.md) — [README.md](README.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> A viola wheel that selects and contextualizes traditional music collections.

Family ARA 13xx · Culture, Memory & Future. Local and private, standard library only, zero dependencies.

## What it does

ARA 1325 selects and contextualizes traditional music collections. The web interface is complete in English, Portuguese and Spanish (EN/PT/ES selector, preference saved in localStorage, English by default). The same core powers the CLI, the JSON API and the page, always on `127.0.0.1:13250`.

Input format: tracks with title, region, genre, year, durationSec, contextScore (0-100) and rights (clear/unknown/restricted), plus targetMinutes. See [`exemplo/tracks.json`](exemplo/tracks.json).

## Offline demo (real output)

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

## Screenshot

![print](assets/print.png)

## Chart

![grafico](assets/grafico.svg)

## How to run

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

## Tests

`make check` runs the test suite (including trilingual UI/README checks), regenerates the chart and diffs it byte for byte, and runs the demo and the example command.

## Privacy

Local and private: binds only to `127.0.0.1:13250`, no external network, no CDN, no telemetry, no accounts. Your collection data never leaves this machine.

## Honest limits

It reasons only over the JSON you provide. It does not fetch catalogs, audio, rights databases or official sources, and it does not verify ownership, authenticity or cultural attribution. Scores are transparent heuristics for organizing your own collection — confirm rights and context with the people and institutions involved before publishing or reusing any material.

## License

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
