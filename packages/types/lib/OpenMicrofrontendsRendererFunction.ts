type OpenMicrofrontendLifecycleHooks = {
  // MUST be called by the Host Application when the Microfrontend is going to be removed.
  readonly onRemove?: () => void | Promise<void>;
};

export type OpenMicrofrontendsClientContext<CONFIG> = {
  // The unique ID of this Microfrontend instance.
  // MUST be provided by the Host Application, because it MAY be used to store prefetched state.
  readonly id: string;
  // Two-letter language code. SHOULD be provided by the Host Application for internationalization.
  readonly lang?: string;
  // Some basic user information. SHOULD be provided by the Host Application (if a user is logged in).
  readonly user?: {
    readonly username: string;
    readonly displayName: string;
    readonly [otherProp: string]: unknown;
  };
  // MUST be provided by the Host Application if *frontendPermissions* are defined in the Microfrontend Description.
  readonly permissions?: Record<string, boolean>;
  // MUST be provided by the Host Application if *apiProxies* are defined in the Microfrontend Description.
  readonly apiProxyPaths?: Record<string, string>;
  // The Microfrontend config. MAY be provided (partially) by the Host Application, otherwise the default config is used.
  readonly config?: Partial<CONFIG>;
  // A message bus for communication between Microfrontends.
  // MUST be provided by the Host Application if *messages* are defined in the Microfrontend Description.
  readonly messageBus?: {
    publish(topic: string, data: object): void;
    subscribe(topic: string, cb: (data: object) => void): void;
    unsubscribe(topic: string, cb: (data: object) => void): void;
  };
};

export type OpenMicrofrontendsRendererFunction = <CONFIG = object>(
  hostEl: HTMLElement,
  context: OpenMicrofrontendsClientContext<CONFIG>
) => Promise<OpenMicrofrontendLifecycleHooks>;
