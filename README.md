# Playwright Project

A modern end-to-end testing framework using Playwright.

## Installation

```bash
npm install
```

## Running Tests

Run all tests:
```bash
npm test
```

Run tests with UI:
```bash
npm run test:ui
```

Run tests in headed mode:
```bash
npm run test:headed
```

Debug tests:
```bash
npm run test:debug
```

View test report:
```bash
npm run test:report
```

## Project Structure

- `tests/` - Test files
  - `example.spec.ts` - Sample test file
- `playwright.config.ts` - Playwright configuration
- `package.json` - Project dependencies and scripts

## Configuration

Edit `playwright.config.ts` to:
- Change test directory
- Configure different browsers (Chromium, Firefox, WebKit)
- Set up mobile testing
- Configure reporting options
- Set up web server

## Documentation

For more information, visit [Playwright Documentation](https://playwright.dev)
