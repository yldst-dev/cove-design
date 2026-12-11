# Cove Design Guide: 4-Layer Clean Architecture Sheet

## 1. Layer Boundaries

| Layer | Path | Allowed Imports | Responsibility |
| --- | --- | --- | --- |
| Domain | `src/domain/` | Only other `domain/` modules | Pure TypeScript entities, formatters, validators, catalog data, business rules |
| Application | `src/application/` | `domain/` and `application/` | Port interfaces (`ports.ts`) and framework-free use-case services |
| Infrastructure | `src/infrastructure/` | `domain/`, `application/`, browser APIs | Concrete adapters (`localStorage`, `navigator.clipboard`, `crypto`) and DI container |
| Presentation | `src/presentation/`, `src/App.tsx` | Any layer via hooks and container | React 19 UI components, Base UI wrappers, Motion transitions, feature panels |

## 2. Automated Enforcement
- `src/application/architecture.test.ts` statically parses imports across `domain/`, `application/`, and `infrastructure/` on every `npm test` run and fails the build if an inward layer imports an outward layer or React.
- Tests execute directly with Node native type stripping: `node --experimental-strip-types --test src/**/*.test.ts`.
- Keep explicit `.ts` extensions on relative imports inside `src/domain/` and `src/application/` so Node test execution works without a separate transpiler step.
