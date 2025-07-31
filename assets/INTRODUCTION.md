# OpenMicrofrontends

OpenMicrofrontends is a specification that defines standardized contracts between microfrontends and their host environments, enabling dynamic runtime loading while ensuring all necessary dependencies and requirements are met.

##  Why OpenMicrofrontends?

Despite the fact that the microfrontend approach gained popularity over the last years, microfrontends suffer from the lack of implementation standards, specifically:

- **Runtime Dependencies**: How should microfrontends declare their requirements?
- **Host Environment Contracts**: What capabilities must host applications provide in order for the microfrontend to run properly?
- **Inter-Application Communication**: How should microfrontends communicate?  

OpenMicrofrontends addresses this by providing a contract-based approach. By formally defining microfrontends' runtime requirements, incompatible implementation-specific solutions can be eliminated, resulting in the following key benefits:

- **Standardization**: Common specification for interoperability
- **Configuration-Driven**: Declarative approach to microfrontend integration
- **Vendor Neutral**: Not tied to specific frameworks or platforms

## Components

Typically microfrontends are embedded in a larger eco system and need other components to work properly. OpenMicrofrontends builds it's standard around the following core components:

### Core Components

#### The Host

- Central orchestrator that discovers and loads microfrontends
- Implements security mechanisms and proxy functionality
- Serves the main frontend application running in the browser
- Loads microfrontends and passes the correct config during initialization
- Manages communication between microfrontends via MessageBus

#### Backend for Microfrontend (BFMF)

- Dedicated backend services for each microfrontend
- Serves the microfrontend assets (js/css) and exposes the OpenMicrofrontend specification
- Registers itself with the OpenMicrofrontend Registry (OMIR)

#### OpenMicrofrontend Registry (OMIR)

- Central registry for BFMFs
- Stores and serves OpenMicrofrontend specifications

#### Microfrontends

- Independent frontend modules running in the browser
- Communicate with other microfrontends via the MessageBus
- Use proxy paths defined in the OpenMicrofrontend spec for backend communication
- Implement view permissions and configurations as specified

## An example of how the OpenMicrofrontend Spec can be used

1. **Discovery**: A newly deployed microfronented is registed in the OMIR
2. **Specification Retrieval**: The Host queries the OpenMicrofrontend Registry (OMIR) to discover available microfrontends fetching the OpenMicrofrontend spec
3. **Proxy Setup**: Host configures proxy paths based on the specifications to handle CORS restrictions
4. **Loading**: Host loads and initializes microfrontends in the browser environment (providing the config as specified)
5. **Communication**: Microfrontends communicate through the provided MessageBus
6. **Security**: Host implements security mechanisms and view permissions as defined in the specs

## 📋 OpenMicrofrontend Specification

The OpenMicrofrontend specification includes:

- **Microfronend Metadata**: Basic metadata like name, title, description
- **Asset Loading**: The resources (js, css) and where to find them
- **Microfronend Launch Config**: The schema of the config that can be provided when started
- **Communication**: The schema of messages the Microfrontend sends and receives (pub/sub)
- **Proxy Configuration**: API proxies that are required to access (protected) backends
- **Security**: Access control hints