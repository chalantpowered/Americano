<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="Docs/Dark.png">
  <img alt="Americano" src="Docs/Light.png" width="720">
</picture>

**experiments in running legally obtained Xbox games on Apple Silicon.**

Americano is a research project. It explores whether Xbox games, from copies you own, can run natively on Apple Silicon Macs.<br>
The engine is at the start. Nothing runs yet.

## legal

Americano does not include, download, host, or link to game files, disc images, firmware, system software, or encryption keys. It never will.<br>
You supply your own legally obtained copies. Read [Legal](Legal/Notice.md) before you contribute or use it.

## setup

```bash
git clone https://github.com/chalantpowered/Americano.git
cd Americano
```

Requires Node 22 or newer. There are no dependencies to install.

## use

There is nothing to run yet. The only tooling is the progress graph generator:

```bash
node Platform/Zero/Build.js
open Docs/Progress.html
```

## progress

<img alt="Americano progress by level" src="Docs/Progress.svg" width="780">

Each level is complete at 100%. The pulsing level is the one in work.<br>
The graph is generated from [Levels.js](Platform/Zero/Levels.js). For the clickable version, open `Docs/Progress.html` in a browser.

## tests

```bash
node --test Platform/SDK/*.js
```

The tests cover the progress data and the graph generator. There is no engine code to test yet.

## limits

- No game runs. No engine component exists yet beyond the repository scaffold.
- Progress percentages are set by hand until there are tests that can measure them.
- GitHub shows the animated graph in this README but not the clickable one. The clickable page needs a local browser.
- No license has been chosen yet.
- Nothing here is legal advice.

The full manual is in [Docs/Overview.md](Docs/Overview.md).

</div>
