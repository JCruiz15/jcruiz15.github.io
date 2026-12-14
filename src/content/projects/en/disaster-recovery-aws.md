---
key: disaster-recovery
urlSlug: disaster-recovery-aws
title: Disaster recovery on AWS
summary: An AWS deployment that backs up an on-premise platform, linked to it by a secure tunnel.
label: Ágora Datalab
kind: work
role: Infrastructure — design and deployment [confirm]
period: "[confirm]"
team: "[confirm team size]"
stack: [AWS, Docker, Secure tunnel, Linux]
tags:
  - { name: AWS, kind: eng }
  - { name: Infrastructure, kind: eng }
  - { name: Networking, kind: eng }
  - { name: Backups, kind: data }
diagram: disaster-recovery
diagramAlt: "Architecture: the on-premise platform runs the services and data. A secure tunnel connects it to a recovery environment on AWS, which receives backups and can take over if the on-premise site fails. The AWS recovery environment and the tunnel are the parts I built."
order: 4
draft: true
---

## Context

The platform runs on-premise. That keeps data close and costs predictable, but a single site is a single point of failure: a power cut, a hardware fault or a network outage would take the whole data space offline.

## What I built

- Designed and deployed a **recovery environment on AWS** that mirrors what the on-premise platform needs to keep running. [confirm]
- Linked both sides with a **secure tunnel**, so backups and management traffic never cross the public internet in the clear.
- Set up the **backup flow** from on-premise to AWS. [confirm frequency and what is backed up]

## Hard parts and decisions

### Two environments, one platform.
A recovery site is only useful if it actually works on the day it is needed. Keeping configuration in step between on-premise and AWS was as important as copying the data. [confirm how you handled it]

### Security without a public surface.
Exposing the on-premise platform to the cloud over public endpoints would have widened its attack surface. A tunnel kept the link private and the on-premise network closed.

## Result

[confirm: current state — e.g. recovery tested, recovery time objective. Only real numbers.]
