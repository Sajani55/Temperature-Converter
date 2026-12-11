# ADR 003: Automated Testing Strategy

## Status
Accepted

## Context
The application requires reliable conversion calculations. Manual testing alone may not identify all calculation errors.

## Decision
Implement automated tests for the conversion functions independently of the user interface.

The initial implementation uses tests.html and tests.js to compare actual conversion results with expected results.

## Alternatives Considered
- Manual testing only.
- Browser-based automated testing.
- Automated testing using a framework with coverage reporting.

## Rationale
Independent automated tests make it easier to identify calculation errors and verify functionality after code changes.

## Consequences
Positive:
- Improved testability.
- Repeatable test execution.
- Easier identification of calculation errors.

Negative:
- Additional test code must be maintained.
- The initial browser-based tests do not measure code coverage.

## Planned Improvement
Introduce a testing framework with code coverage reporting to demonstrate at least 80% coverage.

## Quality Attributes
Testability and reliability.
