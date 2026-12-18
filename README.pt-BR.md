# ARA 1609 · Explorador de Magnetismo

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Bússolas se curvam onde a corrente passa.

## O que faz

Calcula o campo magnético de um fio reto (Ampère), de um solenoide ideal e a força de Lorentz qvB numa carga. Aproximações de fio longo e solenoide ideal; extremidades e materiais próximos mudam campos reais.

Interface: field line compasses · accent `#facc15` · TypeScript · trilingual EN/PT/ES (English default, selector + saved preference).

## Demo (determinística, offline)

Input: `current_a=5`, `distance_m=0.05`, `turns=200`, `length_m=0.2`, `charge_c=0.001`, `velocity_ms=100`

| | |
|---|---|
| Campo do fio à distância (µT) | 20 |
| Campo dentro do solenoide (mT) | 6.2832 |
| Força de Lorentz no campo do solenoide (mN) | 0.6283 |
| Razão solenoide / fio | 314.159 |

## Print da interface

![print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Como rodar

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

## Testes

`make check` roda a suíte completa (incluindo checagens trilíngues), regenera o gráfico e faz diff, e roda a demo e o comando principal no exemplo.

## Privacidade

Local e privado: o servidor escuta só em `127.0.0.1:16090`, sem rede externa, sem CDN, sem telemetria, zero dependências (só biblioteca padrão).

## Limites honestos

Simulador educacional com as simplificações declaradas na interface. Não substitui professor, roteiro de laboratório nem julgamento profissional. Aproximações de fio longo e solenoide ideal; extremidades e materiais próximos mudam campos reais.

## Licença

MIT © 2026 allyxzs
