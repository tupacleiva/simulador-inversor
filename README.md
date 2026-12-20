# Simulador del inversor SurVolt (app instalable)

Archivos que deben quedar juntos en la raíz del repositorio:

- `index.html` — el simulador completo (sin dependencias)
- `manifest.webmanifest` — datos de la app (nombre, colores, íconos)
- `sw.js` — hace que funcione sin conexión
- `icons/` — íconos de la app

## Publicar en GitHub Pages (desde el PC Asus)

```bash
mkdir -p ~/proyectos/simulador-inversor && cd ~/proyectos/simulador-inversor
# descomprima aquí el contenido de simulador-inversor-pwa.zip
git init -b main
git add .
git commit -m "Simulador del inversor SurVolt (app instalable)"
gh repo create simulador-inversor --public --source=. --push
gh api -X POST repos/tupacleiva/simulador-inversor/pages -f "source[branch]=main" -f "source[path]=/"
```

Dirección: `https://tupacleiva.github.io/simulador-inversor/` (es la del QR).

## Instalar en el teléfono

- Android (Chrome): botón «Instalar app» arriba a la derecha, o menú de tres puntos > Instalar aplicación.
- iPhone (Safari): Compartir > Agregar a pantalla de inicio.

## Link con los datos de cada cliente

El simulador lee los datos del equipo desde el link, para hacer un QR distinto por instalación:

`https://tupacleiva.github.io/simulador-inversor/?bat=5.12&kwp=2.9&tarifa=195&consumo=7`

| Dato | Qué es |
|---|---|
| `bat` | capacidad de la batería (kWh) |
| `kwp` | potencia de los paneles (kWp); ajusta el sol diario en la misma proporción |
| `pvv` / `pvi` | sol de un día de verano / invierno (kWh) |
| `inv` | potencia del inversor (kW) |
| `tarifa` | $ por kWh |
| `consumo` | consumo diario de la casa (kWh) |

También se genera desde la app: «Su equipo y la tarifa» > «Copiar link».

## Si cambia algo más adelante

La página siempre se busca primero en internet, así que los cambios en `index.html` llegan solos. Solo si cambia los íconos, suba el número `VERSION` en `sw.js`.

## Supuestos por verificar en el equipo real (marcados en el código)

1. Secuencia de botones del GENII para entrar a los ajustes.
2. Con SBU en "modo red", el FV sigue alimentando la casa y el sobrante carga la batería.
3. Con SBU, la red solo carga la batería (programa 05) cuando la casa está en "modo red".
4. Rangos del programa 12 (30 a 90 %) y del 13 (35 a 100 %) en pasos de 5 %.
5. El inversor vuelve a encender cuando la batería llega a 30 % tras apagarse por batería baja.
