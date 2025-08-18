export type OpenMicrofrontendsSSRResult = {
  readonly html: string;
  readonly injectHeadScript?: string;
};

export type OpenMicrofrontendsServerContext<CONFIG> = {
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
  readonly config: Partial<CONFIG>;
};

export type OpenMicrofrontendsRendererFunction = <CONFIG>(
  hostEl: HTMLElement,
  context: OpenMicrofrontendsServerContext<CONFIG>
) => Promise<OpenMicrofrontendsSSRResult>;
