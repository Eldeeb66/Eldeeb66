import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle,
  CheckCircle,
  Calculator,
  DollarSign,
  Percent,
  BarChart3
} from 'lucide-react';
import { mockFinancialData } from '../mock';

const AnalysisPage = ({ financialData }) => {
  const [selectedTab, setSelectedTab] = useState('overview');
  
  // Use mock data if no real data is provided
  const data = financialData || mockFinancialData;

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('ar-EG', {
      style: 'currency',
      currency: 'EGP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatPercent = (value) => {
    return `${value.toFixed(1)}%`;
  };

  const getRatioStatus = (value, type) => {
    const thresholds = {
      currentRatio: { good: 1.5, warning: 1.2 },
      quickRatio: { good: 1.0, warning: 0.8 },
      debtToEquity: { good: 0.5, warning: 1.0 },
      returnOnEquity: { good: 15, warning: 10 },
      netProfitMargin: { good: 10, warning: 5 }
    };

    const threshold = thresholds[type];
    if (!threshold) return 'neutral';

    if (type === 'debtToEquity') {
      if (value <= threshold.good) return 'good';
      if (value <= threshold.warning) return 'warning';
      return 'danger';
    } else {
      if (value >= threshold.good) return 'good';
      if (value >= threshold.warning) return 'warning';
      return 'danger';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'good': return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'warning': return <AlertTriangle className="h-5 w-5 text-yellow-600" />;
      case 'danger': return <TrendingDown className="h-5 w-5 text-red-600" />;
      default: return <TrendingUp className="h-5 w-5 text-blue-600" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'good': return 'text-green-600 bg-green-100';
      case 'warning': return 'text-yellow-600 bg-yellow-100';
      case 'danger': return 'text-red-600 bg-red-100';
      default: return 'text-blue-600 bg-blue-100';
    }
  };

  const MetricCard = ({ title, value, subtitle, status, icon: Icon, trend }) => (
    <Card className="hover:shadow-lg transition-shadow duration-200">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className={`p-3 rounded-lg ${getStatusColor(status)}`}>
            <Icon className="h-6 w-6" />
          </div>
          {getStatusIcon(status)}
        </div>
        <h3 className="text-2xl font-bold mb-1">{value}</h3>
        <p className="text-gray-600 text-sm mb-2">{title}</p>
        {subtitle && (
          <p className="text-xs text-gray-500">{subtitle}</p>
        )}
        {trend && (
          <div className="flex items-center mt-2 text-xs">
            {trend > 0 ? (
              <TrendingUp className="h-3 w-3 text-green-600 mr-1" />
            ) : (
              <TrendingDown className="h-3 w-3 text-red-600 mr-1" />
            )}
            <span className={trend > 0 ? 'text-green-600' : 'text-red-600'}>
              {Math.abs(trend)}% من العام الماضي
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );

  const RatioCard = ({ title, value, description, status, benchmark }) => (
    <Card className="hover:shadow-md transition-shadow duration-200">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-semibold text-gray-800">{title}</h4>
          <Badge className={`${getStatusColor(status)} border-0`}>
            {typeof value === 'number' ? formatPercent(value) : value}
          </Badge>
        </div>
        <p className="text-sm text-gray-600 mb-3">{description}</p>
        {benchmark && (
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-gray-500">
              <span>المعيار المثالي</span>
              <span>{benchmark}</span>
            </div>
            <Progress 
              value={Math.min((typeof value === 'number' ? value : parseFloat(value)) / parseFloat(benchmark) * 100, 100)} 
              className="h-2"
            />
          </div>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          التحليل المالي الشامل
        </h1>
        <p className="text-gray-600 text-lg">
          نظرة شاملة على الأداء المالي والنسب الرئيسية للشركة
        </p>
      </div>

      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview" className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            نظرة عامة
          </TabsTrigger>
          <TabsTrigger value="liquidity" className="flex items-center gap-2">
            <DollarSign className="h-4 w-4" />
            السيولة
          </TabsTrigger>
          <TabsTrigger value="profitability" className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            الربحية
          </TabsTrigger>
          <TabsTrigger value="efficiency" className="flex items-center gap-2">
            <Calculator className="h-4 w-4" />
            الكفاءة
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <MetricCard
              title="إجمالي الإيرادات"
              value={formatCurrency(data.incomeStatement.revenue)}
              subtitle="للسنة المالية الحالية"
              status="good"
              icon={DollarSign}
              trend={8.5}
            />
            <MetricCard
              title="صافي الربح"
              value={formatCurrency(data.incomeStatement.netIncome)}
              subtitle={`هامش ربح ${formatPercent(data.ratios.profitability.netProfitMargin)}`}
              status={getRatioStatus(data.ratios.profitability.netProfitMargin, 'netProfitMargin')}
              icon={TrendingUp}
              trend={12.3}
            />
            <MetricCard
              title="إجمالي الأصول"
              value={formatCurrency(Object.values(data.balanceSheet.assets.currentAssets).reduce((a, b) => a + b, 0) + 
                                   Object.values(data.balanceSheet.assets.nonCurrentAssets).reduce((a, b) => a + b, 0))}
              subtitle="الأصول المتداولة وغير المتداولة"
              status="good"
              icon={BarChart3}
              trend={5.2}
            />
            <MetricCard
              title="حقوق الملكية"
              value={formatCurrency(Object.values(data.balanceSheet.equity).reduce((a, b) => a + b, 0))}
              subtitle="رأس المال وحقوق المساهمين"
              status="good"
              icon={Percent}
              trend={7.8}
            />
          </div>

          {/* Balance Sheet Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  الميزانية العمومية
                </CardTitle>
                <CardDescription>توزيع الأصول والخصوم</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">الأصول المتداولة</span>
                    <span className="font-semibold">
                      {formatCurrency(Object.values(data.balanceSheet.assets.currentAssets).reduce((a, b) => a + b, 0))}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">الأصول غير المتداولة</span>
                    <span className="font-semibold">
                      {formatCurrency(Object.values(data.balanceSheet.assets.nonCurrentAssets).reduce((a, b) => a + b, 0))}
                    </span>
                  </div>
                  <div className="flex justify-between border-t pt-2">
                    <span className="font-semibold">إجمالي الأصول</span>
                    <span className="font-bold text-blue-600">
                      {formatCurrency(Object.values(data.balanceSheet.assets.currentAssets).reduce((a, b) => a + b, 0) + 
                                     Object.values(data.balanceSheet.assets.nonCurrentAssets).reduce((a, b) => a + b, 0))}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  قائمة الدخل
                </CardTitle>
                <CardDescription>الإيرادات والمصروفات</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">إجمالي الإيرادات</span>
                    <span className="font-semibold">{formatCurrency(data.incomeStatement.revenue)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">تكلفة البضائع المباعة</span>
                    <span className="font-semibold">{formatCurrency(data.incomeStatement.costOfGoodsSold)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">المصروفات التشغيلية</span>
                    <span className="font-semibold">
                      {formatCurrency(Object.values(data.incomeStatement.operatingExpenses).reduce((a, b) => a + b, 0))}
                    </span>
                  </div>
                  <div className="flex justify-between border-t pt-2">
                    <span className="font-semibold">صافي الربح</span>
                    <span className="font-bold text-green-600">{formatCurrency(data.incomeStatement.netIncome)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="liquidity" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <RatioCard
              title="نسبة التداول"
              value={data.ratios.liquidity.currentRatio}
              description="قدرة الشركة على سداد التزاماتها قصيرة المدى"
              status={getRatioStatus(data.ratios.liquidity.currentRatio, 'currentRatio')}
              benchmark="2.0"
            />
            <RatioCard
              title="النسبة السريعة"
              value={data.ratios.liquidity.quickRatio}
              description="السيولة مع استبعاد المخزون"
              status={getRatioStatus(data.ratios.liquidity.quickRatio, 'quickRatio')}
              benchmark="1.0"
            />
            <RatioCard
              title="نسبة النقد"
              value={data.ratios.liquidity.cashRatio}
              description="النقد والأوراق المالية قصيرة المدى"
              status="neutral"
              benchmark="0.5"
            />
          </div>
        </TabsContent>

        <TabsContent value="profitability" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            <RatioCard
              title="هامش الربح الإجمالي"
              value={data.ratios.profitability.grossProfitMargin}
              description="نسبة الربح الإجمالي من المبيعات"
              status="good"
              benchmark="50"
            />
            <RatioCard
              title="هامش الربح التشغيلي"
              value={data.ratios.profitability.operatingProfitMargin}
              description="كفاءة العمليات التشغيلية"
              status="good"
              benchmark="15"
            />
            <RatioCard
              title="هامش صافي الربح"
              value={data.ratios.profitability.netProfitMargin}
              description="نسبة صافي الربح من المبيعات"
              status={getRatioStatus(data.ratios.profitability.netProfitMargin, 'netProfitMargin')}
              benchmark="10"
            />
            <RatioCard
              title="العائد على الأصول"
              value={data.ratios.profitability.returnOnAssets}
              description="كفاءة استخدام الأصول"
              status="neutral"
              benchmark="8"
            />
            <RatioCard
              title="العائد على حقوق الملكية"
              value={data.ratios.profitability.returnOnEquity}
              description="عائد المساهمين على استثماراتهم"
              status={getRatioStatus(data.ratios.profitability.returnOnEquity, 'returnOnEquity')}
              benchmark="15"
            />
          </div>
        </TabsContent>

        <TabsContent value="efficiency" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6">
            <RatioCard
              title="معدل دوران الأصول"
              value={data.ratios.efficiency.assetTurnover}
              description="كفاءة استخدام الأصول لتوليد المبيعات"
              status="neutral"
              benchmark="1.5"
            />
            <RatioCard
              title="معدل دوران المخزون"
              value={data.ratios.efficiency.inventoryTurnover}
              description="عدد مرات بيع المخزون سنوياً"
              status="neutral"
              benchmark="6"
            />
            <RatioCard
              title="معدل دوران الذمم"
              value={data.ratios.efficiency.receivablesTurnover}
              description="سرعة تحصيل المستحقات"
              status="good"
              benchmark="12"
            />
            <RatioCard
              title="معدل دوران الدائنين"
              value={data.ratios.efficiency.payablesTurnover}
              description="معدل سداد الالتزامات"
              status="neutral"
              benchmark="8"
            />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AnalysisPage;