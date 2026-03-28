# cookiecutter-angular

A [Cookiecutter](https://cookiecutter.readthedocs.io/) template for generating opinionated Angular 19 projects with modern tooling, testing, and optional libraries pre-configured.

## Prerequisites

- **Python 3.8+** with `pip`
- **Cookiecutter**: `pip install cookiecutter`
- **Node.js 18, 20, 22, or 24** (you choose during generation)
- **Angular CLI** (optional, installed locally in generated project): `npm install -g @angular/cli`

## Usage

```bash
cookiecutter https://github.com/lieutdan13/cookiecutter-angular.git
```

Or from a local clone:

```bash
cookiecutter ./cc-angular
```

Follow the prompts to configure your project.

## Template Variables

| Variable | Description | Default |
|---|---|---|
| `project_name` | Human-readable project name | `My Angular App` |
| `project_slug` | Kebab-case directory and package name (auto-derived) | `my-angular-app` |
| `project_description` | Short description of the project | `An Angular application` |
| `author_name` | Author's full name | `Your Name` |
| `author_email` | Author's email address | `you@example.com` |
| `angular_prefix` | Angular component/directive selector prefix | `app` |
| `node_version` | Node.js version for devcontainer and CI | `24` (also: `22`, `20`, `18`) |
| `use_state_management` | State management approach | `signals` (also: `ngrx-signals`) |
| `use_component_library` | Optional UI component library | `none` (also: `angular-material`, `primeng`) |
| `use_prettier` | Add Prettier for code formatting | `yes` (also: `no`) |
| `use_husky` | Add Husky pre-commit hooks with lint-staged | `yes` (also: `no`) |
| `coverage_threshold` | Minimum test coverage % (1-100) | `85` |
| `devcontainer_start` | Dev container post-start command | `ng-serve` (also: `sleep-infinity`) |
| `use_github_actions` | Generate GitHub Actions CI workflow | `no` (also: `yes`) |

## What's Included

### Core Stack
- **Angular 19** with standalone components, signals, and modern control flow syntax
- **TypeScript 5.6+** with strict mode enabled
- **SCSS** styling with per-component stylesheets
- **RxJS 7.8** and **Zone.js**

### Testing
- **Jasmine + Karma** for unit tests with configurable coverage thresholds
- **Playwright** for end-to-end and component acceptance tests
- Coverage reporting in HTML, text-summary, and LCOV formats

### Code Quality
- **ESLint** with `angular-eslint` for Angular-aware linting (flat config)
- **Prettier** (optional) for consistent code formatting
- **Husky + lint-staged** (optional) for pre-commit quality gates

### Optional Libraries
- **NgRx Signal Store** (`@ngrx/signals`) for scalable reactive state management
- **Angular Material** with Material 3 theme configuration
- **PrimeNG** with Aura theme via `providePrimeNG()`

### Developer Experience
- **Dev Container** (`.devcontainer/`) for VS Code / GitHub Codespaces
- **GitHub Actions** CI workflow (optional) with lint, test, e2e, and build jobs
- **CLAUDE.md** with project-specific conventions for AI-assisted development
- **`.claude/settings.json`** with Claude Code permissions pre-configured

### Post-Generation Automation
The `post_gen_project.py` hook automatically:
1. Removes unused files (e.g., `.github/` if CI not selected, `.husky/` if not selected)
2. Runs `npm install`
3. Installs Playwright Chromium browser
4. Sets up Husky hooks (if selected)

## Generated Project Structure

```
my-angular-app/
├── src/
│   ├── app/
│   │   ├── app.component.{ts,html,scss,spec.ts}
│   │   ├── app.config.ts
│   │   └── app.routes.ts
│   ├── index.html
│   ├── main.ts
│   └── styles.scss
├── e2e/
│   ├── playwright.config.ts
│   └── tests/
│       ├── app.spec.ts
│       └── app.component.spec.ts
├── .claude/settings.json
├── .devcontainer/devcontainer.json
├── [.github/workflows/ci.yml]
├── [.husky/pre-commit]
├── angular.json
├── CLAUDE.md
├── eslint.config.js
├── karma.conf.js
├── package.json
├── tsconfig.json
├── tsconfig.app.json
└── tsconfig.spec.json
```

## License

MIT
