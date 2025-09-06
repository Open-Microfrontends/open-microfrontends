type UndefinedToOptional<T> = {
  [K in keyof T as T[K] extends undefined ? never : K]: T[K];
} & Partial<T>;

export type OpenMicrofrontendLifecycleHooks = {
  // MUST be called by the Host Application when the Microfrontend is going to be removed.
  readonly onRemove?: () => void | Promise<void>;
};

export type OpenMicrofrontendsClientContext<
  CONFIG extends Record<string, any>,
  PERMISSIONS extends Record<string, boolean> | undefined,
  API_PROXY_PATHS extends Record<string, string> | undefined,
  MESSAGES extends Record<string, object> | undefined
> = {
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
  readonly permissions: PERMISSIONS;
  // MUST be provided by the Host Application if *apiProxies* are defined in the Microfrontend Description.
  readonly apiProxyPaths: API_PROXY_PATHS;
  // The Microfrontend config. MUST be provided by the Host Application. The Host Application MAY use the default config.
  readonly config: CONFIG;
  // A message bus for communication between Microfrontends.
  // MUST be provided by the Host Application if *messages* are defined in the Microfrontend Description.
  readonly messageBus: MESSAGES extends undefined
    ? undefined
    : {
        publish<T extends keyof MESSAGES>(topic: T, data: MESSAGES[T]): void;
        subscribe<T extends keyof MESSAGES>(topic: T, cb: (data: MESSAGES[T]) => void): void;
        unsubscribe<T extends keyof MESSAGES>(topic: T, cb: (data: MESSAGES[T]) => void): void;
      };
  // Some Host Application context. May be provided by the Host Application.
  readonly hostContext?: {
    readonly hostApplicationName: string;
    readonly [propName: string]: any;
  };
};

export type OpenMicrofrontendsRendererFunction<
  CONFIG extends Record<string, any>,
  PERMISSIONS extends Record<string, boolean> | undefined = undefined,
  API_PROXY_PATHS extends Record<string, string> | undefined = undefined,
  MESSAGES extends Record<string, object> | undefined = undefined
> = (
  hostEl: HTMLElement,
  context: UndefinedToOptional<OpenMicrofrontendsClientContext<CONFIG, PERMISSIONS, API_PROXY_PATHS, MESSAGES>>
) => Promise<OpenMicrofrontendLifecycleHooks>;
