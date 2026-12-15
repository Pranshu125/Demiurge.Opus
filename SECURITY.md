# Security Policy

## Supported Deployment

| Target | Supported | Notes |
| :--- | :--- | :--- |
| Production (`main`) | Yes | Hardened with CSP, HSTS, `X-Frame-Options: DENY`, and `nosniff` headers in `next.config.ts`. |

## Security Architecture Highlights

- **Content Security Policy:** Configured in `next.config.ts` with `frame-ancestors 'none'`, `object-src 'none'`, and strict image origin allowlists (`avatars.githubusercontent.com`, `raw.githubusercontent.com`).
- **Transport Security:** `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`.
- **AI Concierge Guardrails:** `POST /api/concierge` validates payloads with Zod (`incomingPartSchema`), constrains roles strictly to `user` and `assistant`, strips non-text UI data parts before model invocation, honors request `abortSignal`, and operates with a deterministic zero-key offline catalog synthesis fallback when external model keys are absent.

## Reporting a Vulnerability

Please report security issues privately via email at `agarwalpranshu125@gmail.com` or open a repository issue for non-sensitive configuration questions.
