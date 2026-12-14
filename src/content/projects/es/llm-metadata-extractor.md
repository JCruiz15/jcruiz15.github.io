---
key: llm-extractor
urlSlug: extractor-metadatos-llm
title: Extractor de metadatos con LLM
summary: Un sistema con LLM que lee el dato subido y rellena sus metadatos de calidad y agroalimentarios.
label: Ágora Datalab
kind: work
role: Interfaz de revisión, despliegue e integración
stack: [LLMs, Python, Fine-tuning, Docker, Traefik, Authelia]
tags:
  - { name: LLMs, kind: data }
  - { name: Fine-tuning, kind: data }
  - { name: Multimodal, kind: data }
  - { name: Interfaz de revisión, kind: eng }
  - { name: Despliegue, kind: eng }
diagram: llm-extractor
diagramAlt: "Flujo: un usuario sube un conjunto de datos; un servicio de extracción con LLM lo lee y propone metadatos de calidad y agroalimentarios; el usuario revisa y corrige la propuesta en una interfaz de revisión; los metadatos aprobados se publican en el catálogo del espacio de datos. La interfaz de revisión, el despliegue y la integración son las partes de las que me encargué."
order: 3
---

## Contexto

Un dato en un espacio de datos solo se encuentra si está bien descrito. Rellenar a mano los metadatos de calidad y agroalimentarios es lento, y quien sube el dato rara vez conoce el vocabulario. El resultado eran descripciones incompletas y datos que nadie encontraba.

## Qué construí

- Construí la **interfaz de revisión**, donde el usuario ve los metadatos que propone el modelo, campo a campo, y los acepta o corrige antes de publicar nada.
- Desplegué el extractor como servicio detrás de **Traefik** y **Authelia**, junto al resto de la plataforma.
- Lo integré en el flujo de subida del espacio de datos, para que la extracción ocurra al publicar y no en una herramienta aparte.

## Partes difíciles y decisiones

### El modelo propone, la persona decide.
Un LLM puede equivocarse con total seguridad. En lugar de escribir su salida directamente en el catálogo, cada campo pasa por una revisión humana. La interfaz está pensada para que confirmar una buena sugerencia sea una sola acción y corregir una mala no cueste mucho más.

### Una latencia aceptable.
Los modelos generales grandes eran demasiado lentos para una subida interactiva. El equipo ajustó (fine-tuning) un modelo para bajar la latencia a algo que una persona esté dispuesta a esperar.

### Los datos no llegan con una sola forma.
Las subidas llegan como tablas, documentos y otros formatos, así que el sistema acepta entradas multimodales en lugar de dar por hecho un CSV.

## Resultado

El extractor forma parte del flujo de subida de la plataforma, que hoy da servicio a más de 50 participantes repartidos en hasta 8 espacios de datos. El resultado fue satisfactorio: las descripciones llegan rellenadas y la persona solo tiene que revisarlas y corregirlas.
