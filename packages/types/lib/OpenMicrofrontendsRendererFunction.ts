type OpenMicrofrontendLifecycleHooks = {
  readonly onRemove?: () => void | Promise<void>;
};

export type OpenMicrofrontendsClientContext<CONFIG> = {
  // The unique ID of this Microfrontend instance
  readonly id?: string;
  // Two-letter language code (e.g., 'fr')
  readonly lang?: string;
  readonly user?: {
    readonly guest: boolean;
    readonly username: string;
    readonly displayName: string;
    readonly permissions?: Record<string, boolean>;
  };
  readonly apiProxyPaths?: Record<string, string>;
  readonly config: Partial<CONFIG>;
  readonly messageBus?: {
    publish(topic: string, data: object): void;
    subscribe(topic: string, cb: (data: object) => void): void;
    unsubscribe(topic: string, cb: (data: object) => void): void;
  };
};

export type OpenMicrofrontendsRendererFunction = <CONFIG>(
  hostEl: HTMLElement,
  context: OpenMicrofrontendsClientContext<CONFIG>
) => Promise<OpenMicrofrontendLifecycleHooks>;
