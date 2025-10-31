![OpenMicrofrontends](./assets/logo-with-text.png)
---
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![GitHub CI](https://github.com/open-microfrontends/open-microfrontends/actions/workflows/validation.yml/badge.svg)](https://github.com/open-microfrontends/open-microfrontends/actions/workflows/validation.yml)

This project aims to provide a formal specification for *Microfrontends* provided by a server.
Think of it as [OpenAPI](https://www.openapis.org) for *Microfrontends*.

The specification includes:

 * Basic metadata like name, title, description 
 * The assets (js, css) and how to load them
 * The schema of the *config* that can be provided when started 
 * The schema of messages the *Microfrontend* sends and receives (pub/sub)
 * API proxies that are required to access (protected) backends 
 * Security hints

*OpenMicrofrontends* is not a framework, nor is it owned by any company.
It is a community effort to provide a way to describe *Microfrontends* and how to integrate them in a standardized way.
All code we provide is free and open source, and will be forever.

This specification makes it possible to decouple *Microfrontend* development from their integration and to treat *Microfrontends* exactly like *Microservices*
with only a different formal description.

## Terminology

Here is an overview of the terminology and component names used in the specifications and in the documentation of this project.

**Components with Host Backend integration:**

![Components](./assets/components.png)

**Components in a Browser Standalone Setup:**

![Components Browser Standalone](./assets/components-browser-standalone.png)

> [!NOTE]
> With this setup all components (Microfrontend Server, APIs, ...) must be publicly accessible and CORS must be enabled.
> Furthermore, some API security measures (e.g., BASIC), user permission and server-side rendering are not available.

- **Microfrontend:** A Microfrontend is a JavaScript frontend bundled into JS and CSS files.
- **Microfrontend Server:** A *Microfrontend Server* serves the *Microfrontend* assets according to the *OpenMicrofrontend Description*. Additionally, it should expose the *OpenMicrofrontend Description* itself, so Host Backend can dynamically register *Microfrontends* and react to changes.
- **Host Backend:** The backend part of the *Host Application*, which can be used to provide security, proxying of Backend APIs and Server-Side Rendering (SSR).
- **Host Frontend:** The frontend part of the *Host Application*, which is used to start *Microfrontends* and provide means to interact with them.
- **Backend API:** The API a *Microfrontend* uses to fetch data or perform actions. This can be a REST API, GraphQL, or any other type of API that the *Microfrontend*770 needs to function correctly.

## Getting Started

The first step is to create a *Description* of your *Microfrontends* for your new (or existing) *Microfrontend*.
The *Description* acts as a contract between the *Host Application* and the *Microfrontends Server*.
A definition can be written as YAML or JSON and can contain multiple *Microfrontends*. 

Things you have to take into consideration for the *Description*:

 * What are my initial assets and which module system do/will I use?
 * Does my *Microfrontend* require proxying of APIs and assets (because it is not publicly accessible or the APIs require security)
 * Does my *Microfrontend* require a *configuration* at startup and how does it look?
 * Will my *Microfrontend* send or receive messages from other *Microfrontends* on a page? And how will the messages look?
 * Does my *Microfrontend* has functionality that depends on the users *Permissions*?
 * Does/should my *Microfrontend* provide Server-Side Rendering (SSR)?

Here a simple example of a *Description*:

```yaml
openMicrofrontends: 1.0.0
servers:
- url: 'http://localhost:7890'
  description: Local Test Server
microfrontends:
- name: My First Microfrontend
  assets:
    basePath: /public
    js:
      moduleSystem: ESM
      initial:
        - Microfrontend.js
  rendererFunctionName: startMyFirstMicrofrontend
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

The next step is to generate type-safe code from the *Description*. 
You can use the [OpenMicrofrontends Generator](https://github.com/Open-Microfrontends/open-microfrontends-generator) or any other *OpenMicrofrontends* generator.

The following needs to be generated:

 * A *Renderer* interface on the *Microfrontend* side  
 * A *Starter* and (if necessary) *Host Backend Integrations* on the *Application Host*

Here is an example *Renderer* implementation based on an interface generated by [OpenMicrofrontends Generator](https://github.com/Open-Microfrontends/open-microfrontends-generator):

```ts
import {MyFirstMicrofrontendRenderFunction, MyFirstMicrofrontendRenderFunctionName} from './_generated/microfrontendsRenderers';

const renderFn: MyFirstMicrofrontendRenderFunction = async (host, context) => {
  const {config, messageBus} = context;
  host.innerHTML = `
    <div>
      <h2>${config.welcomeMessage}</h2>
    </div>
  `;
  const onPing = () => { /* do something */ };
  // Type safe!
  messageBus.subscribe('ping', onPing);
  return {
    onRemove: () => {
      host.innerHTML = '';
      messageBus.unsubscribe('ping', onPing);
    }
  }
}

// If you bundle your code to ESM oder SystemJS
export default {
  [MyFirstMicrofrontendRenderFunctionName]: renderFn,
};
// Or otherwise (this always works)
// window[MyFirstMicrofrontendRenderFunctionName] = renderFn;
```

All you need now is to put the code above into your index file, bundle it and add a server that provides 
it at */public/Microfrontend.js* (for the example *Description* above).

On the *Host Application* side, you can start the *Microfrontend* like this with a generated *Starter*:

```ts
import {startMyFirstMicrofrontend} from './_generated/microfrontendStarters';

const hostElement = document.getElementById('root');

const {close, messages} = await startMyFirstMicrofrontend('https://my-microfrontend-server.com', hostElement, {
    id: '1',
    // lang: 'en',
    // user,
    config: {
        welcomeMessage: 'Microfrontend Demo!',
    },
    messageBus: globalMessageBus, 
});


// Send a message to the Microfrontend - type-safe!
messages.publish('ping', { ping: true });
```
### JSON Schema

The latest version can be found here: [https://open-microfrontends.org/schemas/1-0-0](https://open-microfrontends.org/schemas/1-0-0)

You could also use the *@open-microfrontends/schemas* package to validate your *Description*:

```json
{
  "devDependencies": {
    "@open-microfrontends/schemas": "^1.0.0"
  }
}
```

```yaml
$schema: "./node_modules/@open-microfrontends/schemas/dist/open-microfrontends.json"
openMicrofrontends: 1.0.0
# ...
```

## Specification

* [Version 1.0.0](https://open-microfrontends.org/specs/1-0-0)

## Documentation

* [Homepage](https://open-microfrontends.org)

## Examples

 * [Example Microfrontend Descriptions](./packages/schemas/examples) 
 * [Example Implementations of Microfrontends and Host Applications](https://github.com/Open-Microfrontends/open-microfrontends-examples) 

## Related Projects

None yet.

If you want to be listed here, create a pull request.

## Servers supporting OpenMicrofrontends

None yet.

If you want to be listed here, create a pull request.

## Contributing

Any contribution is highly welcome!

You can contribute by

 * [Requesting](https://github.com/Open-Microfrontends/open-microfrontends/issues) new features
 * [Creating](https://github.com/Open-Microfrontends/open-microfrontends/issues) issues 
 * [Discussing](https://github.com/Open-Microfrontends/open-microfrontends/discussions) ideas
 * Submitting pull requests
 * Spreading the word ;-)

