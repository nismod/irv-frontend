/// <reference types="vite/client" />
/// <reference types="vite-plugin-svgr/client" />

interface ImportMetaEnv {
  /** Absolute National API origin. Unset → same-origin `/national-api`. */
  readonly VITE_NATIONAL_API_URL?: string;
  /** Absolute metrics CSV origin. Unset → `{nationalApiOrigin()}/downloads`. */
  readonly VITE_NATIONAL_METRICS_DOWNLOAD_BASE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
