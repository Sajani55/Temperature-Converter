# ADR 001: Separation of Concerns

## Status
Accepted

## Context
The application needs to perform accurate conversions while keeping the code easy to maintain and test.

## Decision
Separate the conversion logic from the user interface. The converter.js file contains conversion functions, while app.js handles user input and displays results.

## Alternatives Considered
- Combine all JavaScript code into one file.
- Separate conversion logic and user interface logic.

## Rationale
Separating the responsibilities allows conversion functions to be tested independently without interacting with the user interface.

## Consequences
Positive:
- Improved testability.
- Easier maintenance and debugging.
- Reusable conversion functions.

Negative:
- Multiple files need to be maintained.

## Quality Attributes
Testability and maintainability.
