import tseslint from "@typescript-eslint/eslint-plugin"
import tsparser from "@typescript-eslint/parser"
import prettierPlugin from "eslint-plugin-prettier"
import prettierConfig from "eslint-config-prettier"

export default [
	{
		ignores: ["node_modules/", "dist/"],
	},
	{
		languageOptions: {
			parser: tsparser,
			sourceType: "module",
		},
		plugins: {
			"@typescript-eslint": tseslint,
			prettier: prettierPlugin,
		},
		rules: {
			...tseslint.configs.recommended.rules,
			...prettierConfig.rules,
			"prettier/prettier": "error",
			"@typescript-eslint/no-explicit-any": "warn",
			"@typescript-eslint/no-unused-vars": ["warn"],
			"no-console": "warn",
		},
	},
]
