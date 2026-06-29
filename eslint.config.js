import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";

// Minimal local plugin: marks identifiers referenced through JSX as "used"
// so core no-unused-vars doesn't flag JSX-only imports (e.g. `motion` in
// `<motion.div>`). Avoids pulling in the full eslint-plugin-react dependency.
const jsxUsesVars = {
  rules: {
    "jsx-uses-vars": {
      create(context) {
        const sourceCode = context.sourceCode ?? context.getSourceCode();
        function markUsed(node) {
          // Walk to the root identifier of a (possibly nested) JSX name.
          let name = node;
          while (name.type === "JSXMemberExpression") name = name.object;
          if (name.type !== "JSXIdentifier") return;
          const scope = sourceCode.getScope ? sourceCode.getScope(node) : context.getScope();
          let variable;
          for (let s = scope; s && !variable; s = s.upper) {
            variable = s.variables.find((v) => v.name === name.name);
          }
          if (variable) {
            variable.eslintUsed = true;
          }
        }
        return {
          JSXOpeningElement(node) {
            markUsed(node.name);
          },
        };
      },
    },
  },
};

export default [
  { ignores: ["dist", "dev-dist"] },
  {
    files: ["**/*.{js,jsx}"],
    languageOptions: {
      ecmaVersion: 2021,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: "latest",
        ecmaFeatures: { jsx: true },
        sourceType: "module",
      },
    },
    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
      jsx: jsxUsesVars,
    },
    rules: {
      ...js.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      "react-refresh/only-export-components": ["warn", { allowConstantExport: true }],
      "jsx/jsx-uses-vars": "error",
      "no-unused-vars": ["error", { varsIgnorePattern: "^[A-Z_]" }],
    },
  },
];
