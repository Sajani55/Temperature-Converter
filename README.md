
# Temperature Converter with Tests

Course: CMPS 570 – Software Design and Architecture

A small web page that converts temperatures between Celsius, Fahrenheit and Kelvin. The result updates automatically as the user enters a value or changes a dropdown. The application runs entirely in the browser without a server, database or sign-in.

- Live app: https://sajani55.github.io/Temperature-Converter/
- Test page: https://sajani55.github.io/Temperature-Converter/tests.html
- Report: https://docs.google.com/document/d/1CrxG55KCnq3SXhhZSNqH-Gx5Mno2f762ln-4ah9sJ4Q/edit?tab=t.0 
## Screenshot

![Screenshot of the Temperature Converter](ui.png)

## Project Requirements

| Requirement | Implemented | Where |
|---|---|---|
| Celsius, Fahrenheit and Kelvin | Yes | `index.html`, `app.js` |
| Conversion functions in a separate file | Yes | `converter.js` |
| Three automated tests | Yes | `tests.html`, `tests.js` |
| Architecture and testability | Yes | Quality Attribute section and report |
| Plain HTML, CSS and JavaScript, no server or database | Yes | All files |
| Published with GitHub Pages | Yes | Live app link above |

## How to Use

1. Type a number in the Value box.
2. Choose the original unit in From and the desired unit in To.
3. The converted result appears automatically.

## How to Run the Tests

Open `tests.html` in a browser or click **Run the tests** on the main page. Each test displays PASS or FAIL, along with a summary of the results.

| Test | Expected Result |
|---|---|
| 100°C to Fahrenheit | 212°F |
| 0°C to Kelvin | 273.15 K |
| 32°F to Celsius | 0°C |
## Testing Evidence

### Successful Automated Tests

All three automated tests passed.

![Successful test results](test-results.png)

### Failed Test Demonstration

To demonstrate testability, I temporarily changed the Celsius-to-Fahrenheit formula from +32 to +30.

![Failed Test Results](a.png)

![Failed Test Results](b.png)


The automated test detected the incorrect calculation.
Two out of three tests passed.

![Failed Test Results](failed-test.png)

## Files

| File | Purpose |
|---|---|
| `index.html` | Main application interface |
| `style.css` | Application design and layout |
| `app.js` | Reads user input and displays the result |
| `converter.js` | Temperature conversion functions |
| `tests.html` | Automated test page |
| `tests.js` | Automated test cases |
| `ui.png` | Application screenshot |
| `architecture.png` | Architecture diagram |
| `README.md` | Project documentation |


## Architecture

![Architecture diagram](architecture.png)

- **Page (`index.html`, `style.css`):** Displays the input form and result.
- **UI logic (`app.js`):** Reads input, calls the converter, and displays the answer.
- **Conversion logic (`converter.js`):** Contains the mathematical conversion functions.
- **Tests (`tests.html`, `tests.js`):** Call the conversion functions directly.

Everything runs in the browser. GitHub Pages hosts the static files.

## Quality Attribute: Testability

Testability means how easily software can be tested to check that it works correctly.

The conversion functions are stored separately in `converter.js` and do not interact directly with the user interface. This makes them easier to test independently:

- A test can call `convertTemperature(100, "C", "F")` and compare the answer with 212 without typing or clicking anything.
- The same input produces the same output, making tests repeatable.
- Changes to the page layout do not require changes to the conversion tests.

**Example from the app:** The test in `tests.js` calls `convertTemperature(100, "C", "F")` and compares the result with 212. If the conversion formula used `+ 30` instead of `+ 32`, the test would display FAIL.

## Tools and AI Assistance

- HTML, CSS and JavaScript for application development.
- GitHub and GitHub Pages for source code management and hosting.
- Draw.io for creating the architecture diagram.
- Grammarly and QuillBot for grammar checking and improving report writing.
- ChatGPT for understanding project requirements, code guidance, testing, architecture diagram generation, and documentation.
