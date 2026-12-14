---
key: tapbreak
urlSlug: tapbreak
title: TapBreak
summary: Una app web para registrar contraataques desde la banda con un toque y analizarlos después del partido.
label: Proyecto personal
kind: personal
role: "En solitario: diseño, desarrollo y pruebas con mi equipo"
period: "oct 2026 – actualidad"
team: Solo yo, con el feedback de entrenadores de EBG Málaga
stack: [PWA, Almacenamiento local offline, Exportación JSON · hoja de cálculo · PDF]
tags:
  - { name: PWA, kind: eng }
  - { name: Offline-first, kind: eng }
  - { name: UX móvil, kind: eng }
  - { name: Analítica deportiva, kind: data }
  - { name: Exportación de datos, kind: data }
order: 1
status: Beta · 4 equipos del club
featured: true
pitch: Un delegado de equipo tiene unos segundos para apuntar un contraataque en pleno partido amateur. TapBreak lo reduce a un toque y convierte la temporada en números útiles para el entrenador.
problem: Los entrenadores quieren datos de contraataques, pero en un banquillo amateur nadie tiene tiempo de apuntarlos durante el partido.
built: Una app web offline con jugadas configurables por equipo, plantillas, registro en directo y exportación a JSON, hoja de cálculo y PDF.
---

## Contexto

Entreno baloncesto de cantera en EBG Málaga. Entrenamos contraataques cada semana, pero el día de partido nadie podía decirme después cuántos habíamos hecho, cuántos acabaron en canasta o quién los empezó y los terminó. El delegado en el banquillo tiene unos segundos entre jugada y jugada, el móvil en una mano y ningún tiempo para formularios.

Las restricciones estaban claras desde el principio: presupuesto cero, sin cuenta de desarrollador de iOS y entrenadores que solo la usarían si funcionaba en el móvil que ya tenían.

## Qué construí

- Construí TapBreak como una **Progressive Web App**, que se instala desde el navegador en Android e iOS sin pasar por una tienda de apps.
- Diseñé una **pantalla de registro de un toque**: un toque guarda el contraataque en el partido actual y los detalles (quién lo empieza, lo termina y asiste, y el resultado) están a un par de toques más.
- Guardé todos los datos **en el propio dispositivo**, con exportación a **JSON, hoja de cálculo y PDF** para que los entrenadores puedan guardar, compartir o imprimir sus estadísticas.
- Admití **varios equipos y jugadores por dispositivo**, de forma que cada entrenador ve solo sus equipos.
- Hice que **el marcador y los datos del partido se puedan editar en cualquier momento**, porque el registro en directo nunca es perfecto.

## Partes difíciles y decisiones

### Qué cuenta como contraataque lo decide el entrenador, no yo.
Cada entrenador lo define de forma distinta. En lugar de fijar una definición, TapBreak deja que cada entrenador configure qué cuenta y qué jugadas entrenadas tiene su equipo. Así el análisis habla el idioma del propio entrenador.

### Cada contraataque necesita contexto para ser útil después.
Un recuento por sí solo dice poco. Cada contraataque está ligado a un partido y a su convocatoria, y registra quién lo empieza, lo termina y asiste. Eso es lo que permite tener números por jugador y por jugada tras el partido.

### Nativa no era una opción.
Sin cuenta de desarrollador de iOS ni presupuesto, una app nativa habría dejado fuera a la mitad de los entrenadores. Una PWA con datos solo locales me dio un único código, uso offline en pabellones con mala cobertura y ningún servidor que pagar o asegurar.

## Resultado

TapBreak está en fase de beta testing con cuatro equipos de EBG Málaga. Por ahora, los entrenadores participantes señalan una mejora clara en la forma de analizar sus partidos.
