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
   * Evaluated frontend permissions.
   * MUST be provided by the Host Application if *frontendPermissions* are defined in the Microfrontend Description.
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
