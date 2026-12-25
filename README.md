# Simulador de Inversor SurVolt (app instalable)

© 2026 SurVolt Soluciones SpA. Todos los derechos reservados. Ver `LICENSE`.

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

`https://tupacleiva.github.io/simulador-inversor/?inv=6&bat=8.75&paneles=6&tarifa=195`

Con el equipo en el link, el cliente no ve la pantalla de «¿Cuál es su instalación?». Sin link, la ve la primera vez y la app recuerda lo que eligió.

| Dato | Qué es |
|---|---|
| `inv` | inversor: `6` o `8` (kW) |
| `bat` | batería: `5.12`, `8.75`, `14.3` o `23.5` (kWh) |
| `paneles` | cantidad de paneles OSDA 585 W |
| `red` | `no` para una casa sin red |
| `gen` | `si` si la casa tiene generador (aparece la sección «Programar con generador») |
| `kwp` | potencia de paneles distinta (opcional, en kWp) |
| `pvv` / `pvi` | sol de un día de verano / invierno (kWh) |
| `tarifa` | $ por kWh |
| `consumo` | consumo diario de la casa (kWh) |
| `p04` / `p05` | programas 04 (`SBU`, `SUB`, `UTI`) y 05 (`OSO`, `CSO`, `SNU`); van juntos |
| `p12` / `p13` | porcentajes de los programas 12 y 13 |
| `temp` | `inv` para partir en invierno |

También se genera desde la app: «Compartir esta casa», con link, WhatsApp o código QR.

## Si cambia algo más adelante

La página siempre se busca primero en internet, así que los cambios en `index.html` llegan solos. Solo si cambia los íconos, suba el número `VERSION` en `sw.js`.

## Supuestos por verificar en el equipo real (marcados en el código)

1. Secuencia de botones del GENII para entrar a los ajustes.
2. Con SBU en "modo red", el FV sigue alimentando la casa y el sobrante carga la batería.
3. Con SBU, la red solo carga la batería (programa 05) cuando la casa está en "modo red".
4. Rangos del programa 12 (30 a 90 %) y del 13 (35 a 100 %): son los que usa la app. El manual permite 5 a 95 % y 10 a 100 %, en pasos de 5 %.
5. El inversor vuelve a encender cuando la batería llega a 30 % tras apagarse por batería baja.
6. Consumo propio del inversor: 50 W. El fabricante no lo publica; conviene medirlo. Se cambia en «Su equipo y la tarifa».

## Datos tomados de las fichas

- Rendimiento al usar la batería: 93 % (eficiencia máxima, manual IVEM6048-II).
- Descarga máxima continua: 5,12 kWh, 100 A; 8,75 kWh, 120 A (6 kW); 14,3 kWh, 150 A (7,5 kW); 23,5 kWh, 200 A (10 kW).
- Paso a la red por sobrecarga: programa 14, desactivado de fábrica (manual IVEM6048-II, pág. 26).
