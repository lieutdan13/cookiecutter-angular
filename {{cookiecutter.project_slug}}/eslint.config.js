// @ts-check
const eslint = require("@eslint/js");
const tseslint = require("typescript-eslint");
const angular = require("angular-eslint");
{% if cookiecutter.use_prettier == "yes" %}
const eslintConfigPrettier = require("eslint-config-prettier");
{% endif %}

module.exports = tseslint.config(
  {
    files: ["**/*.ts"],
    extends: [
      eslint.configs.recommended,
      ...tseslint.configs.recommended,
      ...tseslint.configs.stylistic,
      ...angular.configs.tsRecommended,
      {% if cookiecutter.use_prettier == "yes" %}eslintConfigPrettier,{% endif %}
    ],
    processor: angular.processInlineTemplates,
    rules: {
      "@angular-eslint/directive-selector": [
        "error",
        { type: "attribute", prefix: "{{ cookiecutter.angular_prefix }}", style: "camelCase" },
      ],
      "@angular-eslint/component-selector": [
        "error",
        { type: "element", prefix: "{{ cookiecutter.angular_prefix }}", style: "kebab-case" },
      ],
    },
  },
  {
    files: ["**/*.html"],
    extends: [
      ...angular.configs.templateRecommended,
      ...angular.configs.templateAccessibility,
      {% if cookiecutter.use_prettier == "yes" %}eslintConfigPrettier,{% endif %}
    ],
    rules: {},
  }
);
