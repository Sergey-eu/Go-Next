# City Demo - gRPC Routing

Minimal POC: Next.js + Go + gRPC + Nginx

This POC demonstrates both approaches working together, showing the migration path from pure Go templates to a type-safe, modern full-stack application.

## Why This Approach?

### Pure Go Templates
**Pros:**
- ✅ Simple, single language stack
- ✅ Fast rendering, no JS overhead
- ✅ Easy to manage within Go dev team

**Cons:**
- ❌ Limited interactivity
- ❌ No type safety between backend and frontend
- ❌ Manual state management
- ❌ Poor DX (no hot reload, manual rebuilds)
- ❌ Difficult to scale UI complexity

### Hybrid Approach (This POC)
**Pros:**
- ✅ **Type-safe contract** - Proto definitions generate TypeScript types
- ✅ **Modern frontend** - React SSR, hot reload, component architecture
- ✅ **Business logic stays in Go** - gRPC services remain independent
- ✅ **Best of both worlds** - Go templates for legacy pages, Next.js for modern UI
- ✅ **Easy migration path** - Can gradually move from templates to React
- ✅ **Developer experience** - Hot reload by default

**Trade-offs:**
- ⚠️ Slightly more complex initial setup and infra
- ⚠️ Two runtime environments (still single Docker deployment)

## Routes

| Route | Rendered By | Data Source |
|-------|------------|-------------|
| `/` | Next.js | Static |
| `/go/cities` | Go Template | In-memory |
| `/cities/sydney` | Next.js SSR | gRPC from Go |
| `/cities/london` | Next.js SSR | gRPC from Go |

## Local Development

```bash
make dev
```

**Hot reload:**
- ✅ Next.js (automatic)
- ✅ Go (via `air`)

**First run only:** Install Nginx

```bash
brew install nginx
```

Press `Ctrl+C` to stop.

## Docker

```bash
make docker
```

Open http://localhost
