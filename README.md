# Number Splitter | مقسم الأرقام

A small Arabic-first web utility that splits a 14-digit string into three individually copyable groups (5–5–4). Useful when transferring long numeric identifiers into separate fields without retyping them.

أداة ويب بسيطة لتقسيم سلسلة من 14 رقمًا إلى ثلاث مجموعات (5–5–4) ونسخ كل مجموعة على حدة.

[Live demo / تجربة الأداة](https://number-splitter-silk.vercel.app)

## Usage

1. Enter or paste 14 digits.
2. The app displays three groups of 5, 5 and 4 digits.
3. Select a group to copy it to your clipboard.

Example: `12345678901234` → `12345`, `67890`, `1234`.

The splitter accepts Western, Arabic-Indic and Eastern Arabic-Indic digits, preserves leading zeros, and ignores non-digit characters. Clipboard access requires a supported secure browser context.

## Development

Use Node.js 22.12+ and pnpm 10.

```sh
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Open the local address displayed by Vite.

```sh
pnpm check
pnpm exec vitest run client/src/lib/number-splitter.test.ts
pnpm build
```

Built with React, TypeScript, Vite and Tailwind CSS.

## Contributing

Bug reports, accessibility improvements, translations and tests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT — see [LICENSE](LICENSE).
