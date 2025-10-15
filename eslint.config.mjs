import { dirname } from "path"
import { fileURLToPath } from "url"
import { FlatCompat } from "@eslint/eslintrc"
import js from "@eslint/js"
import globals from "globals"
import tseslint from "typescript-eslint"
import { defineConfig } from "eslint/config"

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const compat = new FlatCompat({
  baseDirectory: __dirname,
});

export default defineConfig([
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
  {
    ignores:
      [
        ".next/**",
        ".env",
        "node_modules",
        "public/**",
        "next.config.js",
        "postcss.config.js"
      ]
  },
  {
    languageOptions: { globals: { ...globals.browser, ...globals.node } }
  },
  { files: ["**/*.{js,mjs,cjs,ts}"], plugins: { js }, extends: ["js/recommended"] },
  { files: ["**/*.{js,mjs,cjs,ts}"], languageOptions: { globals: globals.browser } },
  {
    rules: {
      "no-unused-vars": ["warn"],
      "no-undef": ["warn"],
      "quotes": ["warn", "double", { "avoidEscape": true }],
      "semi": ["warn", "always"],
      "indent": ["warn", 2],
      "class-methods-use-this": "warn",
      "eol-last": ["warn", "always"],
      "no-unused-expressions": ["warn"],
      "no-multiple-empty-lines": ["error", { "max": 1 }],
      "no-trailing-spaces": ["warn"],
      "no-useless-constructor": 0,
      "no-loop-func": 0,
    }
  },

  js.configs.recommended,
  tseslint.configs.recommended,
])


// import { defineConfig } from "eslint/config";
// import js from "@eslint/js";
// import next from "@next/eslint-plugin-next"

// import { FlatCompat } from '@eslint/eslintrc'

// const compat = new FlatCompat({
//   baseDirectory: import.meta.dirname,
// })

// export default defineConfig([
//   ...compat.extends('next/core-web-vitals', 'next/typescript'),
//   {
//     files: ["**/*.ts", "**/*.js"], plugins: { js }, extends: ["js/recommended"],
//     plugins: { next },
//     ignores: [
//       "node_modules/**",
//       ".next/**",
//       "out/**",
//       "build/**",
//       "next-env.d.ts",
//     ],
//     // extends: ["next/core-web-vitals", "next/typescript"]
//   },
//   {
//     rules: {
//       "no-unused-vars": "warn",
//       "no-undef": "warn",
//     },
//   },
// ]);




// import cssLint from "eslint-plugin-css-modules"

// const eslintConfig = [
//   ...compat.extends("next/core-web-vitals", "next/typescript", "plugin:css-modules/recommended"),
//   // cssLint:
//   // {
//   //   "plugins": [
//   //     "css-modules"
//   //   ],
//   //   "extends": [
//   //     "plugin:css-modules/recommended"
//   //   ]
//   // },
//   {
//     ignores: [
//       "node_modules/**",
//       ".next/**",
//       "out/**",
//       "build/**",
//       "next-env.d.ts",
//     ],
//   },

// ];

// export default eslintConfig;
