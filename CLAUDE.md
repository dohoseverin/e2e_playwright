# CLAUDE.md - Playwright E2E Testing Project

This file provides Claude Code with essential information about the Playwright end-to-end testing project structure and common commands.

## Project Overview

This is a comprehensive Playwright end-to-end testing framework built with TypeScript, featuring:
- Page Object Model architecture
- Comprehensive test utilities
- Multi-browser support
- API testing capabilities
- Reusable page components

## Common Commands

### Test Execution
```bash
# Run all tests
npm test

# Run tests in headed mode (shows browser)
npm run test:headed

# Debug tests interactively
npm run test:debug

# Run tests with UI mode for better debugging
npm run test:ui

# Generate and view HTML report
npm run test:reporter
npm run show-report
```

### Browser-Specific Testing
```bash
npm run test:chromium    # Chrome/Chromium tests
npm run test:firefox     # Firefox tests
npm run test:webkit      # Safari/WebKit tests
npm run test:mobile      # Mobile Chrome tests
```

### Setup Commands
```bash
npm install              # Install dependencies
npm run install-browsers # Install Playwright browsers
```

## Project Structure

```
playwright-test/
├── src/
│   ├── pages/           # Page Object Models
│   ├── utils/           # Helper utilities
│   └── components/      # Reusable UI components
├── tests/
│   ├── specs/           # UI test files
│   ├── api/             # API test files
│   └── fixtures/        # Test data
├── playwright.config.ts # Main configuration
├── package.json        # Dependencies & scripts
└── tsconfig.json       # TypeScript config
```

## Key Files and Their Purpose

### Configuration Files
- `playwright.config.ts` - Main Playwright configuration with browser setup, timeouts, and reporting
- `tsconfig.json` - TypeScript configuration with path aliases
- `.env.example` - Template for environment variables

### Test Files
- `tests/specs/example.spec.ts` - Basic UI test examples
- `tests/specs/auth.spec.ts` - Authentication test examples
- `tests/api/api.spec.ts` - API testing examples

### Page Object Models
- `src/pages/BasePage.ts` - Abstract base page with common functionality
- `src/pages/HomePage.ts` - Home page specific actions
- `src/pages/LoginPage.ts` - Login page specific actions
- `src/pages/DashboardPage.ts` - Dashboard page specific actions

### Utilities
- `src/utils/TestHelper.ts` - Common test utilities
- `src/utils/ApiHelper.ts` - API testing helpers
- `src/utils/DatabaseHelper.ts` - Database operation helpers

## Environment Variables

Create a `.env` file based on `.env.example`:
```env
BASE_URL=http://localhost:3000
TEST_USER_EMAIL=test@example.com
TEST_USER_PASSWORD=testpassword123
API_BASE_URL=http://localhost:3000/api
```

## Testing Patterns

### UI Testing with Page Objects
```typescript
import { test, expect } from '@playwright/test';
import { HomePage, LoginPage } from '../src/pages';

test('login flow', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLogin();
  await loginPage.login('user@email.com', 'password');
  await expect(page).toHaveURL(/dashboard/);
});
```

### API Testing
```typescript
import { test, expect } from '@playwright/test';
import { ApiHelper } from '../src/utils';

test('API test', async ({ request }) => {
  const api = new ApiHelper(request);
  const response = await api.get('/users');
  expect(response.status()).toBe(200);
});
```

## Development Workflow

1. **Adding New Tests**: Create `.spec.ts` files in `tests/specs/` or `tests/api/`
2. **Adding Page Objects**: Create new page classes in `src/pages/`
3. **Adding Utilities**: Add helper functions in `src/utils/`
4. **Running Tests**: Use npm scripts for different test scenarios

## Debugging Tips

- Use `npm run test:debug` for step-by-step debugging
- Use `npm run test:ui` for visual test execution
- Screenshots and videos are captured on failures
- Check `test-results/` folder for failure artifacts

## CI/CD Ready

The framework is configured for CI environments with:
- Headless execution by default
- JUnit XML reports
- HTML reports
- Proper error handling and retries

## Common Issues and Solutions

1. **Browser Installation**: Run `npm run install-browsers` if tests fail to start
2. **Environment Variables**: Ensure `.env` file exists with correct values
3. **Port Conflicts**: Update `BASE_URL` in `.env` if application runs on different port
4. **Test Failures**: Check `test-results/` folder for screenshots and traces

## Extending the Framework

- Add new page objects by extending `BasePage`
- Create reusable components in `src/components/`
- Add test data in `tests/fixtures/`
- Extend utilities in `src/utils/` for common operations