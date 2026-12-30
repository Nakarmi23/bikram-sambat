---
'@nakarmi23/bikram-sambat': patch
---

Treat zero as a setter argument. `day(0)` and `set('day', 0)` select Sunday, `date(0)` and `month(0)` roll back to the previous month and year respectively, and `year(0)` triggers the existing range check.

Reject non-integer values in `year()`, `month()`, `date()`, `day()` and `set()` before performing calendar arithmetic.
