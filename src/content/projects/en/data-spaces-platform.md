---
key: data-spaces
urlSlug: data-spaces-platform
title: Data Spaces platform
summary: The interface and microservices that let non-technical users share and consume data through dataspace connectors.
label: Ágora Datalab
kind: work
role: Full-stack engineer — UI, backend microservices and connector operations
stack: [Java, Microservices, REST APIs, Docker, Traefik, Authelia]
tags:
  - { name: Microservices, kind: eng }
  - { name: Frontend, kind: eng }
  - { name: Connectors, kind: eng }
  - { name: Data spaces, kind: data }
diagram: data-spaces
diagramAlt: "Architecture: a non-technical user works in the platform UI, which calls backend microservices. The microservices drive the platform’s dataspace connector, which negotiates contracts and exchanges data with other participants’ connectors in the data space. The UI and microservices are the parts I built; I also help run the connector."
order: 2
---

## Context

European data spaces let organizations share data while keeping control over who uses it and how. The building block is the **dataspace connector**: each participant runs one, publishes assets with usage policies, and negotiates contracts with other connectors before any data moves.

That model is powerful but abstract. Assets, policies, contract definitions and transfer processes make sense to an engineer; they don’t to the agri-food company or public body that owns the data. The platform had to hide that machinery without hiding the control it gives them.

## What I built

- Built the platform’s **user interface**, turning connector concepts into plain steps: publish a dataset, decide who can use it, find data from others and request it.
- Built the **backend microservices** behind it, which wrap the connector’s management APIs and keep the UI free of protocol details.
- Help run the platform’s **dataspace connectors**: configuration, deployment and keeping them talking to other participants.
- Deployed the services behind **Traefik** and **Authelia** for routing and single sign-on.

## Hard parts and decisions

### Making contracts understandable.
A contract negotiation between connectors is a multi-step, asynchronous process. Exposing each state would confuse users; hiding it entirely would leave them guessing. The UI shows a small number of human states and explains what happens next, while the services track the real protocol states underneath.

### Keeping the UI independent of the connector.
The connector’s APIs change between versions. Putting a microservice layer between the UI and the connector meant upgrades touch one place, and the interface can evolve on its own schedule.

## Result

The platform is in production and today serves **more than 50 participants across up to 8 data spaces**. I present it regularly to company and institution leaders, including at AI Expo Granada.
