import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { 
  Upload, 
  BarChart3, 
  Calculator,
  TrendingUp,
  PieChart,
  FileSpreadsheet,
  ArrowLeft
} from 'lucide-react';

const HomePage = () => {
  const features = [
    {
      icon: Upload,
      title: 'رفع الملفات المالية',
      description: 'قم برفع ملفات Excel التي تحتوي على البيانات المالية للشركة',
      color: 'text-blue-600 bg-blue-100'
    },
    {
      icon: Calculator,
      title: 'التحليل المالي الشامل',
      description: 'احصل على تحليل مفصل للنسب المالية ومؤشرات الأداء',
      color: 'text-green-600 bg-green-100'
    },
    {
      icon: BarChart3,
      title: 'الرسوم البيانية التفاعلية',
      description: 'اعرض البيانات في شكل رسوم بيانية واضحة وتفاعلية',
      color: 'text-purple-600 bg-purple-100'
    },
    {
      icon: TrendingUp,
      title: 'تحليل الاتجاهات',
      description: 'تابع الاتجاهات المالية على مدار فترات زمنية مختلفة',
      color: 'text-orange-600 bg-orange-100'
    },
    {
      icon: PieChart,
      title: 'تحليل التركيبة المالية',
      description: 'اكتشف توزيع الأصول والخصوم وحقوق الملكية',
      color: 'text-indigo-600 bg-indigo-100'
    },
    {
      icon: FileSpreadsheet,
      title: 'تقارير مفصلة',
      description: 'احصل على تقارير شاملة قابلة للطباعة والمشاركة',
      color: 'text-rose-600 bg-rose-100'
    }
  ];

  return (
    <div className="container mx-auto px-6 py-8">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 mb-6">
            <BarChart3 className="h-12 w-12 text-white" />
          </div>
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
            محلل البيانات المالية
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            منصة متطورة لتحليل القوائم المالية وإنشاء الرسوم البيانية التفاعلية. 
            احصل على رؤى مالية عميقة وتقارير شاملة لاتخاذ قرارات استثمارية مدروسة.
          </p>
          
          <div className="flex items-center justify-center gap-4">
            <Link to="/upload">
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 text-lg rounded-lg shadow-lg hover:shadow-xl transition-all duration-200">
                <Upload className="mr-2 h-5 w-5" />
                ابدأ التحليل الآن
              </Button>
            </Link>
            <Link to="/analysis">
              <Button variant="outline" size="lg" className="px-8 py-3 text-lg border-2 border-blue-600 text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200">
                عرض نموذج تحليل
                <ArrowLeft className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
          مميزات النظام
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-2">
                <CardHeader className="pb-4">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl ${feature.color} mb-4 group-hover:scale-110 transition-transform duration-200`}>
                    <Icon className="h-8 w-8" />
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-800 mb-2">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 leading-relaxed text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 mb-16">
        <h3 className="text-2xl font-bold text-center mb-8 text-gray-800">
          إحصائيات سريعة
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { label: 'النسب المالية المحسوبة', value: '15+', color: 'text-blue-600' },
            { label: 'أنواع الرسوم البيانية', value: '8', color: 'text-green-600' },
            { label: 'تنسيقات الملفات المدعومة', value: '3', color: 'text-purple-600' },
            { label: 'دقة التحليل', value: '99%', color: 'text-orange-600' }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className={`text-4xl font-bold ${stat.color} mb-2`}>
                {stat.value}
              </div>
              <div className="text-gray-600 text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <Card className="bg-gradient-to-r from-blue-600 to-purple-600 border-0 text-white">
        <CardContent className="text-center p-12">
          <h3 className="text-3xl font-bold mb-4">
            جاهز لتحليل بياناتك المالية؟
          </h3>
          <p className="text-xl mb-8 text-blue-100">
            ابدأ الآن واحصل على تحليل مالي شامل في دقائق معدودة
          </p>
          <Link to="/upload">
            <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200">
              <Upload className="mr-2 h-5 w-5" />
              رفع ملف مالي
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
};

export default HomePage;