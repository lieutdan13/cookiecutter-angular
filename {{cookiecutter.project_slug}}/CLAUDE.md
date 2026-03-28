# {{ cookiecutter.project_name }}

{{ cookiecutter.project_description }}

## Project overview

- **Framework:** Angular 19 (standalone components)
- **Language:** TypeScript 5.6+
- **Styling:** SCSS
- **State management:** {% if cookiecutter.use_state_management == "ngrx-signals" %}NgRx Signal Store (`@ngrx/signals`){% else %}Angular Signals (built-in){% endif %}
- **Component library:** {% if cookiecutter.use_component_library == "angular-material" %}Angular Material{% elif cookiecutter.use_component_library == "primeng" %}PrimeNG (Aura theme){% else %}None{% endif %}
- **Unit tests:** Jasmine + Karma (coverage threshold: {{ cookiecutter.coverage_threshold }}%)
- **Acceptance tests:** Playwright
- **Linting:** ESLint + angular-eslint{% if cookiecutter.use_prettier == "yes" %} + Prettier{% endif %}

## Commands

| Command | Description |
|---------|-------------|
| `npm start` | Start dev server at http://localhost:4200 |
| `npm test` | Run unit tests (Jasmine/Karma) |
| `npm run test:coverage` | Run unit tests with coverage report |
| `npm run lint` | Run ESLint |
| `npm run e2e` | Run Playwright E2E tests (requires running server) |
| `npm run e2e:ui` | Run Playwright in UI mode |
| `npm run build` | Production build |
{% if cookiecutter.use_prettier == "yes" %}| `npm run format` | Format code with Prettier |
| `npm run format:check` | Check formatting without writing |
{% endif %}

## Architecture

- `src/app/` - Application source
- `src/app/app.component.ts` - Root component
- `src/app/app.config.ts` - Application providers/config
- `src/app/app.routes.ts` - Route definitions
- `e2e/` - Playwright acceptance tests
- `e2e/tests/*.spec.ts` - E2E and component tests

## Angular conventions

- Use standalone components (no NgModules)
- Use `inject()` over constructor injection
- Use Angular's new control flow syntax (`@if`, `@for`, `@switch`)
- Use signals for reactive state (`signal()`, `computed()`, `effect()`)
- Component files: `name.component.ts`, `.html`, `.scss`, `.spec.ts`
- Services: `name.service.ts` with `providedIn: 'root'`
- Use `OnPush` change detection for performance-critical components
{% if cookiecutter.use_state_management == "ngrx-signals" %}
## NgRx Signal Store

- Create stores in `src/app/stores/`
- Use `signalStore()` with `withState()`, `withComputed()`, `withMethods()`
- Inject stores via `inject()` in components
- Prefer feature-scoped stores over a single global store
- Name store files `name.store.ts`
{% endif %}
{% if cookiecutter.use_component_library == "angular-material" %}
## Angular Material

- Theme configured in `src/styles.scss` using Material 3 (`mat.define-theme`)
- Import specific Material modules in each standalone component's `imports` array
- Use Angular Material typography and spacing tokens for consistency
- Prefer Material components over custom implementations for common UI patterns
{% endif %}
{% if cookiecutter.use_component_library == "primeng" %}
## PrimeNG

- Theme configured via `providePrimeNG()` in `app.config.ts` (Aura preset)
- Import PrimeNG components directly in standalone component `imports` array
- Use PrimeNG's design tokens for custom theming
- Refer to https://primeng.org for component API documentation
{% endif %}

## Testing conventions

- Unit tests: co-located with source files (`*.spec.ts`)
- Coverage threshold: {{ cookiecutter.coverage_threshold }}% (statements, branches, functions, lines)
- E2E tests: `e2e/tests/`
- Use `TestBed.configureTestingModule` for component tests
- Prefer `fixture.debugElement` queries over direct DOM access
- Mock HTTP with `provideHttpClientTesting()`
- Use `page.getByRole()` and `page.getByText()` in Playwright for accessible selectors

## Code style

- Strict TypeScript: no `any`, no `!` non-null assertions without justification
- Avoid barrel files (`index.ts` re-exports) unless the module is large
- Keep components small and focused; extract logic into services
- Prefer `readonly` for injected dependencies and computed values
{% if cookiecutter.use_prettier == "yes" %}
- Code formatted with Prettier (run `npm run format` or enable format-on-save)
- Prettier config: single quotes, trailing commas (ES5), 100-char line width
{% endif %}
