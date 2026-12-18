# ARA 1609 · Explorador de Magnetismo

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Las brújulas se curvan donde fluye la corriente.

## Qué hace

Calcula el campo magnético de un cable recto (Ampère), de un solenoide ideal y la fuerza de Lorentz qvB sobre una carga. Aproximaciones de cable largo y solenoide ideal; los extremos y materiales cercanos cambian los campos reales.

Interface: field line compasses · accent `#facc15` · TypeScript · trilingual EN/PT/ES (English default, selector + saved preference).

## Demo (determinista, sin conexión)

Input: `current_a=5`, `distance_m=0.05`, `turns=200`, `length_m=0.2`, `charge_c=0.001`, `velocity_ms=100`

| | |
|---|---|
| Campo del cable a la distancia (µT) | 20 |
| Campo dentro del solenoide (mT) | 6.2832 |
| Fuerza de Lorentz en el campo del solenoide (mN) | 0.6283 |
| Razón solenoide / cable | 314.159 |

## Captura de la interfaz

![print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Cómo ejecutar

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

## Pruebas

`make check` ejecuta la suite completa (incluidas comprobaciones trilingües), regenera el gráfico y lo compara, y ejecuta la demo y el comando principal con el ejemplo.

## Privacidad

Local y privado: el servidor escucha solo en `127.0.0.1:16090`, sin red externa, sin CDN, sin telemetría, cero dependencias (solo biblioteca estándar).

## Límites honestos

Simulador educativo con las simplificaciones declaradas en la interfaz. No sustituye a un docente, un manual de laboratorio ni el juicio profesional. Aproximaciones de cable largo y solenoide ideal; los extremos y materiales cercanos cambian los campos reales.

## Licencia

MIT © 2026 allyxzs
