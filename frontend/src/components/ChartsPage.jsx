import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart
} from 'recharts';
import { 
  BarChart3, 
  PieChart as PieChartIcon, 
  TrendingUp, 
  Download,
  Printer,
  Share2
} from 'lucide-react';
import { mockFinancialData, mockChartData } from '../mock';

const ChartsPage = ({ financialData }) => {
  const [selectedTab, setSelectedTab] = useState('overview');
  const [chartType, setChartType] = useState('bar');
  
  // Use mock data if no real data is provided
  const data = financialData || mockFinancialData;
  const chartData = mockChartData;

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#F97316', '#06B6D4', '#84CC16'];

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('ar-EG', {
      style: 'currency',
      currency: 'EGP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
      notation: 'compact'
    }).format(value);
  };

  // Prepare chart data
  const revenueData = chartData.revenueByQuarter.labels.map((label, index) => ({
    period: label,
    revenue: chartData.revenueByQuarter.data[index],
    target: chartData.revenueByQuarter.data[index] * 1.1
  }));

  const expenseData = chartData.expenseBreakdown.labels.map((label, index) => ({
    name: label,
    value: chartData.expenseBreakdown.data[index],
    percentage: ((chartData.expenseBreakdown.data[index] / chartData.expenseBreakdown.data.reduce((a, b) => a + b, 0)) * 100).toFixed(1)
  }));

  const assetData = chartData.assetComposition.labels.map((label, index) => ({
    name: label,
    value: chartData.assetComposition.data[index]
  }));

  const profitabilityData = chartData.profitabilityTrend.labels.map((label, index) => ({
    year: label,
    grossMargin: chartData.profitabilityTrend.grossMargin[index],
    operatingMargin: chartData.profitabilityTrend.operatingMargin[index],
    netMargin: chartData.profitabilityTrend.netMargin[index]
  }));

  const ratiosData = [
    { name: 'نسبة التداول', current: data.ratios.liquidity.currentRatio, benchmark: 2.0 },
    { name: 'النسبة السريعة', current: data.ratios.liquidity.quickRatio, benchmark: 1.0 },
    { name: 'العائد على حقوق الملكية', current: data.ratios.profitability.returnOnEquity, benchmark: 15 },
    { name: 'هامش صافي الربح', current: data.ratios.profitability.netProfitMargin, benchmark: 10 },
    { name: 'معدل دوران الأصول', current: data.ratios.efficiency.assetTurnover, benchmark: 1.5 }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 border rounded-lg shadow-lg">
          <p className="font-semibold mb-2">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }} className="text-sm">
              {entry.name}: {typeof entry.value === 'number' && entry.value > 1000 
                ? formatCurrency(entry.value) 
                : entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const ChartCard = ({ title, description, children, actions = null }) => (
    <Card className="hover:shadow-lg transition-shadow duration-200">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg">{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </div>
          {actions && (
            <div className="flex items-center gap-2">
              {actions}
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {children}
      </CardContent>
    </Card>
  );

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            الرسوم البيانية التفاعلية
          </h1>
          <p className="text-gray-600 text-lg">
            عرض مرئي شامل للبيانات المالية والاتجاهات
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            تحميل PDF
          </Button>
          <Button variant="outline" size="sm">
            <Printer className="h-4 w-4 mr-2" />
            طباعة
          </Button>
          <Button variant="outline" size="sm">
            <Share2 className="h-4 w-4 mr-2" />
            مشاركة
          </Button>
        </div>
      </div>

      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview" className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            نظرة عامة
          </TabsTrigger>
          <TabsTrigger value="financial" className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            البيانات المالية
          </TabsTrigger>
          <TabsTrigger value="ratios" className="flex items-center gap-2">
            <PieChartIcon className="h-4 w-4" />
            النسب المالية
          </TabsTrigger>
          <TabsTrigger value="trends" className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            الاتجاهات
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ChartCard
              title="الإيرادات الفصلية"
              description="توزيع الإيرادات على مدار العام"
              actions={
                <Select value={chartType} onValueChange={setChartType}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="bar">أعمدة</SelectItem>
                    <SelectItem value="area">منطقة</SelectItem>
                  </SelectContent>
                </Select>
              }
            >
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  {chartType === 'bar' ? (
                    <BarChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="period" />
                      <YAxis tickFormatter={formatCurrency} />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend />
                      <Bar dataKey="revenue" fill="#3B82F6" name="الإيرادات الفعلية" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="target" fill="#10B981" name="الهدف المحدد" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  ) : (
                    <AreaChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="period" />
                      <YAxis tickFormatter={formatCurrency} />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend />
                      <Area type="monotone" dataKey="revenue" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.3} name="الإيرادات" />
                    </AreaChart>
                  )}
                </ResponsiveContainer>
              </div>
            </ChartCard>

            <ChartCard
              title="توزيع المصروفات"
              description="تحليل هيكل التكاليف والمصروفات"
            >
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={expenseData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percentage }) => `${name}: ${percentage}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {expenseData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => formatCurrency(value)} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </ChartCard>
          </div>

          <ChartCard
            title="تركيبة الأصول"
            description="توزيع الأصول حسب النوع"
          >
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={assetData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" tickFormatter={formatCurrency} />
                  <YAxis dataKey="name" type="category" width={150} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="value" fill="#8B5CF6" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </TabsContent>

        <TabsContent value="financial" className="space-y-6">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <ChartCard
              title="قائمة الدخل"
              description="الإيرادات والمصروفات الرئيسية"
            >
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={[
                    { name: 'الإيرادات', value: data.incomeStatement.revenue },
                    { name: 'تكلفة البضائع', value: -data.incomeStatement.costOfGoodsSold },
                    { name: 'المصروفات التشغيلية', value: -Object.values(data.incomeStatement.operatingExpenses).reduce((a, b) => a + b, 0) },
                    { name: 'صافي الربح', value: data.incomeStatement.netIncome }
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis tickFormatter={formatCurrency} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="value" fill={(entry) => entry.value > 0 ? '#10B981' : '#EF4444'} radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </ChartCard>

            <ChartCard
              title="التدفقات النقدية"
              description="التدفقات من الأنشطة المختلفة"
            >
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={[
                    { name: 'التشغيلية', value: data.cashFlowStatement.operatingActivities.operatingCashFlow },
                    { name: 'الاستثمارية', value: data.cashFlowStatement.investingActivities.investingCashFlow },
                    { name: 'التمويلية', value: data.cashFlowStatement.financingActivities.financingCashFlow },
                    { name: 'صافي التدفق', value: data.cashFlowStatement.netCashFlow }
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis tickFormatter={formatCurrency} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="value" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </ChartCard>
          </div>
        </TabsContent>

        <TabsContent value="ratios" className="space-y-6">
          <ChartCard
            title="مقارنة النسب المالية مع المعايير"
            description="مقارنة أداء الشركة مع معايير الصناعة"
          >
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ratiosData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="current" fill="#3B82F6" name="الأداء الحالي" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="benchmark" fill="#10B981" name="المعيار المرجعي" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <ChartCard
            title="اتجاهات الربحية"
            description="تطور هوامش الربح على مدار السنوات"
          >
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={profitabilityData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="grossMargin" 
                    stroke="#3B82F6" 
                    strokeWidth={3}
                    dot={{ r: 6 }}
                    name="هامش الربح الإجمالي" 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="operatingMargin" 
                    stroke="#10B981" 
                    strokeWidth={3}
                    dot={{ r: 6 }}
                    name="هامش الربح التشغيلي" 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="netMargin" 
                    stroke="#F59E0B" 
                    strokeWidth={3}
                    dot={{ r: 6 }}
                    name="هامش صافي الربح" 
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>

          <ChartCard
            title="نمو الإيرادات والأرباح"
            description="تطور الأداء المالي عبر السنوات"
          >
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data.trends.periods.map((period, index) => ({
                  year: period,
                  revenue: data.trends.revenue[index],
                  netIncome: data.trends.netIncome[index],
                  assets: data.trends.totalAssets[index]
                }))}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis tickFormatter={formatCurrency} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="#3B82F6" 
                    strokeWidth={3}
                    name="الإيرادات" 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="netIncome" 
                    stroke="#10B981" 
                    strokeWidth={3}
                    name="صافي الربح" 
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ChartsPage;