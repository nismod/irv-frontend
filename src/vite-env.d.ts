/// <reference types="vite/client" />
/// <reference types="vite-plugin-svgr/client" />

interface ImportMetaEnv {
  /** National API origin: absolute URL or same-origin path. Unset → `/api`. */
  readonly VITE_NATIONAL_API_URL?: string;
  /** Absolute metrics CSV origin. Unset → `{nationalApiOrigin()}/downloads`. */
  readonly VITE_NATIONAL_METRICS_DOWNLOAD_BASE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
