---
title: "Notes on Designing Data-Intensive Applications"
date: 2026-11-20
category: books
summary: "Part 1: reliability, scalability and data models."
---

Part 1 of Kleppmann's book is the clearest statement I've read of what "data-intensive" actually means and the three properties every such system has to reason about.

## Reliability

A reliable system keeps doing the right thing under adversity: hardware faults, software bugs, operator mistakes. The lesson is that you cannot *avoid* faults - you design so they don't become failures.

## Scalability

Scalability is the ability to cope with increased load, and the first job is to describe load with the right parameter. For Twitter, it's not just tweets per second - it's the fan-out of each tweet into followers' timelines.

## Maintainability

Three sub-goals: operability, simplicity, evolvability. The one I undervalued before this book is **simplicity** - a system made of too-clever abstractions decays even when nothing breaks.

## Data models

Relational, document, graph. The chapter made me re-evaluate when document stores are actually worth it (locality for a self-contained record) vs. when they're just hiding joins that will come back.
