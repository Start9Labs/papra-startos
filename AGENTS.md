# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Keep the `-root` image tag while `init-dirs` creates the data directories.** StartOS mounts volumes root-owned and empty, and Papra will not create `db/` and `documents/` itself.
- **`config.json` is the package's file, not Papra's.** Papra reads only the environment built in `main`, so an action's write does nothing until the daemon restarts.
