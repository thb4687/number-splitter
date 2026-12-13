# Contributing

Thanks for considering a contribution to Number Splitter.

- Report bugs using GitHub Issues. Include browser, expected behavior, actual behavior and reproducible steps.
- Use invented example numbers only; do not share real identifiers or other sensitive data.
- For changes, fork the repository, create a focused branch, and open a pull request describing the problem and solution.
- Install dependencies with `pnpm install --frozen-lockfile` (Node.js 22.12+ and pnpm 10).
- Run `pnpm check`, `pnpm exec vitest run client/src/lib/number-splitter.test.ts` and `pnpm build` before submitting.
- Preserve Arabic usability, keyboard accessibility and leading zeros. Add tests for changes to the splitting logic.

By submitting a contribution, you agree that it may be distributed under the repository's MIT license.
