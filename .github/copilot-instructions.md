# Playwright Test Automation Framework

## Project Overview

This is a **Playwright test automation framework** with **Page Object Model (POM)** architecture and **MCP (Model Context Protocol)** integration. The project follows a structured approach to web testing with emphasis on accessibility, maintainability, and CI/CD integration.

## Architecture & File Organization

### Core Directories
- **`tests/`** - Main test files (use `*.spec.ts` naming convention)
- **`test_scenarios/`** - Feature files and BDD scenarios (`.feature` format)  
- **`tests-examples/`** - Reference implementations and demos
- **`.github/instructions/`** - Specific coding guidelines and patterns
- **`.github/chatmodes/`** - AI agent workflow modes for different tasks
- **`.github/prompts/`** - Reusable prompt templates for test generation

### Configuration
- **`playwright.config.ts`** - Multi-browser setup (Chromium, Firefox, WebKit) with HTML reporting
- **`.github/workflows/playwright.yml`** - CI pipeline for automated test execution

## Test Development Workflow

### 1. Exploration-First Approach
**CRITICAL**: Never write tests based on scenarios alone. Always explore the target website first using Playwright MCP tools to understand the actual UI structure and interactions.

### 2. Test Structure Pattern
```typescript
import { test, expect } from '@playwright/test';

test.describe('Feature Name', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://target-url.com');
  });

  test('descriptive test name that explains user intent', async ({ page }) => {
    // Use test.step() for complex interactions
    await test.step('Navigate to section', async () => {
      await page.getByRole('link', { name: 'Section' }).click();
    });
    
    // Accessibility-first locators
    await expect(page.getByRole('heading', { name: 'Expected Title' })).toBeVisible();
  });
});
```

### 3. Locator Strategy (Mandatory)
**Priority Order** (enforced by `.github/instructions/playwright_POM.instructions.md`):
1. `getByRole()` - buttons, links, headings, inputs
2. `getByLabel()` - form controls
3. `getByText()` - visible text content
4. `getByTestId()` - only when semantic locators aren't available
5. CSS selectors - last resort

### 4. Page Object Model Implementation
While POM classes aren't currently implemented, follow these principles:
- Group related functionality in logical page objects
- Use descriptive method names that reflect user actions
- Implement base page classes for common functionality

## Essential Commands

### Development
```bash
npx playwright test                    # Run all tests
npx playwright test --project=chromium # Run specific browser
npx playwright test --headed          # Run with browser UI
npx playwright test --debug           # Debug mode
npx playwright show-report           # View HTML report
```

### Test Generation Workflow
1. **Explore** target website using Playwright MCP tools
2. **Plan** test scenarios based on actual UI structure
3. **Implement** tests in `tests/` directory
4. **Execute** and iterate until passing
5. **Validate** against POM guidelines in `.github/instructions/`

## Quality Standards

### Assertions (Web-First)
```typescript
// ✅ Preferred - auto-retrying
await expect(page.locator('.item')).toHaveCount(3);
await expect(page).toHaveURL(/dashboard/);
await expect(element).toHaveText('Expected Text');

// ❌ Avoid - no auto-retry
expect(await element.isVisible()).toBe(true);
```

### Test Organization
- One feature per test file: `login.spec.ts`, `checkout.spec.ts`
- Use `test.describe()` blocks for logical grouping
- Implement `beforeEach` for common setup
- Include meaningful test names that describe user scenarios

### Error Handling
- Rely on Playwright's auto-waiting (avoid `setTimeout`)
- Use `test.step()` for complex multi-step interactions
- Implement proper error context in assertions

## MCP Integration Points

The framework integrates with **Model Context Protocol** for:
- Dynamic test data generation via `TestData` class patterns
- AI-assisted test scenario exploration
- Automated form filling and interaction patterns

## CI/CD Integration

Tests run automatically on:
- **Push** to main/master branches
- **Pull requests** 
- **Artifact retention**: 30 days for HTML reports
- **Timeout**: 60 minutes maximum

## Development Patterns

### Multi-Browser Testing
Configure tests for cross-browser compatibility using the existing `projects` configuration in `playwright.config.ts`.

### Feature File Integration
BDD scenarios in `test_scenarios/` provide human-readable test specifications. Reference these when implementing corresponding Playwright tests.

### Debugging Strategy
1. Use `--headed` mode for visual debugging
2. Leverage `--debug` for step-through debugging
3. Examine HTML reports for detailed failure analysis
4. Use browser developer tools integration

## Common Anti-Patterns to Avoid

- Writing tests without exploring the target website first
- Using overly specific CSS selectors instead of semantic locators
- Implementing hard waits instead of leveraging auto-waiting
- Creating tests that depend on other tests' state
- Ignoring the POM guidelines in `.github/instructions/`

## Getting Started Checklist

1. Read `.github/instructions/playwright_POM.instructions.md` for detailed patterns
2. Examine `tests-examples/demo-todo-app.spec.ts` for reference implementation
3. Use `.github/chatmodes/test-generator.chatmode.md` for AI-assisted development
4. Follow the exploration-first workflow for new test scenarios
5. Validate tests run successfully across all configured browsers