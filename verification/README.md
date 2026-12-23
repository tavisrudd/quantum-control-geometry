# Computational Verification

This directory contains the exact-arithmetic certificate supporting the four-regime qutrit witness (Theorem 3.1) and the seven-dimensional $K_1$-orbit span calculation (Theorem 4.2) in the manuscript.

## Replay command

From the paper root directory, run:

```bash
python3 verification/bracket_filtration_cert.py --check
sha256sum -c verification/MANIFEST.sha256
```

No external packages are required; the script uses only the Python 3 standard library (`fractions`, `hashlib`, `json`, `argparse`, `pathlib`).

## What is certified

For the traceless Hermitian qutrit generators
$A = \mathrm{diag}(-4, -1, 5)$ and
$B = \begin{pmatrix} 0 & i & 1 \\ -i & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}$
over $\mathbb{Q}(i)$, the script computes the real Lie-bracket filtration
$\mathfrak{g}_1 \subset \mathfrak{g}_2 \subset \dots \subset \mathfrak{sl}(3, \mathbb{C})$
using exact rational reduced row echelon form (RREF) in $\mathbb{Q}^{18}$:

1. Total step $s = 8$ and Hermitian step $7$, with growth vector $(2, 3, 5, 8, 10, 12, 14, 16)$ and cumulative Hermitian dimensions $(2, 4, 6, 8)$ at odd depths $(1, 3, 5, 7)$.
2. Cartan-involution parity at every depth (odd brackets Hermitian, even brackets skew-Hermitian).
3. Explicit bracket words forming an $\mathbb{R}$-basis of $\mathrm{Herm}_0(3)$.
4. The $K_1$-orbit span $P_{K_1} = \mathrm{span}\{\mathrm{ad}_D^k(A), \mathrm{ad}_D^k(B)\}$ (where $D = [B, A]$) has exact dimension $7$, is Hilbert--Schmidt orthogonal to $iD$, and $iD$ enters the Hermitian filtration at depth $7$.
5. Independent modular-arithmetic RREF over $\mathbb{F}_{1000003}$ and $\mathbb{F}_{1000033}$ confirms ranks $16$, $8$, $8$, and $7$ with no rank drop.

## Trust boundary

The certificate relies on exact integer and rational arithmetic in Python's `fractions.Fraction` and `int`. It certifies only the algebraic Lie-filtration dimensions, parity, orthogonality, and explicit bracket words for the fixed qutrit pair $(A, B)$; it does not numerically estimate the implicit constants in the Ball--Box theorem.
