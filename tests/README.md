# Test suite layout

- `examples/` — a working reference test showing project conventions. Not part of any task; leave it as-is.
- `broken/` — an inherited test with a real bug. Task 6 asks you to diagnose and fix it.
- Everything else (your new specs, page objects, fixtures) goes directly under `tests/` — organize it however you'd structure a real project. A `tests/pages/` folder is a reasonable place for page objects once you get to Task 7.

The optional bonus algorithm exercises are not Playwright tests and don't live here — see the sibling `algorithms/` folder.
