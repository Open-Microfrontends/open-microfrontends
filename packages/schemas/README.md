# Package "schemas"

This package defines the core `JSON Schema` for the `Open Microfrontends` specification.

## Schema

The `JSON Schema` is located at `./json/open-microfrontends.json`.

## Scripts

This package supports the following scripts (ues `npm run <script>`):

| Script            | Description                                                        |
| ----------------- | ------------------------------------------------------------------ |
| `test`            | Run all tests                                                      |
| `validate:types`  | Type-check all `TypeScript` source-files                           |
| `validate:format` | Verify that all source-files follow the project's style-guidelines |
| `validate:lint`   | Check all source-files with `eslint`                               |
| `validate`        | Run all above `validate:*` scripts                                 |
| `fix:format`      | Try to automatically fix any style-guide violations                |
| `fix:lint`        | Try to automatically fix any `eslint` violations                   |
| `fix`             | Run all above `fix:*` scripts                                      |
