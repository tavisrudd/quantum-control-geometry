export SOURCE_DATE_EPOCH = 1767225600
export FORCE_SOURCE_DATE = 1
SHELL := /bin/bash
.PHONY: check update typeset verify

# toolchain/ holds only the flake files, so Nix does not copy the paper into its store.
check update:
	nix develop 'path:./toolchain#manuscript-pdf' --command $(MAKE) typeset verify ACTION=$@

typeset:
	@set -eu; tmp=$$(mktemp -d); trap 'rm -rf "$$tmp"' EXIT; \
	for pass in 1 2 3; do \
	  pdflatex -halt-on-error -interaction=nonstopmode -file-line-error \
	    -output-directory="$$tmp" main.tex >"$$tmp/build.log" || \
	    { tail -n 12 "$$tmp/build.log"; exit 1; }; \
	done; \
	if grep -m 10 -E 'Overfull|LaTeX Warning:|Package .* Warning:|Missing character:' "$$tmp/main.log"; then exit 1; fi; \
	pdfinfo "$$tmp/main.pdf" | grep -E '^(Title|Author|Pages):'; \
	if test "$(ACTION)" = update; then cp "$$tmp/main.pdf" main.pdf; \
	else cmp "$$tmp/main.pdf" main.pdf; fi

verify:
	@set -eu; \
	python3 verification/bracket_filtration_cert.py --check; \
	sha256sum -c verification/MANIFEST.sha256; \
	mhash=$$(sha256sum verification/MANIFEST.sha256 | awk '{print $$1}'); \
	grep -q "$$mhash" main.tex || { echo "Manifest hash $$mhash missing from main.tex"; exit 1; }
