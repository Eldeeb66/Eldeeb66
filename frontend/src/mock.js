// Mock financial data for development
export const mockFinancialData = {
  balanceSheet: {
    assets: {
      currentAssets: {
        cash: 150000,
        accountsReceivable: 200000,
        inventory: 300000,
        shortTermInvestments: 50000,
        prepaidExpenses: 25000
      },
      nonCurrentAssets: {
        propertyPlantEquipment: 800000,
        longTermInvestments: 100000,
        intangibleAssets: 50000,
        goodwill: 75000
      }
    },
    liabilities: {
      currentLiabilities: {
        accountsPayable: 180000,
        shortTermDebt: 120000,
        accruedExpenses: 80000,
        taxesPayable: 40000
      },
      nonCurrentLiabilities: {
        longTermDebt: 400000,
        deferredTaxLiabilities: 60000,
        otherLongTermLiabilities: 90000
      }
    },
    equity: {
      shareCapital: 500000,
      retainedEarnings: 340000,
      additionalPaidInCapital: 150000
    }
  },
  incomeStatement: {
    revenue: 1200000,
    costOfGoodsSold: 720000,
    grossProfit: 480000,
    operatingExpenses: {
      sellingExpenses: 150000,
      administrativeExpenses: 120000,
      researchDevelopment: 80000
    },
    operatingIncome: 130000,
    interestExpense: 25000,
    taxExpense: 31500,
    netIncome: 73500
  },
  cashFlowStatement: {
    operatingActivities: {
      netIncome: 73500,
      depreciation: 60000,
      changesInWorkingCapital: -20000,
      operatingCashFlow: 113500
    },
    investingActivities: {
      capitalExpenditures: -80000,
      acquisitions: -30000,
      investingCashFlow: -110000
    },
    financingActivities: {
      debtProceeds: 50000,
      debtRepayment: -40000,
      dividendsPaid: -20000,
      financingCashFlow: -10000
    },
    netCashFlow: -6500
  },
  ratios: {
    liquidity: {
      currentRatio: 1.73,
      quickRatio: 1.02,
      cashRatio: 0.36
    },
    profitability: {
      grossProfitMargin: 40.0,
      operatingProfitMargin: 10.8,
      netProfitMargin: 6.1,
      returnOnAssets: 4.9,
      returnOnEquity: 7.4
    },
    efficiency: {
      assetTurnover: 0.8,
      inventoryTurnover: 2.4,
      receivablesTurnover: 6.0,
      payablesTurnover: 4.0
    },
    leverage: {
      debtToAssets: 0.35,
      debtToEquity: 0.52,
      interestCoverage: 5.2,
      equityMultiplier: 1.52
    }
  },
  trends: {
    revenue: [1000000, 1080000, 1150000, 1200000],
    netIncome: [55000, 62000, 68000, 73500],
    totalAssets: [1400000, 1450000, 1480000, 1500000],
    periods: ['2021', '2022', '2023', '2024']
  }
};

export const mockChartData = {
  revenueByQuarter: {
    labels: ['Q1 2024', 'Q2 2024', 'Q3 2024', 'Q4 2024'],
    data: [280000, 310000, 320000, 290000]
  },
  expenseBreakdown: {
    labels: ['تكلفة البضائع المباعة', 'المصاريف التشغيلية', 'الفوائد', 'الضرائب'],
    data: [720000, 350000, 25000, 31500]
  },
  assetComposition: {
    labels: ['الأصول المتداولة', 'الممتلكات والمعدات', 'الاستثمارات', 'الأصول غير الملموسة'],
    data: [725000, 800000, 150000, 125000]
  },
  profitabilityTrend: {
    labels: ['2021', '2022', '2023', '2024'],
    grossMargin: [38.5, 39.2, 39.8, 40.0],
    operatingMargin: [9.5, 10.1, 10.5, 10.8],
    netMargin: [5.5, 5.7, 5.9, 6.1]
  }
};