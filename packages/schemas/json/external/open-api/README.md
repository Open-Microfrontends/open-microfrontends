# OpenAPI JSON-Schema

For our specification, we use the security definitions from OpenAPI. As such, we also use parts of their JSON-Schema in our
schema as well.

The JSON-Schema of the currently used OpenAPI version should be provided in this folder under its original name (plus the `.json` file extension if not present in the original).

## Current Version

The currently used JSON-Schema is `2025-03-19` of OpenAPI version `3.1`.

## Retrieving the OpenAPI JSON-Schema

To get a specific OpenAPI JSON-Schema, you have to:

1. Clone their [repository](https://github.com/OAI/OpenAPI-Specification)
2. Checkout out the branch for the desired OpenAPI version (currently `v3.1-dev`)
3. Run `npm install`
4. Run `npm run build-src` (Script may fail half-way-through, which is fine)
5. The build schema is located in `./deploy-preview/schema/YYYY-MM-DD` (schemas are named after a certain date)

## Integrating OpenAPI JSON-Schema

As of now, integrating the OpenAPI JSON-Schemas into our schema is a manual process. Checkout the [documentation](../../README.md) on how to do it manually.
