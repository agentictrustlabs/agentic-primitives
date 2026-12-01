# Interpret the release checks

Run `pnpm release:validate` to compare the manifest, catalog, ABI digests and integrity entries. Use `pnpm doctor:full` when deployed runtime code matters. Record the chain and verification method alongside the result so a later reviewer can tell what was observed. [Worked reference](https://github.com/agentictrustlabs/agentic-primitives/blob/main/docs/release-binding.md).
