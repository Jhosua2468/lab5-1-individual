import js from "@eslint/js";
export default [
    js.configs.recommended,
    {
        rules: { "no-unused-vars": "error", "no-undef": "warn" },
        languageOptions: { globals: { "require": "readonly", "module": "readonly", "process": "readonly", "describe": "readonly", "test": "readonly", "expect": "readonly" } }
    }
];
