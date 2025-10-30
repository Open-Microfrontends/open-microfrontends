
# OpenMicrofrontends Schemas

The core JSON-Schema for the [OpenMicrofrontends](https://www.open-microfrontends.org/) Specification.

It can be used to validate OpenMicrofrontend Description files:

```yaml
$schema: "./node_modules/@open-microfrontends/schemas/dist/open-microfrontends.json"
openMicrofrontends: 1.0.0
microfrontends:
  - name: My First Microfrontend
    assets:
      initial:
        js:
          - app.js
    rendererFunctionName: startMyFirstMicrofrontend
```
