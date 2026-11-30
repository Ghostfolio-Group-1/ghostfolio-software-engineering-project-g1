import { toBenchmarkComparisonResponse } from './benchmark-comparison';

describe('toBenchmarkComparisonResponse', () => {
  it('indexes portfolio performance and benchmark prices to 100 at the shared start date', () => {
    expect(
      toBenchmarkComparisonResponse({
        benchmarkSymbol: 'SPY',
        endDate: '2026-03-01',
        startDate: '2026-01-01',
        portfolioHistory: [
          {
            date: '2026-01-01',
            netPerformanceInPercentageWithCurrencyEffect: 0,
            netWorth: 1000
          },
          {
            date: '2026-02-01',
            netPerformanceInPercentageWithCurrencyEffect: 0.1,
            netWorth: 1100
          },
          {
            date: '2026-03-01',
            netPerformanceInPercentageWithCurrencyEffect: 0.2,
            netWorth: 1200
          }
        ],
        benchmarkHistory: [
          { date: '2026-01-01', marketPrice: 50 },
          { date: '2026-02-01', marketPrice: 55 },
          { date: '2026-03-01', marketPrice: 60 }
        ]
      })
    ).toEqual({
      benchmarkAvailableFrom: '2026-01-01',
      benchmarkSymbol: 'SPY',
      endDate: '2026-03-01',
      granularity: 'daily',
      startDate: '2026-01-01',
      points: [
        {
          date: '2026-01-01',
          portfolioReturn: 100,
          benchmarkReturn: 100
        },
        {
          date: '2026-02-01',
          portfolioReturn: ((1 + 0.1) / (1 + 0)) * 100,
          benchmarkReturn: (55 / 50) * 100
        },
        {
          date: '2026-03-01',
          portfolioReturn: ((1 + 0.2) / (1 + 0)) * 100,
          benchmarkReturn: (60 / 50) * 100
        }
      ]
    });
  });

  it('keeps a deposit with 0% performance at index 100 instead of treating netWorth growth as return', () => {
    const result = toBenchmarkComparisonResponse({
      benchmarkSymbol: 'SPY',
      endDate: '2026-02-01',
      startDate: '2026-01-01',
      portfolioHistory: [
        {
          date: '2026-01-01',
          netPerformanceInPercentageWithCurrencyEffect: 0,
          netWorth: 1000
        },
        {
          // Deposit doubles netWorth while Ghostfolio performance stays 0.
          date: '2026-02-01',
          netPerformanceInPercentageWithCurrencyEffect: 0,
          netWorth: 2000
        }
      ],
      benchmarkHistory: [
        { date: '2026-01-01', marketPrice: 100 },
        { date: '2026-02-01', marketPrice: 100 }
      ]
    });

    expect(result.points).toEqual([
      {
        date: '2026-01-01',
        portfolioReturn: 100,
        benchmarkReturn: 100
      },
      {
        date: '2026-02-01',
        portfolioReturn: 100,
        benchmarkReturn: 100
      }
    ]);
  });

  it('skips portfolio days that lack performance so value-only history cannot be indexed', () => {
    const result = toBenchmarkComparisonResponse({
      benchmarkSymbol: 'SPY',
      endDate: '2026-03-01',
      startDate: '2026-01-01',
      portfolioHistory: [
        { date: '2026-01-01', netWorth: 1000 },
        {
          date: '2026-02-01',
          netPerformanceInPercentageWithCurrencyEffect: 0.1,
          netWorth: 1100
        },
        {
          date: '2026-03-01',
          netPerformanceInPercentageWithCurrencyEffect: 0.2,
          netWorth: 1200
        }
      ],
      benchmarkHistory: [
        { date: '2026-01-01', marketPrice: 50 },
        { date: '2026-02-01', marketPrice: 55 },
        { date: '2026-03-01', marketPrice: 60 }
      ]
    });

    expect(result.startDate).toBe('2026-02-01');
    expect(result.points).toEqual([
      {
        date: '2026-02-01',
        portfolioReturn: 100,
        benchmarkReturn: 100
      },
      {
        date: '2026-03-01',
        portfolioReturn: ((1 + 0.2) / (1 + 0.1)) * 100,
        benchmarkReturn: (60 / 55) * 100
      }
    ]);
  });

  it('clamps the start date when the benchmark history begins later', () => {
    const result = toBenchmarkComparisonResponse({
      benchmarkSymbol: 'SPY',
      endDate: '2026-03-01',
      startDate: '2026-01-01',
      portfolioHistory: [
        {
          date: '2026-01-01',
          netPerformanceInPercentageWithCurrencyEffect: 0,
          netWorth: 1000
        },
        {
          date: '2026-02-01',
          netPerformanceInPercentageWithCurrencyEffect: 0.1,
          netWorth: 1100
        },
        {
          date: '2026-03-01',
          netPerformanceInPercentageWithCurrencyEffect: 0.21,
          netWorth: 1210
        }
      ],
      benchmarkHistory: [
        { date: '2026-02-01', marketPrice: 50 },
        { date: '2026-03-01', marketPrice: 55 }
      ]
    });

    expect(result.benchmarkAvailableFrom).toBe('2026-02-01');
    expect(result.startDate).toBe('2026-02-01');
    expect(result.points).toEqual([
      {
        date: '2026-02-01',
        portfolioReturn: 100,
        benchmarkReturn: 100
      },
      {
        date: '2026-03-01',
        portfolioReturn: ((1 + 0.21) / (1 + 0.1)) * 100,
        benchmarkReturn: (55 / 50) * 100
      }
    ]);
  });

  it('carries the last benchmark price forward across a gap', () => {
    const result = toBenchmarkComparisonResponse({
      benchmarkSymbol: 'SPY',
      endDate: '2026-03-01',
      startDate: '2026-01-01',
      portfolioHistory: [
        {
          date: '2026-01-01',
          netPerformanceInPercentageWithCurrencyEffect: 0,
          netWorth: 1000
        },
        {
          date: '2026-02-01',
          netPerformanceInPercentageWithCurrencyEffect: 0.05,
          netWorth: 1050
        },
        {
          date: '2026-03-01',
          netPerformanceInPercentageWithCurrencyEffect: 0.1,
          netWorth: 1100
        }
      ],
      benchmarkHistory: [
        { date: '2026-01-01', marketPrice: 100 },
        { date: '2026-03-01', marketPrice: 120 }
      ]
    });

    expect(result.points).toEqual([
      {
        date: '2026-01-01',
        portfolioReturn: 100,
        benchmarkReturn: 100
      },
      {
        date: '2026-02-01',
        portfolioReturn: ((1 + 0.05) / (1 + 0)) * 100,
        benchmarkReturn: 100
      },
      {
        date: '2026-03-01',
        portfolioReturn: ((1 + 0.1) / (1 + 0)) * 100,
        benchmarkReturn: (120 / 100) * 100
      }
    ]);
  });
});
