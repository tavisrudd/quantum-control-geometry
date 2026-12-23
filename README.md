# Sub-Riemannian Control Geometry of Quantum Monotone Metrics: Curvature-Scale Cost Spectra and Holonomy Tomography

Tavis Rudd · December 2026

[![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25556017-blue.svg)](https://doi.org/10.5281/zenodo.25556017) · Originally published 2026-12-23 ([10.5281/zenodo.25556018](https://doi.org/10.5281/zenodo.25556018))

[TeX source](main.tex) · [Verification](verification/README.md) · [Build](#building-the-paper)

## Overview

A monotone metric turns every observable into a flow on quantum states. For the Bogoliubov–Kubo–Mori metric ($q=0$), the flows of a space $P$ of observables stay on a flat exponential family. For every other member $f_q$ of the power family, $0<q\le 1$, two generic observables on $n\ge 3$ levels reach every faithful state. This paper asks what that extra freedom costs as $q$ falls to zero, where cost means the total size $\int\|A(t)\|_F\,dt$ of the control.

- **Any route.** The answer depends on the bracket depth $r_*$ of the target, the length of the iterated brackets of observables needed to produce its logarithm. From the maximally mixed state the least cost is of order $q^{-(1-1/r_*)}$. One explicit pair of qutrit observables, checked by an exact rational certificate, shows the depths 1, 3, 5 and 7.
- **Routes in a bounded region.** Every target off the original leaf now costs at least a multiple of $q^{-2}$. This rate is reached up to an $O(q^2)$ endpoint error on an explicit subspace. With two observables $A,B$, the direction $i[B,A]$ lies outside that subspace, and every target with a component along it costs at least a multiple of $q^{-4}$.
- **Finding the metric from noisy loops.** Loops of bounded radius need of order $q^{-4}$ measurements to tell $f_q$ from the Bogoliubov–Kubo–Mori metric. Loops of radius $2/q$ need only a bounded number.

The flows are mathematical controls and need not be physical quantum channels.

## Building the paper

With Nix flakes enabled, run `make check` in this directory to rebuild
in a temporary directory, compare the PDF byte for byte, and replay the
exact rational filtration certificate. Run `make update` to regenerate the
tracked PDF.

## AI assistance

This project was developed with extensive assistance from OpenAI Codex and
Anthropic Claude. Under the author's direction, the systems assisted with
proof exploration, literature research, exact computation, verification,
and manuscript drafting and revision. The author checked the resulting
arguments, computations, code, and cited sources, reviewed and edited all
AI-assisted material, and assumes responsibility for all content.

## Citation

Tavis Rudd, *Sub-Riemannian Control Geometry of Quantum Monotone Metrics: Curvature-Scale Cost Spectra and Holonomy Tomography*, December 2026.

## License

Creative Commons Attribution 4.0 International. [License text](LICENSE)
