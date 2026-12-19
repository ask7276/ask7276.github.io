---
title: "TIL: Python generators and lazy evaluation"
date: 2026-11-14
category: tech
summary: "yield, memory use, and when generators beat lists."
---

A generator is a function that uses `yield` instead of `return`. Each call to `next()` runs the function until the next `yield`, then pauses with its local state intact.

```python
def squares(n):
    for i in range(n):
        yield i * i

for s in squares(5):
    print(s)
```

## Why bother

Lists hold every element in memory. Generators hold **one** - plus whatever the function needs to produce the next one.

For a list of a million integers, that's roughly 30 MB vs. a few hundred bytes.

## When they don't help

- You need to iterate twice. A generator is exhausted after one pass.
- You need random access by index.
- You need `len()`.

For streaming data, log processing, or any pipeline where you'd otherwise build an intermediate list only to immediately iterate over it - generators pay off.
