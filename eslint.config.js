import js from "@eslint/js";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";

export default defineConfig([
  globalIgnores(["**/dist"]),
  {
    files: ["**/*.{js,jsx}"],
    extends: [js.configs.recommended],
  },
  {
    files: ["backend/**/*.js", "**/*.config.js"],
    languageOptions: { globals: { ...globals.node, Bun: "readonly" } },
  },
  {
    files: ["frontend/{src,test}/**/*.{js,jsx}"],
    extends: [reactHooks.configs.flat.recommended, reactRefresh.configs.vite],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
  {
    // shadcn components export their variants next to the component
    files: [
      "frontend/src/components/ui/**",
      "frontend/src/components/theme-provider.jsx",
      "frontend/test/**",
    ],
    rules: { "react-refresh/only-export-components": "off" },
  },
]);
