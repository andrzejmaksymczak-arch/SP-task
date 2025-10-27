# Cypress tests using TypeScript and Cucumber.

## Getting started

1. Clone the repository
2. Go to cloned repository and make your own branch to work on git checkout -b master/branchname
3. Run in terminal `npm install`
4. Run cypress `npm start` to open `Cypress` UI runner
5. Run cypress `npm test` to run `Cypress` in `CI` mode

## Prerequisites

- npm
- node

## Structure and base files

```typescript
./cypress
      ├── features
             └── *.feature
      ├── fixtures
             └── *.json
      ├── pages
             └── classes for particular page - *.ts
      └── support
             ├── helpers
                └── *.ts
             ├── commands
                └── *.ts
             └── step-definitions
                └── hooks
                     └── *.ts (using cucumber before/after hooks)
                └── *.ts
```

## Locators

### How to locate elements

Always use unique selectors to locate elements with order below:

1. `#id` - using `id`
2. `.class-name` - using `className`
3. `[data-test-id="title"]` - using custom `locator`
