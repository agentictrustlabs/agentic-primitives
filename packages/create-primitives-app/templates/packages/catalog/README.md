# @starter/catalog

Every published `@agenticprimitives/*` package, in one dependency list. **It exports nothing.**

It exists so `pnpm install` in this repo pulls the entire published surface, and
`pnpm check:packages` can then import each entry point *for real* rather than asserting from a table
that it would work.

```sh
pnpm check:packages                      # registry versions + a live import check for all 83
pnpm --filter @starter/catalog test      # import check only, offline
```

```
83 packages · 83 installed and importing · 0 unpublished · 0 broken
```

## Why this is worth a package

The substrate ships 83 libraries with a dense peer graph. The failure most third-party developers
hit first is not "the API is wrong" — it is **"this package does not resolve in my runtime"**: an
ESM-only entry point, a missing peer, a package that publishes only subpaths.

A harness that installs all of them and imports each one turns that into a ten-second check instead
of a mystery you hit in week two.

## What the check covers

The checker reads the exact versions from this package’s dependencies. It fails if a pinned
version is missing from npm, the install disagrees with the pin, or a default entry point fails
to import. The contracts package exposes only subpaths and is reported separately. The
release generator reads its deployment manifests and copies its ABI files.

The [package guide](../../docs/packages.md) groups the packages by purpose. For example,
`acp` and `runtime-member` admit an external runtime, while `service-host` embeds the harness.
