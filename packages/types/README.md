
# OpenMicrofrontends Types

TypeScript types for the [OpenMicrofrontends](https://www.open-microfrontends.org/) Specification.

This package is mainly intended for Tools and Frameworks based on the OpenMicrofrontends Specification.

## Usage

```typescript
import type { Microfrontend } from '@open-microfrontends/types/OpenMicrofrontendDescription';

// Validate against the OpenMicrofrontends Specification
const microfrontend: Microfrontend = {
  // ...
};
``` 

```typescript
import type { OpenMicrofrontendsRendererFunction } from '@open-microfrontends/types/OpenMicrofrontendsRendererFunction';

// Create a client-side renderer function
const renderer: OpenMicrofrontendsRendererFunction<Config> = async (hostEl, context) => {
   // ...
};

```

```typescript
import type { OpenMicrofrontendsServerSideRendererFunction } from '@open-microfrontends/types/OpenMicrofrontendsServerSideRendererFunction';

// Create a server-side renderer function

const renderer: OpenMicrofrontendsServerSideRendererFunction<Config> = async (context) => {
    // ...
};
```
