# OpenMicrofrontends JSON-Schema

The OpenMicrofrontends JSON-Schema consist of a base schema file (`./base.json`), which solely contains our own definitions, and third-party schemas, of which the following are currently used:

- [OpenAPI v3.1.1](https://swagger.io/specification/)

All third-party schemas have to be located in `./external/`.

## Bundling the JSON-Schema

The final OpenMicrofrontends JSON-Schema has to be produced by bundling the base schema with its external references. As of now, this is a manual process.

First, copy the base schema (`./base.json`) and name it `open-microfrontends.json`.

Then integrate each third-party schema as described in the sections below, by adapting the new `open-microfrontends.json` schema.

### OpenAPI

1. Make sure that the desired version of the JSON-Schema is located in `./external/open-api/`
2. Copy the schemas referenced in the `TODO` fields of the `$defs.Security` and `properties.securitySchemes` objects into them; Remove the `TODO`s
3. Copy all schemas, which a referenced in the copied schemas from (2) into the `$defs._EXTERNAL._OPEN_API` object. As of OpenAPI version 3.1.1 and JSON-Schema `2025-03-19`, those are:
   - `$defs.reference`
   - `$defs.security-scheme`
   - `$defs.security-scheme-or-reference`
   - `$defs.security-requirement`
   - `$defs.oauth-flows`
   - `$defs.specification-extensions`
   - `$defs.map-of-strings`
4. Adjust each `$ref` in every just-copied schema by inserting a `_EXTERNAL/_OPEN_API/` after the starting `#$defs/`
