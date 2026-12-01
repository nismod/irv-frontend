/**
 * Visx scale config types — playfair's third-party type boundary.
 * Not a barrel: types only, single upstream (@visx/scale). Runtime construction
 * lives in engine/createScale; chromatic configs live in engine/sequentialScale
 * and engine/divergingScale.
 */

export type {
  BandScaleConfig,
  ContinuousDomain,
  ContinuousScaleType,
  DiscreteScaleType,
  LinearScaleConfig,
  LogScaleConfig,
  OrdinalScaleConfig,
  PointScaleConfig,
  PowScaleConfig,
  ScaleConfig,
  ScaleConfigWithoutType,
  ScaleConfigToD3Scale,
  ScaleType,
  SqrtScaleConfig,
  SymlogScaleConfig,
  TimeScaleConfig,
  UtcScaleConfig,
} from '@visx/scale';
