# OpenMicrofrontends

This project aims to provide a formal specification for _Microfrontends_ provided by a server.
Think of it as [OpenAPI](https://www.openapis.org) for _Microfrontends_.

The specification includes:

- Basic metadata like name, title, description
- The resources (js, css) and where to find them
- The schema of the _config_ that can be provided when started
- The schema of messages the _Microfrontend_ sends and receives (pub/sub)
- API proxies that are required to access (protected) backends
- Role-based access control hints

## Development

### Scripts

This package supports the following scripts (ues `npm run <script>`):

| Script     | Description                                              |
| ---------- | -------------------------------------------------------- |
| `test`     | Run all tests in all packages                            |
| `validate` | Run static code-analysis on all packages                 |
| `fix`      | Try to automatically fix static code-analysis violations |

## Specifications

- [Draft 1](./spec/draft01.md)

## Introduction

A definition can be written as YAML or JSON and can contain multiple _Microfrontends_.

Here an example…

```yaml
openMicrofrontends: 1.0.0
servers:
  - url: "http://localhost:7890"
    description: Local Test Server
microfrontends:
  - name: My First Microfrontend
    resources:
      js:
        - app1.js
    paths:
      resourcesBase: /public
    globalLaunchFunction: startMyFirstMicrofrontend
    config:
      schema:
        type: object
        properties:
          welcomeMessage:
            type: string
        required: ["welcomeMessage"]
      default:
        welcomeMessage: Hello World!
    messages:
      ping:
        publish: true
        subscribe: true
        schema:
          type: object
          properties:
            ping:
              const: true
          required: ["ping"]
```

You can use the [OpenMicrofrontends Generator](https://github.com/Open-Microfrontends/open-microfrontends-generator) to build Typescript types and render/start functions.

A render function based on the _renderersPlainJS_ template would look like this:

```ts
import { onRenderMyFirstMicrofrontend } from "./_generated/microfrontendsRenderers";

onRenderMyFirstMicrofrontend(async (host, context) => {
  const { config, messageBus } = context;
  host.innerHTML = `
     <div>
        <h2>${config.welcomeMessage}</h2>
        <button>test</button>
     </div>
   `;
  const onPing = () => {
    /* do something */
  };
  messageBus.subscribe("ping", onPing);
  return {
    onRemove: () => {
      messageBus.unsubscribe("ping", onPing);
    },
  };
});
```

All you need now is to put the code above into your index file, bundle it for web and add a server that provides
it at /public/app1.js (for the example above).

For the client side with a start function based on the _hostIntegrationsBrowser_ template, you would start the _Microfrontend_ like this:

```ts
import { startMyFirstMicrofrontend } from "./_generated/microfrontendStarters";

const hostElement = document.getElementById("root");

const { close, messages } = await startMyFirstMicrofrontend(
  "https://my-microfrontend-server.com",
  hostElement,
  {
    // id: '1',
    // lang: 'en',
    // user,
    config: {
      welcomeMessage: "Microfrontend Demo!",
    },
    messageBus: globalMessageBus,
  }
);

// Send a message to the Microfrontend
messages.publish("ping", { ping: true });
```

## Examples

Check out the [OpenMicrofrontends Examples](https://github.com/Open-Microfrontends/open-microfrontends-examples) repository.
