
# OpenMicrofrontends API Proxy Example

A minimal - *OpenMicrofrontends* compliant - Microfrontend with an [express](https://expressjs.com) based
BFF (Backend For Frontend) API that needs to be accessed through a proxy, because it would not be directly 
accessible from the browser the *Microfrontend* is running in. 

This is an example for a "internal" *Microfrontend* that requires some framework to fetch the resources and
make the internal API accessible through some proxy path.

Currently, [Mashroom Server](https://www.mashroom-server.com) is the only framework that allows this.

The definition file is [microfrontends.yaml](./microfrontends.yaml). 
If you update it run ```npm run generate``` to re-generate the types.

## Usage

Start the Microfrontend (server):

    npm start

The Microfrontend can be loaded in *Mashroom Portal* like this:

* Start the [Mashroom Portal Quickstart Template](https://github.com/nonblocking/mashroom-portal-quickstart)
* Open http://localhost:5050/mashroom/admin/ext/remote-portal-apps
* Add http://localhost:7891 as new Remote App URL
* Goto http://localhost:5050, login as admin/admin
* Add the App "Minimal API Proxy Microfrontend" to any page

