# AGENTS.md

Instructions for coding agents working on `academicbook-web`, the storefront and admin dashboard of
AcademicBook, a Ukrainian online bookstore. Next.js 16 App Router, React 19, Tailwind 4.

The API is a separate repository, `academicbook-api`, usually checked out next to this one. A feature
that spans both needs a branch and a pull request in each. See `README.md` for setup and environment
variables. General code style is in the second half of this file.

## One worktree per thread

Every thread that changes code works in its own git worktree. The main checkout often holds someone's
uncommitted work, so do not edit, switch branches, stash or reset there.

- Read-only threads (questions, reviews) do not need a worktree.
- If the thread already runs in its own worktree, use it. Do not create a second one.
- Never work in another thread's worktree.

Create one from the main checkout, with a short `THREAD` name for the task. Always branch from
`origin/main`:

```bash
THREAD=order-export
WORKTREE=../worktrees/$THREAD/academicbook-web
git fetch origin
git worktree add "$WORKTREE" -b "feat/$THREAD" origin/main
cp .env.local "$WORKTREE/.env.local"
cd "$WORKTREE"
pnpm install --frozen-lockfile
```

If you also change the API, put its worktree at `../worktrees/$THREAD/academicbook-api`.

If port 3000 is taken, use another, and start the API with `WEB_ORIGIN` set to the same address:

```bash
NEXT_PUBLIC_API_URL=http://localhost:3011 API_URL_SERVER=http://localhost:3011 pnpm dev -p 3010
```

Once the branch is merged, or the user says to drop it, run `git worktree remove "$WORKTREE"` from the
main checkout. If git refuses because of uncommitted changes, ask the user. Do not use `--force`.
Remove only worktrees that your thread created.

## Commands

Use pnpm and Node 24, the version in Docker.

| Task | Command |
|------|---------|
| Dev server | `pnpm dev` |
| Type check | `pnpm exec tsc --noEmit` |
| Lint without changes | `pnpm exec biome check <files>` |
| Build | `pnpm build` |

There are no automated tests and no CI in this repo.

The project has older lint errors, and `pnpm fix` rewrites files across all of it. A Claude Code hook in
`.claude/settings.json` runs it after every edit, and the pre-commit hook fixes staged files. Check
`git diff --stat` before committing and leave out files you did not mean to change.

## Conventions

- **Server Components by default.** Add `"use client"` only for state, effects or browser APIs. The
  usual split is `page.tsx` on the server with a `*Client.tsx` beside it.
- **API calls:** no `fetch` in components.
  - Catalogue reads on the server: `src/lib/api.ts`.
  - Sign-in, orders and admin calls in the browser: `src/lib/ApiClient.ts` through `useApi()`, wrapped
    in a hook in `src/hooks/`.
- **API types** in those two files are written by hand. Update them when an API response changes. The API
  rejects unknown request fields, so deploy its side of a new field first.
- **Caching:** storefront pages revalidate hourly. Wrap reads that have a fallback in
  `withUncachedFallback`, so an API outage does not get cached as an empty page.
- **State:** Zustand stores in `src/store/`. Forms use Formik with Yup.
- **Text** shown to customers and admins is in Ukrainian.
- **Old URLs:** `src/proxy.ts` and `next.config.ts` redirect links from the old Drupal site. Search
  engines still use them, so do not remove or change one without asking.
- **Next.js 16** differs from older versions (for example, `proxy.ts` replaces `middleware.ts`). Check
  the current docs rather than relying on memory.

## Environment variables and secrets

- Never commit `.env.local`, and never print its values.
- `NEXT_PUBLIC_*` values are public and fixed at build time. Never put a secret in one.
- A new variable goes into `README.md`. If it is `NEXT_PUBLIC_*`, also add it as `ARG` and `ENV` in the
  `Dockerfile`.
- `INTERNAL_API_KEY` must be the same here and in the API.

## Before you finish

1. Run the type check and `pnpm build`.
2. Try the changed page in a browser.
3. Read the full `git diff` for unrelated changes.
4. Say what you checked and what you could not.

## Git

- Branches: `feat/...`, `fix/...`, `refactor/...`, `chore/...`.
- Commits: `type(scope): what changed`, for example `fix(seo): redirect old info pages`.
- Commit, push or open a pull request only when the user asks. Never push straight to `main`.
- When a change spans both repos, link the two pull requests and say which one to deploy first, usually
  the API.

# Ultracite Code Standards

