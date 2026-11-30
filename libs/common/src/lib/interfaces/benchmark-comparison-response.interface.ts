import type { ChartSeriesGranularity } from './chart-series-response.interface';

/**
 * Indexed comparison points. `portfolioReturn` and `benchmarkReturn` are
 * index levels rebased to 100 on the first aligned day of the window — not
 * percent returns. A value of 112 means the series is at 1.12× its start,
 * not "+112%".
 */
export interface BenchmarkComparisonPoint {
  date: string;
  /** Portfolio index (100 = start of aligned window). */
  portfolioReturn: number;
  /** Benchmark price index (100 = start of aligned window). */
  benchmarkReturn: number;
}

export interface BenchmarkComparisonResponse {
  granularity: ChartSeriesGranularity;
  startDate: string;
  endDate: string;
  benchmarkSymbol: string;
  benchmarkAvailableFrom: string;
  points: BenchmarkComparisonPoint[];
}
