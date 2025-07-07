
# OpenMicrofrontends 

This project aims to provide a formal specification for *Microfrontends* provided by a server.
Think of it as [OpenAPI](https://www.openapis.org) for *Microfrontends*.

The specification includes:

* Basic metadata like name, title, description 
 * The resources (js, css) and where to find them 
 * The schema of the *config* that can be provided when started 
 * The schema of messages the *Microfrontend* sends and receives (pub/sub)
 * API proxies that are required to access (protected) backends 
 * Role-based access control hints

## Specifications

 * [Draft 1](./spec/draft01.md)

## Introduction

A definition can be written as YAML or JSON and can contain multiple *Microfrontends*. 

Here an example…

```yaml
openMicrofrontends: 1.0.0
servers:
- url: 'http://localhost:7890'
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

You can use the [OpenMicrofrontends Generator](./generator) to build Typescript types and render/start functions.

A render function based on the *renderersPlain* template would look like this:

```ts
import {onRenderMyFirstMicrofrontend} from './_generated/microfrontendsRenderers';

onRenderMyFirstMicrofrontend(async (host, context) => {
   const {config, messageBus} = context;
   host.innerHTML = `
     <div>
        <h2>${config.welcomeMessage}</h2>
        <button>test</button>
     </div>
   `;
   const onPing = () => { /* do something */ };
   messageBus.subscribe('ping', onPing);
   return {
      onRemove: () => {
         messageBus.unsubscribe('ping', onPing);
      }
   }
});
```

All you need now is to put the code above into your index file, bundle it for web and add a server that provides 
it at /public/app1.js (for the example above).

For the client side with a start function based on the *clientsPlain* template you would start the *Microfrontend* like this:

```ts
import {startMyFirstMicrofrontend} from './_generated/microfrontendClients';

const hostElement = document.getElementById('root');

const {close, messages} = await startMyFirstMicrofrontend('https://my-microfrontend-server.com', hostElement, {
   // id: '1',
   // lang: 'en',
   // user,
   config: {
      welcomeMessage: 'Microfrontend Demo!',
   },
   messageBus: globalMessageBus, 
});


// Send a message to the Microfrontend
messages.publish('ping', { ping: true });
```

## Examples

Check out the [examples](./examples) folder.

## TODO

 * Write formal spec
 * Generator 
   * Complete templates
   * Introduce some output file name suffix to avoid conflicts with multiple definitions?
 * OpenMicrofrontends Registry (OMIR)
    * K8S controller based on Deployment annotations 
   ```yaml 
   apiVersion: apps/v1
   kind: Deployment
   metadata:
     name: microfrontend-demo1
     annotations:
      open-microfrontends.org/microfrontends: "true"
      open-microfrontends.org/definition: "/microfrontends.yaml"
   spec:
     replicas: 2 
   ```
 * Web Site
 * Register schema in the online JSON Schema Store (https://github.com/SchemaStore/schemastore/blob/master/src/api/json/catalog.json)
    * enables automatic validation in IDEs for microfrontends.yaml (or whatever pattern) 