This project uses **Ultracite**, a zero-config preset that enforces strict code quality standards through automated formatting and linting.

## Quick Reference

- **Format code**: `pnpm dlx ultracite fix`
- **Check for issues**: `pnpm dlx ultracite check`
- **Diagnose setup**: `pnpm dlx ultracite doctor`

Biome (the underlying engine) provides robust linting and formatting. Most issues are automatically fixable.

---

## Core Principles

Write code that is **accessible, performant, type-safe, and maintainable**. Focus on clarity and explicit intent over brevity.

### Type Safety & Explicitness

- Use explicit types for function parameters and return values when they enhance clarity
- Prefer `unknown` over `any` when the type is genuinely unknown
- Use const assertions (`as const`) for immutable values and literal types
- Leverage TypeScript's type narrowing instead of type assertions
- Use meaningful variable names instead of magic numbers - extract constants with descriptive names

### Modern JavaScript/TypeScript

- Use arrow functions for callbacks and short functions
- Prefer `for...of` loops over `.forEach()` and indexed `for` loops
- Use optional chaining (`?.`) and nullish coalescing (`??`) for safer property access
- Prefer template literals over string concatenation
- Use destructuring for object and array assignments
- Use `const` by default, `let` only when reassignment is needed, never `var`

### Async & Promises

- Always `await` promises in async functions - don't forget to use the return value
- Use `async/await` syntax instead of promise chains for better readability
- Handle errors appropriately in async code with try-catch blocks
- Don't use async functions as Promise executors

### React & JSX

- Use function components over class components
- Call hooks at the top level only, never conditionally
- Specify all dependencies in hook dependency arrays correctly
- Use the `key` prop for elements in iterables (prefer unique IDs over array indices)
- Nest children between opening and closing tags instead of passing as props
- Don't define components inside other components
- Use semantic HTML and ARIA attributes for accessibility:
  - Provide meaningful alt text for images
  - Use proper heading hierarchy
  - Add labels for form inputs
  - Include keyboard event handlers alongside mouse events
  - Use semantic elements (`<button>`, `<nav>`, etc.) instead of divs with roles

### Error Handling & Debugging

- Remove `console.log`, `debugger`, and `alert` statements from production code
- Throw `Error` objects with descriptive messages, not strings or other values
- Use `try-catch` blocks meaningfully - don't catch errors just to rethrow them
- Prefer early returns over nested conditionals for error cases

### Code Organization

- Keep functions focused and under reasonable cognitive complexity limits
- Extract complex conditions into well-named boolean variables
- Use early returns to reduce nesting
- Prefer simple conditionals over nested ternary operators
- Group related code together and separate concerns

### Security

- Add `rel="noopener"` when using `target="_blank"` on links
- Avoid `dangerouslySetInnerHTML` unless absolutely necessary
- Don't use `eval()` or assign directly to `document.cookie`
- Validate and sanitize user input

### Performance

- Avoid spread syntax in accumulators within loops
- Use top-level regex literals instead of creating them in loops
- Prefer specific imports over namespace imports
- Avoid barrel files (index files that re-export everything)
- Use proper image components (e.g., Next.js `<Image>`) over `<img>` tags

### Framework-Specific Guidance

**Next.js:**
- Use Next.js `<Image>` component for images
- Use `next/head` or App Router metadata API for head elements
- Use Server Components for async data fetching instead of async Client Components

**React 19+:**
- Use ref as a prop instead of `React.forwardRef`

**Solid/Svelte/Vue/Qwik:**
- Use `class` and `for` attributes (not `className` or `htmlFor`)

---

## Testing

- Write assertions inside `it()` or `test()` blocks
- Avoid done callbacks in async tests - use async/await instead
- Don't use `.only` or `.skip` in committed code
- Keep test suites reasonably flat - avoid excessive `describe` nesting

## When Biome Can't Help

Biome's linter will catch most issues automatically. Focus your attention on:

1. **Business logic correctness** - Biome can't validate your algorithms
2. **Meaningful naming** - Use descriptive names for functions, variables, and types
3. **Architecture decisions** - Component structure, data flow, and API design
4. **Edge cases** - Handle boundary conditions and error states
5. **User experience** - Accessibility, performance, and usability considerations
6. **Documentation** - Add comments for complex logic, but prefer self-documenting code

---

Most formatting and common issues are automatically fixed by Biome. Run `pnpm dlx ultracite fix` before committing to ensure compliance.
