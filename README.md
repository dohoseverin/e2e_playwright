# Playwright End-to-End Testing Framework

A comprehensive end-to-end testing framework built with Playwright and TypeScript, featuring page object models, utilities, and best practices for web application testing.

## 📁 Project Structure

```
playwright-test/
├── src/
│   ├── pages/               # Page Object Models
│   │   ├── BasePage.ts      # Base page class
│   │   ├── HomePage.ts      # Home page object
│   │   ├── LoginPage.ts     # Login page object
│   │   ├── DashboardPage.ts # Dashboard page object
│   │   └── index.ts         # Page exports
│   ├── utils/               # Utility functions
│   │   ├── TestHelper.ts    # Test helper utilities
│   │   ├── ApiHelper.ts     # API testing utilities
│   │   ├── DatabaseHelper.ts # Database utilities
│   │   └── index.ts         # Utility exports
│   └── components/          # Reusable page components
│       └── PageComponent.ts # Base component classes
├── tests/
│   ├── specs/               # Test specification files
│   │   ├── example.spec.ts  # Example test suite
│   │   └── auth.spec.ts     # Authentication tests
│   ├── api/                 # API test files
│   │   └── api.spec.ts      # API testing examples
│   └── fixtures/            # Test data and fixtures
│       └── test-data.ts     # Test data definitions
├── playwright.config.ts     # Playwright configuration
├── package.json            # Dependencies and scripts
├── tsconfig.json           # TypeScript configuration
├── .env.example            # Environment variables template
└── .gitignore              # Git ignore rules
```

## 🚀 Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn package manager

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd playwright-test
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Install Playwright browsers:**
   ```bash
   npm run install-browsers
   ```

4. **Set up environment variables:**
   ```bash
   cp .env.example .env
   # Edit .env file with your application URLs and credentials
   ```

## 📋 Available Scripts

### Test Execution
```bash
# Run all tests
npm test

# Run tests in headed mode (visible browser)
npm run test:headed

# Run tests with debug mode
npm run test:debug

# Run tests with UI mode
npm run test:ui

# Generate HTML report
npm run test:reporter

# Show the latest HTML report
npm run show-report
```

### Browser-Specific Tests
```bash
# Run tests on Chromium only
npm run test:chromium

# Run tests on Firefox only
npm run test:firefox

# Run tests on WebKit (Safari) only
npm run test:webkit

# Run tests on mobile Chrome
npm run test:mobile
```

## 🏗️ Architecture

### Page Object Model

The framework implements the Page Object Model pattern for maintainable and reusable test code:

- **BasePage.ts**: Abstract base class with common page functionality
- **Specific Pages**: Individual page classes extending BasePage
- **Page Components**: Reusable UI components across pages

### Test Organization

- **specs/**: UI test specifications
- **api/**: API testing files
- **fixtures/**: Test data and test fixtures

### Utilities

- **TestHelper**: Common test utilities and helpers
- **ApiHelper**: API testing and HTTP request utilities
- **DatabaseHelper**: Database operations for test data management

## 🔧 Configuration

### Playwright Configuration

Key configuration options in `playwright.config.ts`:

- **Multiple Browser Support**: Chromium, Firefox, WebKit, Mobile browsers
- **Parallel Execution**: Tests run in parallel for faster execution
- **Screenshots & Videos**: Captured on test failures
- **Trace Files**: Generated for debugging failed tests
- **HTML Reports**: Comprehensive test result reporting

### Environment Variables

Configure your test environment in `.env`:

```env
BASE_URL=http://localhost:3000
TEST_USER_EMAIL=test@example.com
TEST_USER_PASSWORD=testpassword123
API_BASE_URL=http://localhost:3000/api
```

## 📝 Writing Tests

### Basic Test Structure

```typescript
import { test, expect } from '@playwright/test';
import { HomePage, LoginPage } from '../src/pages';

test.describe('Feature Tests', () => {
  test('should perform user action', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.navigateToHome();
    await expect(page).toHaveTitle(/Expected Title/);
  });
});
```

### Using Page Objects

```typescript
test('should login successfully', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigateToLogin();
  await loginPage.login('user@example.com', 'password123');

  await expect(page).toHaveURL(/.*dashboard/);
});
```

### API Testing

```typescript
test('should create user via API', async ({ request }) => {
  const apiHelper = new ApiHelper(request);

  const response = await apiHelper.post('/users', {
    name: 'Test User',
    email: 'test@example.com'
  });

  expect(response.status()).toBe(201);
});
```

## 🎯 Best Practices

### Test Design
- Use descriptive test names
- Follow the AAA pattern (Arrange, Act, Assert)
- Keep tests independent and isolated
- Use page objects for UI interactions

### Maintainability
- Utilize the Page Object Model
- Extract common functionality to utilities
- Use meaningful selectors
- Implement proper wait strategies

### Data Management
- Use fixtures for test data
- Clean up test data after execution
- Use environment variables for configuration
- Separate test data from test logic

## 📊 Reporting

### HTML Reports
After test execution, view detailed reports:
```bash
npm run show-report
```

### CI/CD Integration
The framework is configured for CI/CD environments:
- Runs in headless mode by default
- Generates JUnit XML reports
- Captures screenshots and videos on failures
- Provides trace files for debugging

## 🐛 Debugging

### Debug Mode
```bash
npm run test:debug
```

### UI Mode
```bash
npm run test:ui
```

### Visual Debugging
- Screenshots on failure
- Video recordings of test sessions
- Trace files with step-by-step execution

## 📚 Additional Resources

- [Playwright Documentation](https://playwright.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Page Object Model Pattern](https://playwright.dev/docs/pom)

## 🤝 Contributing

1. Follow the existing code structure
2. Add tests for new functionality
3. Update documentation as needed
4. Ensure all tests pass before submitting

## 📄 License

This project is licensed under the MIT License.