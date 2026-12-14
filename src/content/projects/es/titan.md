---
key: titan
urlSlug: titan
title: TITAN
summary: Una plataforma gratuita basada en conocimiento para diseñar y ejecutar flujos de análisis Big Data, creada dentro del proyecto de cambio climático EnBiC2-Lab.
label: Khaos Research · Universidad de Málaga
kind: work
role: Optimización de componentes, mejoras de interfaz e interoperabilidad con espacios de datos
stack: [Python, Apache Spark, Ontología BIGOWL, Orquestador DRAMA]
tags:
  - { name: Interoperabilidad, kind: eng }
  - { name: Rendimiento, kind: eng }
  - { name: Frontend, kind: eng }
  - { name: Python, kind: data }
  - { name: Big Data, kind: data }
diagram: titan
diagramAlt: "Arquitectura: un investigador construye un flujo en el editor de TITAN a partir de componentes de análisis descritos con la ontología BIGOWL. El orquestador DRAMA lo ejecuta en un clúster Big Data con Apache Spark. TITAN también se conecta con la plataforma de espacios de datos. Remarcado como trabajo mío: los componentes que optimicé y la interoperabilidad con el espacio de datos; el editor, mejorado junto al equipo, aparece con línea discontinua."
order: 5
---

## Contexto

**EnBiC2-Lab** (Environmental and Biodiversity Climate Change Lab) fue un proyecto de LifeWatch ERIC liderado por la Universidad de Málaga. Reunió a más de treinta investigadores de siete grupos para estudiar los efectos del cambio climático en tres ecosistemas andaluces: Cabo de Gata–Níjar, Sierra de las Nieves y Los Alcornocales. No era un único producto, sino un conjunto de microproyectos, desde bases de datos y sensores hasta servicios de análisis, que alimentaban un entorno virtual de investigación común.

El problema compartido por esos microproyectos era el análisis. Los científicos ambientales tenían conjuntos de datos grandes y heterogéneos sobre agua, suelo, aire, flora y fauna, pero montar un flujo Big Data solía exigir escribir código Spark y configurar la infraestructura a mano. **TITAN** fue la respuesta del proyecto y su mayor producto: una plataforma gratuita en la que un investigador compone un flujo de análisis a partir de componentes ya hechos y lo ejecuta sin tener que convertirse en ingeniero de datos. Cada componente está descrito con la ontología **BIGOWL**, así que la plataforma sabe qué consume y qué produce cada uno y puede guiar al usuario hacia conexiones que encajan.

## Qué construí

- **Optimicé muchos de los componentes de flujo de TITAN**, las piezas que los investigadores encadenan en el editor, escritos en Python.
- **Mejoré la interfaz del editor de flujos** junto al equipo de desarrollo, para que investigadores sin perfil de programación pudieran construir y seguir sus flujos.
- **Construí la interoperabilidad entre TITAN y la plataforma de espacios de datos**, para que TITAN y sus componentes formen parte de un espacio de datos europeo junto a los datos que analizan.

## Partes difíciles y decisiones

### Dos plataformas, dos vocabularios.
TITAN describe sus componentes con la ontología BIGOWL; el espacio de datos describe los activos con sus propios metadatos y políticas de uso. Conectarlos exigía traducir una descripción a la otra, para que los componentes de TITAN se pudieran publicar, encontrar y emparejar con los datos que necesitan sin perder lo que los hace funcionar.

### Optimizar una plataforma que ya se usa.
Los componentes de TITAN ya formaban parte de los flujos de los investigadores, así que las mejoras tenían que mantener funcionando los flujos existentes mientras los hacían más ligeros y fáciles de usar.

## Resultado

TITAN se convirtió en el producto principal de EnBiC2-Lab y se ofrece gratis como parte del entorno virtual de investigación Big Data del proyecto. Se ha usado en flujos científicos reales, como la predicción de polen a partir de datos meteorológicos, y gracias al trabajo de interoperabilidad ahora se conecta con la [plataforma de espacios de datos](/es/proyectos/plataforma-espacios-de-datos/).
