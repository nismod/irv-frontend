import type { RefObject } from 'react';
import type { MapRef } from 'react-map-gl/maplibre';

/** Live MapLibre map ref value, or null before mount / after unmount. */
export type NullableMapRef = MapRef | null;

/** Ref object callers pass into `BaseMap` and camera helpers. */
export type BaseMapRef = RefObject<NullableMapRef>;
