import config from "@martinrun/frontend-config/eslint";

export default [
  ...config(),
  {
    // TanStack Router file-based routes always export both `Route` and the
    // page component from the same file — that's the convention, not a bug.
    files: ["src/routes/**"],
    rules: { "react-refresh/only-export-components": "off" },
  },
  {
    // Vendored shadcn/ui primitives are not hand-edited, and they write
    // `import * as React from "react"` even where only React's types are used. The rule
    // consistent-type-imports reports that, which would otherwise force edits to
    // files a `shadcn add` update overwrites.
    files: ["src/components/ui/**/*.{ts,tsx}"],
    rules: { "@typescript-eslint/consistent-type-imports": "off" },
  },
];
