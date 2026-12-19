---
title: "How database indexes actually work"
date: 2026-11-28
category: tech
summary: "B-trees, LSM trees, and why your query plan picks one."
featured: true
---

An index is just a second data structure that lets the database find rows faster than scanning the whole table. The two shapes that matter in practice are **B-trees** and **LSM trees**.

## B-trees

B-trees are the default in most relational databases - Postgres, MySQL/InnoDB, SQL Server. They keep keys sorted on disk in fixed-size pages, with internal nodes pointing down to leaf pages that hold the actual values.

Lookups are logarithmic. Range scans are cheap because the leaves form a linked list. Writes are slower than reads because each update has to find the right page and may trigger a split.

## LSM trees

LSM (Log-Structured Merge) trees - used by RocksDB, Cassandra, LevelDB - absorb writes into an in-memory buffer, then flush sorted "runs" to disk. A background compaction job merges runs together.

Writes are fast and sequential. Reads may have to check several runs, which is why LSM stores lean on bloom filters.

## When each wins

| Workload | B-tree | LSM |
|---|---|---|
| Read-heavy, point lookups | ✓ | |
| Write-heavy, append-mostly | | ✓ |
| Range scans | ✓ | ✓ |
| Mixed, with deletes | ✓ | |

The query planner doesn't actually pick between B-tree and LSM - the engine does, when you choose the store. What the planner picks is whether to *use* an index at all, and that's driven by statistics: cardinality, selectivity, and the cost of random I/O vs. a sequential scan.
