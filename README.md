<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="Docs/Dark.png">
  <img alt="Americano" src="Docs/Light.png" width="720">
</picture>

**for those who care: a Zero Copy Research Build of VI for Mac.**

this is a research project. it explores whether VI can run natively on Apple Silicon Macs.<br>
the engine is at the start. nothing runs yet.

## legal

the Americano Project does not include, download, host, or link to game files, disc images, firmware, system software, or encryption keys. it never will.<br>
you supply your own legally obtained copies. read [Legal](Legal/Notice.md) before you contribute or use it.

## setup

```bash
git clone https://github.com/chalantpowered/Americano.git
cd Americano
```

requires Node 22 or newer. there are no dependencies to install.

## use

there is nothing to run yet. the only tooling is the progress graph generator:

```bash
node Platform/Zero/Build.js
open Docs/Progress.html
```

## progress

<img alt="Americano progress by level" src="Docs/Progress.svg" width="780">

each level is complete at 100%. the pulsing level is the one in work.<br>
the graph is generated from [Levels](Platform/Zero/Levels.js). for the clickable version, open `Docs/Progress.html` in a browser.

## tests

```bash
node --test Platform/SDK/*.js
```

the tests cover the progress data and the graph generator. there is no engine code to test yet.

the full manual for Americano is in [Overview](Docs/Overview.md).

</div>
