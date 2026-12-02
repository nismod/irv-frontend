import { setWorkerUrl } from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';

import 'maplibre-gl/dist/maplibre-gl.css';

/**
 * Vite: register the MapLibre GL JS v6 worker before any map mounts.
 *
 * MapLibre 6 ships the worker as a separate module; under Vite it must be
 * registered via `setWorkerUrl` with `?worker&url` or vector tiles never
 * paint. Import once as a side effect from BaseMap and product Map entrypoints.
 */
setWorkerUrl(workerUrl);
