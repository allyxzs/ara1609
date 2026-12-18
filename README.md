# ARA 1609 · Magnetism Explorer

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Compasses bend where currents flow.

## What it does

Computes the magnetic field of a straight wire (Ampère), of an ideal solenoid, and the Lorentz force qvB on a charge. Long straight wire and ideal solenoid approximations; ends and nearby materials change real fields.

Interface: field line compasses · accent `#facc15` · TypeScript · trilingual EN/PT/ES (English default, selector + saved preference).

## Demo (deterministic, offline)

Input: `current_a=5`, `distance_m=0.05`, `turns=200`, `length_m=0.2`, `charge_c=0.001`, `velocity_ms=100`

| | |
|---|---|
| Wire field at distance (µT) | 20 |
| Solenoid field inside (mT) | 6.2832 |
| Lorentz force in solenoid field (mN) | 0.6283 |
| Solenoid / wire field ratio | 314.159 |

## Screenshot

![print](assets/print.png)

## Chart

![grafico](assets/grafico.svg)

## Run

```sh
./bin/ara1609 demo
./bin/ara1609 explore exemplo/entrada.json
./bin/ara1609 grafico assets/grafico.svg
./bin/ara1609 serve   # http://127.0.0.1:16090
./bin/ara1609 --version
```

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1609","porta":16090}`
- `GET /api/demo`
- `POST /api/explore` with a JSON body like `exemplo/entrada.json`

## Tests

`make check` runs the full test suite (including trilingual checks), regenerates the chart and diffs it, and runs the demo and the main command on the example.

## Privacy

Local and private: the server binds only to `127.0.0.1:16090`, no external network, no CDN, no telemetry, zero dependencies (standard library only).

## Honest limits

Educational simulator with the simplifications stated in the interface. It does not replace a teacher, laboratory manual or professional judgement. Long straight wire and ideal solenoid approximations; ends and nearby materials change real fields.

## License

MIT © 2026 allyxzs
