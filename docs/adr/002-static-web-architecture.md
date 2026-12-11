# ADR 002: Static Web Architecture

## Status
Accepted

## Context
The application performs mathematical conversions and does not require user accounts, persistent data, or server-side processing.

## Decision
Develop the application using HTML, CSS, and JavaScript and deploy it through GitHub Pages.

## Alternatives Considered
- Use a client-server architecture with a backend.
- Use a static client-side web architecture.

## Rationale
A static architecture is sufficient because all calculations can be performed directly in the browser.

## Consequences
Positive:
- Simple deployment.
- No backend or database required.
- Reduced infrastructure complexity.
- Fast access to conversion functionality.

Negative:
- Limited support for server-side features.
- No centralized storage of conversion history.

## Quality Attributes
Performance, deployability, and maintainability.
