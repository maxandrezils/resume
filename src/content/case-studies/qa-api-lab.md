---

title: "QA API Lab"
role: Senior QA Engineer / SDET
period: Portfolio project
summary: A Fastify REST and GraphQL catalog API whose order flow depends on a payment authorization stub, protected by bidirectional OpenAPI 3.1 contract tests, security-negative and idempotency checks, and operation-level API coverage reporting.
repo: https://github.com/maxandrezils/qa-api-lab
stack: [Fastify, GraphQL, OpenAPI 3.1, Vitest, Ajv, Spectral, WireMock, GitHub Actions]
architecture: { nodes: [Vitest Suite, Catalog API, Payment Stub, WireMock], caption: "Tests drive the Fastify REST and GraphQL API in-process via app.inject(). Order creation calls a payment stub (a local node:http stub or WireMock) whose request and response contract is shared between both implementations." }
contractDiff: { file: openapi/catalog.yaml, lines: [" CreateOrder:", " type: object", " additionalProperties: false", " required: [productId, quantity, customerId]", " properties:", " productId:", " type: string", "+ minLength: 1", "+ maxLength: 64", " quantity:", " type: integer", "- minimum: 0", "+ minimum: 1", "+ maximum: 10", " customerId:", " type: string", "+ pattern: \"^cust-[A-Za-z0-9-]+$\"", "+ maxLength: 64"] }
testReport: { passed: 16, failed: 0, skipped: 1, coverage: 91, durationSeconds: 1 }
---

## Context

[QA API Lab](https://github.com/maxandrezils/qa-api-lab) is a self-contained SDET portfolio project built around a realistic problem: an API that takes orders and depends on an external payment authorization service. The goal was to show how an OpenAPI contract can be treated as executable, how security-negative and idempotency behaviour can be tested repeatably, and how test results can answer the question "which API operations have actually been exercised?" rather than only "how many lines were covered?".

Everything is simulated: bearer tokens are hardcoded demo values, product and order data is held in memory, and no real payment provider is called.

## What I built

- **Catalog API** (Fastify 5) — REST endpoints for health, product listing/filtering, product lookup and order creation, a GraphQL endpoint via Mercurius, and an interactive Scalar API reference rendered from `openapi/catalog.yaml`.
- **Order flow** — validates the bearer token, requires an `Idempotency-Key`, validates the request body, replays or rejects repeated keys (`409 IDEMPOTENCY_CONFLICT`), calls the payment dependency with a 2 second timeout, and returns `201` for authorized or `422` with a `declined` order when payment fails.
- **Rate limiting** — a per-client limit under `/v1/` returning a documented `429 RATE_LIMITED` response.
- **OpenAPI 3.1 contract** — request and response schemas plus reusable error responses, linted with Spectral and served as live documentation by Scalar.

## Testing approach

- **Bidirectional contract tests** — every operation in the OpenAPI spec must exist in Fastify, and every registered REST route must be documented. Live responses for `200`, `201`, `400`, `401`, `404`, `409`, `422` and `429` are validated against the spec with Ajv (draft 2020-12); validator self-checks prove drifted payloads or undocumented status codes actually fail.
- **Functional and security-negative tests** — health, product queries, GraphQL, unauthorized and malformed requests, idempotent replay, idempotency conflict, payment decline and rate limiting, all driven through `app.inject()` with a fresh app instance per test.
- **Payment stub contract** — one Ajv contract shared by the in-process `node:http` stub used in tests and the WireMock mapping used in Docker Compose and CI, so the two implementations cannot silently drift apart. A WireMock integration test runs when `WIREMOCK_URL` is set.
- **Operation-level API coverage** — a test-only `onResponse` hook records method, route template and status codes during the run; a report script intersects that data with `openapi/catalog.yaml` and fails if any documented operation received no test traffic.
- **CI quality gates** — GitHub Actions runs type checking, Biome, Spectral, the Vitest suite with V8 coverage against WireMock, and the API coverage report on every push and pull request.

## Outcome

A repeatable API quality setup where the contract, the implementation, the tests and the simulated payment dependency are all checked against each other. The report figures shown on this page come from a local run without `WIREMOCK_URL`, so the env-gated WireMock integration test is reported as skipped (CI sets `WIREMOCK_URL` and runs it); coverage is the V8 statement coverage from that run.
