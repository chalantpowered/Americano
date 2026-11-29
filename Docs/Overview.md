# Americano

Americano is a research project. Its goal is to experiment with running legally obtained copies of Xbox games on Apple Silicon Macs. It is at the start of the engine.

## Scope

- Run games the user already owns, from files the user supplies.
- Target Apple Silicon Macs only.
- Stay a research build. Compatibility, performance and completeness are open questions, not promises.

## Legal position

- No game files, disc images, firmware, system software or encryption keys are ever included, downloaded, hosted or linked to by this repository.
- The user supplies content from copies they legally own.
- Contributions that include such material are rejected.

See the [Legal](../Legal/Notice.md) folder for the notices, ownership terms, trademark statement and contribution rules. Nothing in this repository is legal advice.

## Layout

| Path | What it holds |
| --- | --- |
| `Platform/Zero/` | All source. One flat folder. |
| `Platform/SDK/` | All tests. |
| `Docs/` | This manual, the wordmark (`Light.png`, `Dark.png`) and the progress graphs. |
| `Legal/` | Notices and terms. |

## Levels

Progress is tracked in `Platform/Zero/Levels.js` as levels with a whole percent and a state.

| Level | What it covers |
| --- | --- |
| ground | repository, conventions, legal notices |
| engine | core runtime on Apple Silicon: cpu translation, memory map, kernel services |
| graphics | translate the gpu command stream to Metal |
| audio | mix and output game audio through Core Audio |
| input | map controllers and keyboard to the game's input |
| first boot | a user-supplied game reaches its first frame |

States:

- `done` is 100%.
- `active` is the level in work. It pulses in the graph.
- `queued` is 0% and not started.

## Progress graphs

`node Platform/Zero/Build.js` writes two files from `Levels.js`:

- `Docs/Progress.svg`: animated white-pill loaders, embedded in the README. Follows the viewer's light or dark theme.
- `Docs/Progress.html`: the interactive version. Filter by state, select a level for its details.

The tests fail if either file is out of date with `Levels.js`. Regenerate after changing the levels.

## Tests

```bash
node --test Platform/SDK/*.js
```
