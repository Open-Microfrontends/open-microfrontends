
# OpenMicrofrontends Specification 1.0.0

# Why Microfrontends

With *Microfrontends*, developers can build and deploy individual components independently, allowing for greater flexibility and scalability in web application development.

# Introduction

Then *OpenMicrofrontends* project aims to provide a formal specification for *Microfrontends* provided by a server. Think of it as [OpenAPI](https://www.openapis.org) for Microfrontends.

This specification defines how to describe, serve, and interact with *Microfrontends* in a standardized way.

The specification includes:

 * Basic metadata like name, title, description
 * The resources (js, css) and where to find them
 * The schema of the config that can be provided when started
 * The schema of messages the Microfrontend sends and receives (pub/sub)
 * API proxies that are required to access (protected) backends
 * Security hints

The specification makes it possible to decouple *Microfrontend* development from their integration and to treat *Microfrontends* exactly like *Microservices*
with only a different formal description.

# Definitions

## Microfrontend

A Microfrontend is a JavaScript frontend bundled into JS and CSS files.

It MUST be possible to start the Microfrontend within an arbitrary DOM element.

A Microfrontend SHOULD NOT affect anything outside that host element, in particular:

* it SHOULD scope or prefix all CSS rules so they only affect the Microfrontend
* it SHOULD NOT install any global libraries like polyfills
* it SHOULD NOT manipulate the browser location (e.g., for routing)

A Microfrontend SHOULD provide CSS variables to make it themable and possible to align the Look\&Feel to the Application Host.

A Microfrontend MAY support Server-Side Rendering (SSR).

A Microfrontend MAY receive a config object during startup and it MAY support asynchronous, pub/sub based, communication with other Microfrontends on the same page.

A Microfrontend MAY use Backend APIs to send and receive data.

A Microfrontend MAY share common libraries and code with other Microfrontends and the Application Host by some means, but that is not covered by this spec.

## Microfrontend Server

A Microfrontend Server serves the Microfrontend assets according to the OpenMicrofrontend Spec.

A Microfrontend Server SHOULD expose the OpenMicrofrontend Description (microfrontends.yaml or microfrontends.json), so Host Applications can dynamically register microfrontends and react to changes from new deployments.

A Microfrontend Server MAY provide a route for server-side rendering.

A Microfrontend Server MAY provide an internal Backend API, commonly referred to as a Backend For Frontend (BFF).

## Host Application

Any Web Application that hosts one or many Microfrontends.

It can be built in arbitrary frontend and backend technologies, such as Express.js with a template engine, Next.js, PHP, ASP.NET, Java Servlet, or Spring WebMVC. Could even be a simple single-page application (SPA) without a dedicated backend if the Microfrontends don't need security or proxying of Backend APIs.

## Host Backend

The backend part of the Host Application, which can be used to provide security, proxying of Backend APIs and Server \-Side Rendering (SSR).

## Host Frontend

The frontend part of the Host Application, which is used to start Microfrontends and provide means to interact with them.

## Backend API

The API Microfrontends use to fetch data or perform actions. This can be a REST API, GraphQL, or any other type of API that Microfrontends need to function correctly.

## Backend for Frontend (BFF)

A Backend API which runs on Microfrontend Server and is only used internally by Microfrontends hosted there.

## OpenMicrofrontends Specification

A Meta Specification to describe Microfrontends and how to load and interact with them, i.e., this document.

## OpenMicrofrontends Description

A formal description of a set of Microfrontends on a Microfrontend Server based on this Specification.

It is used to generate type-safe Renderers, Starters, and Host Backend Integrations.

## OpenMicrofrontends Renderer

A JavaScript function with a specified signature that needs to be implemented by the Microfrontend, so it can be loaded by OpenMicrofrontends compatible hosts.

The function MUST conform to the signature described in this Specification document.

The [OpenMicrofrontends Generator](https://github.com/Open-Microfrontends/open-microfrontends-generator) can generate a type-safe signature based on a given OpenMicrofrontends Description.

## OpenMicrofrontends Server-Side Renderer {#openmicrofrontends-server-side-renderer}

A server-side route with a specified interface that needs to be implemented by the Microfrontend, so the SSR HTML can be fetched by OpenMicrofrontends compatible hosts.

The function MUST conform to the interface described in this Specification document.

The [OpenMicrofrontends Generator](https://github.com/Open-Microfrontends/open-microfrontends-generator) can generate a type-safe signature based on a given OpenMicrofrontends Description.

## Host Frontend Starter

A function in the Host Frontend that starts Microfrontends.

This function is not covered by this Specification, but is essential for integrating Microfrontends into the Host Application.

Can be generated by the [OpenMicrofrontends Generator](https://github.com/Open-Microfrontends/open-microfrontends-generator).

## Host Backend Integration

Host Backend components for security, proxying, SSR, etc. used to provide the necessary infrastructure for Microfrontends to interact with backend services securely and efficiently.

This integration is not covered by this Specification and might work differently for different backend technologies.

These components can be partially generated by the [OpenMicrofrontends Generator](https://github.com/Open-Microfrontends/open-microfrontends-generator).

# Specification

## Versions

The OpenMicrofrontend Specification is versioned using a *major.minor.patch* versioning scheme. The *major.minor* portion of the version string (for example, 1.0) SHALL designate the Specification feature set. *.patch* versions address errors in, or provide clarifications to, this document, not the feature set. Tooling which supports Specification 1.1 SHOULD be compatible with all OAS 1.1.\* versions. The patch version SHOULD NOT be considered by tooling, making no distinction between 1.1.0 and 1.1.1 for example.

## OpenMicrofrontend Description Structure

An OpenMicrofrontend Description MAY be made up of a single JSON or YAML document or be divided into multiple, connected parts at the author’s discretion. In the latter case, [Schema Object](https://swagger.io/specification/#schema-object) *$ref* fields are used to identify the referenced elements.

Application Hosts MAY ignore referenced schema objects and only process the main document.

## Minimal Example Description

```yaml
openMicrofrontends: 1.0.0
microfrontends:
  - name: My First Microfrontend
    assets:
      initial:
        js:
          - app.js
    rendererFunctionName: startMyFirstMicrofrontend
```

## Schema

### OpenMicrofrontends Object

The root object of the OpenMicrofrontends Description.

Fields:

| Field Name         | Type                                                           | Description                                                                                                                                                                                         |
|:-------------------|:---------------------------------------------------------------|:----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| openMicrofrontends | string                                                         | REQUIRED. This string MUST be the version number of the OpenMicrofrontend Specification the document uses. <br/>The *openMicrofrontends* field SHOULD be used by tooling to interpret the document. |
| info               | [Info Object](#info-object)                                    | OPTIONAL. Provides metadata about the Microfrontends. The metadata MAY be used by tooling as required.                                                                                              |
| servers            | [Server Object](#server-object)                                | OPTIONAL. An array of Server Objects, which provide connectivity information to a target server.                                                                                                    |
| securitySchemes    | Map\[string, [SecurityScheme Object](#securityscheme-object)\] | OPTIONAL. A declaration of security mechanisms, which MAY be referenced across the OpenMicrofrontend Description.                                                                                   |
| microfrontends     | \[[Microfrontend Object](#microfrontend-object)\]              | REQUIRED. The list of exposed Microfrontends. At least one MUST be given.                                                                                                                           |

### Info Object

The Info Object provides metadata about the Microfrontends. The metadata MAY be used by the clients if needed, and MAY be presented in editing or documentation generation tools for convenience.

Fields:

| Field Name   | Type                              | Description                                                                  |
|:-------------|:----------------------------------|:-----------------------------------------------------------------------------|
| title        | string                            | REQUIRED. The title of the OpenMicrofrontends Description.                   |
| description  | string                            | OPTIONAL. A description of the exposed Microfrontends                        |
| version      | string                            | REQUIRED. The version of the OpenMicrofrontends Description document         |
| contact      | [Contact Object](#contact-object) | OPTIONAL. Contact information for the exposed OpenMicrofrontends Description |

Example:

```yaml
title: OpenMicrofrontends Example
description: Example definition of microfrontends for testing
version: 1.0.0
contact:
  author: OpenMicrofrontends
  email: test@test.com
  organization: OpenMicrofrontends 
```

### Contact Object

Contact information for the exposed Microfrontends.

| Field Name   | Type     | Description                                                                                                   |
|:-------------|:---------|:--------------------------------------------------------------------------------------------------------------|
| author       | string   | REQUIRED. The identifying name of the contact person/organization.                                            |
| email        | string   | OPTIONAL. The URI for the contact information. This MUST be in the form of a URI.                             |
| organization | string   | REQUIRED. The email address of the contact person/organization. This MUST be in the form of an email address. |

### Server Object

The Server Object describes a single Microfrontend Server.

Fields:

| Field Name   | Type    | Description                                       |
|:-------------|:--------|:--------------------------------------------------|
| url          | string  | REQUIRED. A URL to the Microfrontend Server host. |
| description  | string  | OPTIONAL. Description of the host.                |

Example:

```yaml
url: http://my-test-server.com
description: Test Server
```

### SecurityScheme Object

The Security Scheme Object defines a reusable security scheme, which MAY be used throughout the specification wherever applicable.

It is derived from the [Security Scheme Object as defined by OpenAPI](https://swagger.io/specification/) and MUST be interpreted as per OpenAPI’s definition.

Example:

### Microfrontend Object

| Field Name           | Type                                                            | Description                                                                                                                                                               |
|:---------------------|:----------------------------------------------------------------|:--------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| name                 | string                                                          | REQUIRED. The identifying name of the microfrontend                                                                                                                       |
| title                | string \| [MultiLanguageText Object](#multilanguagetext-object) | OPTIONAL. An (internationalized) title.                                                                                                                                   | OPTIONAL. A single- or multi-language title, which MAY be used as a representative title of this microfrontend to the end-user |
| description          | string                                                          | OPTIONAL. A human-readable description, which provides additional information and context about this microfrontend                                                        |
| assets               | \[[Assets Object](#assets-object)\]                             | REQUIRED. Defines all static assets of this microfrontend, which have to be loaded and are needed to correctly display it in the browser                                  |
| ssr                  | [SSR Object](#ssr-object)                                       | OPTIONAL. Defines whether and how server-side and hybrid rendering are supported by the microfrontend                                                                     |
| userPermissions      | [UserPermissions Object](#userpermissions-object)               | OPTIONAL. Defines user permissions used by the Microfrontend.                                                                                                             |
| rendererFunctionName | string                                                          | REQUIRED. Defines the name of the OpenMicrofrontend Renderer JavaScript function                                                                                          |
| apiProxies           | [ApiProxy Object](#apiproxy-object)                             | OPTIONAL. Defines API services, which MAY be consumed by the microfrontend.                                                                                               |
| config               | [Config Object](#config-object)                                 | OPTIONAL. Defines the structure of the Microfrontend’s config object, which is passed to its Renderers                                                                    |
| messages             | Map\[string, [Message Object](#message-object)\]                | OPTIONAL. Defines in- and/or outcoming messages for communicating with other microfrontends or the Host Frontend in the browser                                           |
| annotations          | [Annotations Object](#annotations-object)                       | OPTIONAL. Provides additional (meta-/custom-) data for the microfrontend, which is not further defined by this specification, and SHOULD be used for custom integrations. |

### MultiLanguageText Object

The MultiLanguageText Object maps a text from ISO 639 (set 1\) language codes to its corresponding translation.

Example:

```yaml
en: Hello World
de: Hallo Welt
es: Hola Mundo
```

### UserPermissions Object

The User Permissions object defines permission keys used by the Microfrontend to disable and hide components the user is not permitted to use.

The Microfrontend MUST NOT rely on those User Permissions to protect sensible data or APIs from being called, because they can easily be changed in the browser. But they SHOULD match the authorization checks performed by the APIs.

There are two ways to calculate the actual permissions for the Microfrontend:

1. The Microfrontend Server provides a route to calculate the actual permissions based on some Authentication mechanism
2. The Application Host derives the permissions itself from user roles or user attributes.

| Field Name  | Type                                                              | Description                                                                                                     |
|:------------|:------------------------------------------------------------------|:----------------------------------------------------------------------------------------------------------------|
| permissions | \[[UserPermissionKey Object](#userpermissionkey-object)\]         | REQUIRED. A list of permission keys that MUST be provided by the Application Host.                              |
| provided    | [UserPermissionsProvider Object](#userpermissionsprovider-object) | OPTIONAL. An endpoint on the Microfrontend Server that calculates the permissions for a given security content. |

Example:

```yaml
userPermissions:
  permissions:
  - name: showDetails
    description: User is permitted to see details
  - name: deletePermitted
    description: User is permitted to delete items
  provided:
    path: /permissions
    security:
    - ApiKeyAuth: [ ]
```

### UserPermissionKey Object

Defines a single User Permission key.

| Field Name  | Type    | Description                           |
|:------------|:--------|:--------------------------------------|
| name        | string  | REQUIRED. The name of the permission, |
| description | string  | OPTIONAL. An optional description.    |

### UserPermissionsProvider Object

Defines a Microfrontend Server route that can provide the User Permissions.

| Field Name | Type                                                                                                          | Description                                                                                                                                                                                 |
|:-----------|:--------------------------------------------------------------------------------------------------------------|:--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| path       | Absolute Path                                                                                                 | REQUIRED. The absolute path to the route on the Microfrontend Server. <br/>A GET request to the route MUST return a JSON object that contains all defined permissions with a boolean value. |
| security   | \[SecurityRequirement Object\] as defined in the [OpenAPI Specification](https://swagger.io/specification/)   | OPTIONAL. Defines the required security to access the endpoint.                                                                                                                             |

### Assets Object

The Assets Object defines static assets, which are provided by the Microfrontend Server and are necessary to ensure correct rendering in the browser.

- At least one JavaScript asset MUST be defined, which provides the OpenMicrofrontend Renderer of the microfrontend.
- Microfrontends SHOULD define a build manifest path (TBD Link to Build Manifest)
- Unless specified otherwise, assets MUST be served for HTTP GET requests
- Unless specified otherwise, the path to any asset MUST be interpreted as relative to the Microfronted Server URL (as listed in the top-level “servers”) \+ the asset “basePath”

| Field Name        | Type              | Description                                                                                                                                                                                                                                                                                                                                                    |
|:------------------|:------------------|:---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| basePath          | Absolute path     | OPTIONAL. Base path to any asset defined in this section.  Defaults to “/”                                                                                                                                                                                                                                                                                     |
| js                | JSAssets Object   | REQUIRED. Defines all JavaScript assets, which are REQUIRED for initial rendering of the Microfrontend in the browser.                                                                                                                                                                                                                                         |
| css               | \[Relative Path\] | OPTIONAL. Lists all required CSS assets as paths to their location.<br/>The Host Application MUST load all listed CSS files The CSS stylesheets MUST be attached to the DOM in order of their appearance in this list.                                                                                                                                         |
| buildManifestPath | Absolute Path     | OPTIONAL. Path to the build manifest of the Microfrontend.  <br/> Build Manifests MUST be served as either JSON or YAML The JSON or YAML must contain a top-level property *version* or *timestamp* <br/> The Application Host SHOULD use the *version* or *timestamp* for browser cache invalidation (e.g., by appending ?v=version to every delivered asset) |

Example:

```yaml
basePath: /public
buildManifest: build.yaml
js:
  initial:
    - scripts/index.js
    - scripts/utils.js
  moduleSystem: ESM
  importMap:
    imports:
      externalModule1: https://ga.jspm.io/npm:externalModule1@1.2.2/index.js
      externalModule2: https://ga.jspm.io/npm:externalModule2@5.1.8/index.js
css:
  - styles/colors.css
  - styles/layout.css
```

### JSAssets Object

The JS Assets object defines all JavaScript assets required to initially render a Microfrontend in the browser.

If a module system is specified, all JavaScript assets MUST adhere to this module system. By default, no module system is presumed.

The listed JavaScript assets MUST provide the OpenMicrofrontends Renderer of the Microfrontend. If no module system is specified, the Renderer MUST be attached to the global *window* object under the name, as defined in the Microfrontend’s “rendererFunctionName” property.

Alternatively, if a module system is specified, one of the JavaScript assets MAY provide the OpenMicrofrontends Renderer either as a default or named (using the name of *rendererFunctionName*) export.

The Host Frontend MUST resolve the OpenMicrofrontend Renderer the following way:

1. If a module system is used, iterate through all JavaScript assets in order of their appearance and use
    1. The first encountered default export
    2. The first encountered named export of the same name as defined in *rendererFunctionName*
2. If no module system is used, or the previous step does not yield a Renderer, use the one attached to the global window object under the same name as defined in *rendererFunctionName*
3. If the previous steps do not yield a Renderer, the Microfrontend cannot be rendered

If a module system is used, a JavaScript import map MAY be defined for resolving dependencies with the JavaScript assets.

| Field Name   | Type                                  | Description                                                                                                                                                                                                                                                     |
|:-------------|:--------------------------------------|:----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| initial      | \[Relative Path\]                     | REQUIRED. Lists all required JavaScript assets (as paths) for initially rendering the Microfrontend. <br/>The Host Frontend MUST load all listed JavaScript assets The JavaScript assets MUST be attached to the DOM in order of their appearance in this list. |
| moduleSystem | “ESM”  \| “SystemJS” \| “none”        | OPTIONAL. Defines the used module system. Defaults to *none*.                                                                                                                                                                                                   |
| importMap    | [ImportMap Object](#importmap-object) | OPTIONAL. Defines a JavaScript import map which MUST be used to resolve any specified dependencies in the JavaScript assets.                                                                                                                                    |

### ImportMap Object

The Import Map Object is based on the official JavaScript [import map](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script/type/importmap). It allows defining external, shared dependencies, which MUST be resolved by the Host Frontend before loading the actual JavaScript assets of a Microfrontend.

As of this version, the Import Map object only supports the “imports” property of JavaScript import maps.

| Field Name | Type                 | Description                                                           |
|:-----------|:---------------------|:----------------------------------------------------------------------|
| imports    | Map\[string, URL\]   | REQUIRED. Defines for each external dependency its location as a URL. |


### SSR Object

The SSR object provides information about server-side and hybrid rendering capabilities of a microfrontend. A microfrontend MAY offer SSR in addition to traditional client-side rendering (see Assets Object).

| Field Name | Type                                                                                                        | Description                                                                                                                                                                                                                                                                                                                                                                                            |
|:-----------|:------------------------------------------------------------------------------------------------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| path       | Absolute Path                                                                                               | REQUIRED. An absolute path pointing to an endpoint on the Microfrontend Server for server-side rendering. <br/>The URL MUST be relative to the URLs defined in the root-level “server” list. <br/>The endpoint MUST serve HTTP POST requests for server-side rendering The actual request structure for the SSR endpoint is explained in more detail [here](#openmicrofrontends-server-side-renderer)) |
| security   | \[SecurityRequirement Object\] as defined in the [OpenAPI Specification](https://swagger.io/specification/) | OPTIONAL. Defines the required security to access the endpoint.                                                                                                                                                                                                                                                                                                                                        |

### APIProxy Object

The API Proxy object defines a proxy to a backend APIs that MUST be provided by the Application Host. The reason to request a proxy might be that the API is not publicly available, the endpoint requires security measures the frontend cannot provide or to avoid CORS problems.

Security schemes MAY be used to describe security mechanisms of the API server. Any used security scheme MUST be defined in the root-level “securitySchemes”. Security-schemes MUST be applied and interpreted  as in the [OpenAPI Specification (Version 3.1.0)](https://swagger.io/specification/).

| Field Name | Type                                                                                                        | Description                                                                                                                                                                                       |
|:-----------|:------------------------------------------------------------------------------------------------------------|:--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| path       | string                                                                                                      | REQUIRED if *targets* is not present. A relative path to an API provided by the Microfrontend itself (a Backend-For-Frontend). <br/>The Application Host MUST prepend the Microfrontend base URL. |
| targets    | \[[APIProxyTarget Object](#apiproxytarget-object)\]                                                         | REQUIRED if *path* is not present. A list of APIProxyTarget objects. The list can be empty or incomplete. <br/>The Application Host MUST provide the correct URL.                                 |
| security   | \[SecurityRequirement Object\] as defined in the [OpenAPI Specification](https://swagger.io/specification/) | OPTIONAL. Defines the required security to access the endpoint.                                                                                                                                   |

Example:

```yaml
apiProxies:
  proxy1:
    description: Proxy for the internal BFF API
    path: /api
    security:
      - ApiKeyAuth: []
  proxy2:
    description: A proxy for an external API
    targets:
      - url: https://localhost:1234/api
        description: Local
      - url: http://my-api.my-namespace:1234/api
        description: Test environment
```

### APIProxyTarget Object

Describes an API proxy target.

| Field Name  | Type     | Description                                                   |
|:------------|:---------|:--------------------------------------------------------------|
| url         | string   | REQUIRED. A target URL                                        |
| description | string   | OPTIONAL. A description of the target (e.g., the environment) |

### Config Object

The Config Object defines the expected structure of a microfrontend’s config, which is passed to the Open Microfrontend (Server-Sider) Renderer.

The structure of the config object MUST be defined with JSON Schema (2020-12) and MUST specify an object-type at its root.

A default config MUST be defined, which MUST validate against the config structure.

Host Applications MUST supply a config to a microfrontend’s OpenMicrofrontend (Server-Side) Renderer, but MAY use the default config (or parts of it). Any config provided by the Host Application MUST validate against the specified schema.

| Field Name | Type                    | Description                                                   |
|:-----------|:------------------------|:--------------------------------------------------------------|
| schema     | JSON Schema (2020-12)   | REQUIRED. Defines the expected structure of the config object |
| default    | object                  | REQUIRED. Defines the default value of the config.            |

Example:

```yaml
schema:
  type: object
  properties:
    customerId:
      type: string
  required:
    - customerId
  additionalProperties: false
default:
  customerId: '1000'
```

### Message Object

The Message Object defines the structure of a single message, which MAY be exchanged with other microfrontends or the Host Frontend in the browser.

Messages MUST be exchanged via  publish/subscribe. A microfrontend MAY publish or subscribe to messages, or do both or none.

The Host Frontend MUST provide a publish/subscribe mechanism to the microfrontend for exchanging messages.

The validity of published messages MUST be guaranteed by microfrontends, i.e. any published message MUST validate against its schema.

The Host Frontend MAY validate messages, and block them, if validation fails. As this is OPTIONAL, it is RECOMMENDED that microfrontends validate any incoming messages against their schema.

| Field Name | Type                    | Description                                                                                    |
|:-----------|:------------------------|:-----------------------------------------------------------------------------------------------|
| schema     | JSON Schema (2020-12)   | REQUIRED. Defines the expected structure of the message                                        |
| publish    | boolean                 | OPTIONAL. Indicates whether the microfrontend MAY publish this message. Defaults to false      |
| subscribe  | boolean                 | OPTIONAL. Indicates whether the microfrontend MAY subscribe to this message. Defaults to false |

Example:

```yaml
ping:
  publish: true
  subscribe: true
  schema:
    type: object
    properties:
      ping:
        const: true
    required:
      - ping
```

### Annotations Object

An object with arbitrary meta data that MAY be used by tooling and Host Applications to gather additional information and enable capabilities outside this specification.

## OpenMicrofrontends Renderer Signature

```ts
type UndefinedToOptional<T> = {
  [K in keyof T as T[K] extends undefined ? never : K]: T[K];
} & Partial<T>;

type MessageBus<
  MESSAGES_PUBLISH extends Record<string, object> | undefined,
  MESSAGES_SUBSCRIBE extends Record<string, object> | undefined
> = {
  publish<T extends keyof MESSAGES_PUBLISH>(topic: T, data: MESSAGES_PUBLISH[T]): void;
  subscribe<T extends keyof MESSAGES_SUBSCRIBE>(topic: T, cb: (data: MESSAGES_SUBSCRIBE[T]) => void): void;
  unsubscribe<T extends keyof MESSAGES_SUBSCRIBE>(topic: T, cb: (data: MESSAGES_SUBSCRIBE[T]) => void): void;
};

export type OpenMicrofrontendLifecycleHooks = {
  /**
   * Lifecycle callbacks.
   * MAY be provided by the render function.
   * MUST be called by the Host Application when the Microfrontend is going to be removed.
   */
  readonly onRemove?: () => void | Promise<void>;
};

export type OpenMicrofrontendsClientContext<
  CONFIG extends Record<string, any>,
  PERMISSIONS extends Record<string, boolean> | undefined,
  API_PROXY_PATHS extends Record<string, string> | undefined,
  MESSAGES_PUBLISH extends Record<string, object> | undefined,
  MESSAGES_SUBSCRIBE extends Record<string, object> | undefined
> = UndefinedToOptional<{
  /**
   * The unique ID of this Microfrontend instance.
   * MUST be provided by the Host Application, because it MAY be used to store prefetched state.
   */
  readonly id: string;
  /**
   * Two-letter language code.
   * SHOULD be provided by the Host Application for internationalization.
   */
  readonly lang?: string;
  /**
   * Some basic user information.
   * SHOULD be provided by the Host Application (if a user is logged in).
   */
  readonly user?: {
    readonly username: string;
    readonly displayName: string;
    readonly [otherProp: string]: unknown;
  };
  /**
   * Evaluated user permissions.
   * MUST be provided by the Host Application if *userPermissions* are defined in the Microfrontend Description.
   */
  readonly permissions: PERMISSIONS;
  /**
   * Evaluated API proxy paths.
   * MUST be provided by the Host Application if *apiProxies* are defined in the Microfrontend Description.
   */
  readonly apiProxyPaths: API_PROXY_PATHS;
  /**
   * The Microfrontend config.
   * MUST be provided by the Host Application. The Host Application MAY use the default config.
   */
  readonly config: CONFIG;
  /**
   * A message bus for communication between Microfrontends.
   * MUST be provided by the Host Application if *messages* are defined in the Microfrontend Description.
   */
  readonly messageBus: MESSAGES_PUBLISH extends undefined
    ? MESSAGES_SUBSCRIBE extends undefined
      ? undefined
      : MessageBus<MESSAGES_PUBLISH, MESSAGES_SUBSCRIBE>
    : MessageBus<MESSAGES_PUBLISH, MESSAGES_SUBSCRIBE>;

  /**
   * The Microfrontend was rendered server-side, and the host element already contains the initial HTML.
   * MUST be provided by the Host Application if the Microfrontend was rendered server-side.
   */
  readonly serverSideRendered?: boolean;
  /**
   * Some Host Application context.
   * MAY be provided by the Host Application.
   */
  readonly hostContext?: {
    readonly hostApplicationName: string;
    readonly [propName: string]: any;
  };
}>;

export type OpenMicrofrontendsRendererFunction<
  CONFIG extends Record<string, any>,
  PERMISSIONS extends Record<string, boolean> | undefined = undefined,
  API_PROXY_PATHS extends Record<string, string> | undefined = undefined,
  MESSAGES_PUBLISH extends Record<string, object> | undefined = undefined,
  MESSAGES_SUBSCIBE extends Record<string, object> | undefined = undefined
> = (
  hostEl: HTMLElement,
  context: OpenMicrofrontendsClientContext<CONFIG, PERMISSIONS, API_PROXY_PATHS, MESSAGES_PUBLISH, MESSAGES_SUBSCIBE>
) => Promise<OpenMicrofrontendLifecycleHooks>;

```

The generic type-parameters *CONFIG*, *PERMISSIONS*, *API\_PROXY\_PATHS*, *MESSAGES\_PUBLISH*, and *MESSAGES\_SUBSCRIBE* of the *OpenMicrofrontendsRendererFunction* MUST be derived from their respective definition in the Microfrontend Description.

## OpenMicrofrontends Server-Side Renderer Signature

```ts
type UndefinedToOptional<T> = {
  [K in keyof T as T[K] extends undefined ? never : K]: T[K];
} & Partial<T>;

export type OpenMicrofrontendsSSRResponse = {
  /**
   * The rendered HTML.
   * MUST be delivered by the render function.
   */
  readonly html: string;
  /**
   * JavaScript code to be injected into the <head> of the Host Application page.
   * MAY be delivered by the render function.
   */
  readonly injectHeadScript?: string;
};

export type OpenMicrofrontendsServerContext<
  CONFIG extends Record<string, any>,
  PERMISSIONS extends Record<string, boolean> | undefined
> = UndefinedToOptional<{
  /**
   * The unique ID of this Microfrontend instance.
   * MUST be provided by the Host Application, because it MAY be used to store prefetched state.
   */
  readonly id: string;
  /**
   * Two-letter language code.
   * SHOULD be provided by the Host Application for internationalization.
   */
  readonly lang?: string;
  /**
   * Some basic user information.
   * SHOULD be provided by the Host Application (if a user is logged in).
   */
  readonly user?: {
    readonly username: string;
    readonly displayName: string;
    readonly [otherProp: string]: unknown;
  };
  /**
   * Evaluated user permissions.
   * MUST be provided by the Host Application if *userPermissions* are defined in the Microfrontend Description.
   */
  readonly permissions: PERMISSIONS;
  /**
   * The Microfrontend config.
   * MUST be provided by the Host Application. The Host Application MAY use the default config.
   */
  readonly config: CONFIG;
  /**
   * Some Host Application context.
   * MAY be provided by the Host Application.
   */
  readonly hostContext?: {
    readonly hostApplicationName: string;
    readonly [propName: string]: any;
  };
}>;

export type OpenMicrofrontendsServerSideRendererFunction<
  CONFIG extends Record<string, any>,
  PERMISSIONS extends Record<string, boolean> | undefined = undefined
> = (requestBody: OpenMicrofrontendsServerContext<CONFIG, PERMISSIONS>) => Promise<OpenMicrofrontendsSSRResponse>;

```

The generic type-parameters *CONFIG*, and *PERMISSIONS*, of the *OpenMicrofrontendsServerRendererFunction* MUST be derived from their respective definition in the Microfrontend Description.

The request and response structure of the JSON payload to an SSR endpoint MUST follow the argument- and return-type of the *OpenMicrofrontendsServerSiderRendererFunction* type.

# Implementation Hints

You can find some useful hints about some specific aspect in the Microfrontend development and what to keep for a custom Application Host here: [https://open-microfrontends.org/implementation-hints](https://open-microfrontends.org/implementation-hints/application-host)

# Appendix A: JSON Schema

The JSON Schema is available here: [https://open-microfrontends.org/schemas/1-0-0](https://open-microfrontends.org/schemas/1-0-0)	
