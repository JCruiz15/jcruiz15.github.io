---
key: data-spaces
urlSlug: plataforma-espacios-de-datos
title: Plataforma de espacios de datos
summary: La interfaz y los microservicios que permiten a usuarios no técnicos compartir y consumir datos mediante conectores Eclipse EDC.
label: Ágora Datalab
kind: work
role: Ingeniero full stack — interfaz y microservicios backend; operación de EDC
period: "[confirmar]"
team: "[confirmar tamaño del equipo]"
stack: [Eclipse EDC, Java, Microservicios, APIs REST, Docker, Traefik, Authelia]
tags:
  - { name: Eclipse EDC, kind: eng }
  - { name: Microservicios, kind: eng }
  - { name: Frontend, kind: eng }
  - { name: Espacios de datos, kind: data }
diagram: data-spaces
diagramAlt: "Arquitectura: un usuario no técnico trabaja en la interfaz de la plataforma, que llama a los microservicios backend. Los microservicios gobiernan un conector Eclipse EDC que negocia contratos e intercambia datos con los conectores de otros participantes del espacio de datos. La interfaz y los microservicios son las partes que construí."
order: 2
draft: true
---

## Contexto

Los espacios de datos europeos permiten a las organizaciones compartir datos sin perder el control sobre quién los usa y cómo. La pieza base es el **Eclipse Dataspace Connector (EDC)**: cada participante ejecuta uno, publica activos con políticas de uso y negocia contratos con otros conectores antes de que se mueva ningún dato.

Ese modelo es potente pero abstracto. Activos, políticas, definiciones de contrato y procesos de transferencia tienen sentido para un ingeniero; no para la empresa agroalimentaria o el organismo público dueño de los datos. La plataforma tenía que ocultar esa maquinaria sin ocultar el control que les da.

## Qué construí

- Construí la **interfaz de usuario** de la plataforma, convirtiendo los conceptos de EDC en pasos sencillos: publicar un conjunto de datos, decidir quién puede usarlo, encontrar datos de otros y solicitarlos.
- Construí los **microservicios backend** que hay detrás, que envuelven las APIs de gestión del conector y mantienen la interfaz libre de detalles del protocolo.
- Participo en la gestión de los **conectores Eclipse EDC** de la plataforma: configuración, despliegue y que sigan comunicándose con otros participantes.
- Desplegué los servicios detrás de **Traefik** y **Authelia** para el enrutado y el inicio de sesión único. [confirmar]

## Partes difíciles y decisiones

### Hacer comprensibles los contratos.
Una negociación de contrato en EDC es un proceso asíncrono de varios pasos. Mostrar cada estado confundiría al usuario; ocultarlo del todo le dejaría adivinando. La interfaz muestra unos pocos estados humanos y explica qué pasará después, mientras los servicios siguen los estados reales del protocolo por debajo.

### Mantener la interfaz independiente del conector.
Las APIs del conector cambian entre versiones de EDC. Poner una capa de microservicios entre la interfaz y el conector hizo que las actualizaciones toquen un solo sitio y que la interfaz evolucione a su ritmo.

## Resultado

La plataforma la usan [confirmar: quién la usa — socios, pilotos, proyectos]. La presento con regularidad a directivos de empresas e instituciones, también en la AI Expo de Granada. [confirmar]
