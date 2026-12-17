# ARA 1325 · Curador de Música Tradicional

**English** · [Português](README.pt-BR.md) · [Español](README.es.md) — [README.md](README.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Uma roda de viola que seleciona e contextualiza acervos de música tradicional.

Família ARA 13xx · Cultura, Memória & Futuro. Local e privado, só biblioteca padrão, zero dependências.

## O que faz

ARA 1325 seleciona e contextualiza acervos de música tradicional. The web interface is complete in English, Portuguese and Spanish (EN/PT/ES selector, preference saved in localStorage, English by default). The same core powers the CLI, the JSON API and the page, always on `127.0.0.1:13250`.

Formato de entrada: faixas com title, region, genre, year, durationSec, contextScore (0-100) e rights (clear/unknown/restricted), mais targetMinutes. See [`exemplo/tracks.json`](exemplo/tracks.json).

## Demo offline (saída real)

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

## Print da interface

![print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Como rodar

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

## Testes

`make check` runs the test suite (including trilingual UI/README checks), regenerates the chart and diffs it byte for byte, and runs the demo and the example command.

## Privacidade

Local and private: binds only to `127.0.0.1:13250`, no external network, no CDN, no telemetry, no accounts. Your collection data never leaves this machine.

## Limites honestos

Ele raciocina apenas sobre o JSON que você fornece. Não busca catálogos, áudios, bases de direitos nem fontes oficiais, e não verifica titularidade, autenticidade ou atribuição cultural. As pontuações são heurísticas transparentes para organizar seu próprio acervo — confirme direitos e contexto com as pessoas e instituições envolvidas antes de publicar ou reutilizar qualquer material.

## Licença

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
