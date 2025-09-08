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
   * JavaScript code to be injected into the <head> of Host Application page.
   * MAY be delivered by the render function.
   */
  readonly injectHeadScript?: string;
};

export type OpenMicrofrontendsServerContext<
  CONFIG extends Record<string, any>,
  PERMISSIONS extends Record<string, boolean> | undefined
> = {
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
   * The Microfrontend config.
   * MUST be provided by the Host Application. The Host Application MAY use the default config.
   */
  readonly config: CONFIG;
  /**
   * Some Host Application context. M
   * AY be provided by the Host Application.
   */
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
