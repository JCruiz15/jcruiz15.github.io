---
key: titan
urlSlug: titan
title: TITAN
summary: A free, knowledge-based platform for designing and running Big Data analytics workflows, built within the EnBiC2-Lab climate-change project.
label: Khaos Research · Universidad de Málaga
kind: work
role: Component optimization, interface improvements and data-space interoperability
stack: [Python, Apache Spark, BIGOWL ontology, DRAMA orchestrator]
tags:
  - { name: Interoperability, kind: eng }
  - { name: Performance, kind: eng }
  - { name: Frontend, kind: eng }
  - { name: Python, kind: data }
  - { name: Big Data, kind: data }
diagram: titan
diagramAlt: "Architecture: a researcher builds a workflow in TITAN’s editor from analysis components described with the BIGOWL ontology. The DRAMA orchestrator runs it on a Big Data cluster with Apache Spark. TITAN also connects to the data spaces platform. Outlined as my work: the components I optimized and the interoperability with the data space; the editor, improved together with the team, is outlined with a dashed line."
order: 5
---

## Context

**EnBiC2-Lab** (Environmental and Biodiversity Climate Change Lab) was a LifeWatch ERIC project led by the Universidad de Málaga. It brought together more than thirty researchers from seven groups to study the effects of climate change across three Andalusian ecosystems: Cabo de Gata–Níjar, Sierra de las Nieves and Los Alcornocales. It was not one product but a set of micro-projects, from databases and sensors to analysis services, all feeding a shared virtual research environment.

The common problem across those micro-projects was analysis. Environmental scientists had large, heterogeneous datasets about water, soil, air, flora and fauna, but building a Big Data pipeline usually meant writing Spark code and wiring infrastructure by hand. **TITAN** was the project’s answer, and its largest product: a free platform where a researcher composes an analytics workflow from ready-made components and runs it without becoming a data engineer. Every component is described with the **BIGOWL** ontology, so the platform knows what each one consumes and produces and can guide the user towards connections that fit.

## What I built

- **Optimized many of TITAN’s workflow components**, the building blocks researchers chain together in the editor, written in Python.
- **Improved the workflow editor’s interface** together with the development team, so researchers without a programming background could build and follow their workflows.
- **Built the interoperability between TITAN and the data spaces platform**, so TITAN and its components can take part in a European data space alongside the datasets they analyze.

## Hard parts and decisions

### Two platforms, two vocabularies.
TITAN describes its components with the BIGOWL ontology; the data space describes assets with its own metadata and usage policies. Connecting them meant translating one description into the other, so that TITAN’s components could be published, found and matched with the data they need without losing what makes them work.

### Optimizing a platform that people already use.
TITAN’s components were already part of researchers’ workflows, so improvements had to keep existing workflows running while making them lighter and easier to use.

## Result

TITAN became the main product of EnBiC2-Lab and is offered for free as part of the project’s Big Data virtual research environment. It has been used for real scientific workflows, such as pollen forecasting from meteorological data, and through the interoperability work it now connects with the [data spaces platform](/projects/data-spaces-platform/).
