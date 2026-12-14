---
key: disaster-recovery
urlSlug: recuperacion-desastres-aws
title: Recuperación ante desastres en AWS
summary: Un despliegue en AWS que respalda una plataforma on-premise, conectado mediante un túnel seguro.
label: Ágora Datalab
kind: work
role: Infraestructura — diseño y despliegue
stack: [AWS, Docker, Túnel seguro, Linux]
tags:
  - { name: AWS, kind: eng }
  - { name: Infraestructura, kind: eng }
  - { name: Redes, kind: eng }
  - { name: Copias de seguridad, kind: data }
diagram: disaster-recovery
diagramAlt: "Arquitectura: la plataforma on-premise ejecuta los servicios y los datos. Un túnel seguro la conecta con un entorno de recuperación en AWS, que recibe las copias de seguridad y puede tomar el relevo si falla el sitio on-premise. El entorno de recuperación en AWS y el túnel son las partes que construí."
order: 4
---

## Contexto

La plataforma se ejecuta on-premise. Eso mantiene los datos cerca y los costes previsibles, pero un único sitio es un único punto de fallo: un corte de luz, un fallo de hardware o una caída de red dejarían todo el espacio de datos fuera de servicio.

## Qué construí

- Diseñé y desplegué un **entorno de recuperación en AWS** que replica lo que la plataforma on-premise necesita para seguir funcionando.
- Conecté ambos lados con un **túnel seguro**, para que las copias y el tráfico de gestión nunca crucen internet en claro.
- Monté el **flujo de copias de seguridad** de on-premise a AWS.

## Partes difíciles y decisiones

### Dos entornos, una plataforma.
Un sitio de recuperación solo sirve si funciona el día que se necesita. Mantener la configuración sincronizada entre on-premise y AWS era tan importante como copiar los datos.

### Seguridad sin superficie pública.
Exponer la plataforma on-premise a la nube mediante endpoints públicos habría ampliado su superficie de ataque. Un túnel mantuvo el enlace privado y la red on-premise cerrada.

## Resultado

El resultado fue satisfactorio: la plataforma, que hoy da servicio a más de 50 participantes repartidos en hasta 8 espacios de datos, cuenta ahora con una copia externa y un entorno de recuperación listo para tomar el relevo.
