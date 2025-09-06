type UndefinedToOptional<T> = {
  [K in keyof T as T[K] extends undefined ? never : K]: T[K];
} & Partial<T>;

export type OpenMicrofrontendsSSRResponse = {
  readonly html: string;
  // If this is set, the Host Application MUST inject the script into the HTML head.
  readonly injectHeadScript?: string;
};

export type OpenMicrofrontendsServerContext<
  CONFIG extends Record<string, any>,
  PERMISSIONS extends Record<string, boolean> | undefined
> = {
  // The unique ID of this Microfrontend instance.
  // MUST be provided by the caller, because it MAY be used to store prefetched state.
  readonly id: string;
  // Two-letter language code. SHOULD be provided by the caller for internationalization.
  readonly lang?: string;
  // Some basic user information. SHOULD be provided by the caller (if there is any user context).
  readonly user?: {
    readonly username: string;
    readonly displayName: string;
    readonly [otherProp: string]: unknown;
  };
  // MUST be provided by the caller if *frontendPermissions* are defined in the Microfrontend Description.
  readonly permissions: PERMISSIONS;
  // The Microfrontend config. MUST be provided by the Host Application. The Host Application MAY use the default config.
  readonly config: CONFIG;
  // Some Host Application context. May be provided by the Host Application.
  readonly hostContext?: {
    readonly hostApplicationName: string;
    readonly [propName: string]: any;
  };
};

export type OpenMicrofrontendsServerSideRendererFunction<
  CONFIG extends Record<string, any>,
  PERMISSIONS extends Record<string, boolean> | undefined = undefined
> = (
  requestBody: UndefinedToOptional<OpenMicrofrontendsServerContext<CONFIG, PERMISSIONS>>
) => Promise<OpenMicrofrontendsSSRResponse>;
