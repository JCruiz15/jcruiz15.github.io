---
key: llm-extractor
urlSlug: llm-metadata-extractor
title: LLM metadata extractor
summary: An LLM pipeline that reads an uploaded dataset and pre-fills its quality and agri-food metadata.
label: Ágora Datalab
kind: work
role: Review interface, deployment and integration
stack: [LLMs, Python, Fine-tuning, Docker, Traefik, Authelia]
tags:
  - { name: LLMs, kind: data }
  - { name: Fine-tuning, kind: data }
  - { name: Multimodal, kind: data }
  - { name: Review UI, kind: eng }
  - { name: Deployment, kind: eng }
diagram: llm-extractor
diagramAlt: "Pipeline: a user uploads a dataset; an LLM extraction service reads it and proposes quality and agri-food metadata; the user checks and corrects the proposal in a review interface; the approved metadata is published to the data-space catalog. The review interface, deployment and integration are the parts I owned."
order: 3
---

## Context

Data in a data space is only findable if it is well described. Filling in quality and agri-food metadata by hand is slow, and the people uploading data are rarely the ones who know the vocabulary. The result was incomplete descriptions and data nobody could find.

## What I built

- Built the **review interface**, where the user sees the metadata the model proposes, field by field, and accepts or corrects it before anything is published.
- Deployed the extractor as a service behind **Traefik** and **Authelia**, alongside the rest of the platform.
- Integrated it into the data-space upload flow, so extraction happens as part of publishing, not as a separate tool.

## Hard parts and decisions

### The model proposes, the person decides.
An LLM can be confidently wrong. Instead of writing its output straight into the catalog, every field passes through a human review step. The interface is designed so that confirming a good suggestion is one action and fixing a bad one is not much more.

### Latency people can live with.
Large general models were too slow for an interactive upload. The team fine-tuned a model to bring latency down to something a person will wait for.

### Datasets don’t come in one shape.
Uploads arrive as tables, documents and other formats, so the pipeline accepts multimodal inputs rather than assuming a CSV.

## Result

The extractor is part of the platform’s upload flow, which today serves more than 50 participants across up to 8 data spaces. The result was satisfactory: descriptions arrive pre-filled, and people only review and correct them.
