import React, { useState, useRef } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { useToast } from '../hooks/use-toast';
import { 
  Upload, 
  FileSpreadsheet, 
  CheckCircle, 
  AlertCircle,
  Loader2
} from 'lucide-react';
import { mockFinancialData } from '../mock';

const UploadPage = ({ setFinancialData }) => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);
  const { toast } = useToast();

  const handleFileSelect = (file) => {
    if (!file) return;

    const validTypes = [
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-excel',
      'text/csv'
    ];

    if (!validTypes.includes(file.type)) {
      toast({
        title: "نوع الملف غير مدعوم",
        description: "يرجى رفع ملف Excel (.xlsx, .xls) أو CSV",
        variant: "destructive"
      });
      return;
    }

    if (file.size > 10 * 1024 * 1024) { // 10MB limit
      toast({
        title: "حجم الملف كبير جداً",
        description: "يجب أن يكون حجم الملف أقل من 10 ميجابايت",
        variant: "destructive"
      });
      return;
    }

    setUploadedFile(file);
    processFile(file);
  };

  const processFile = async (file) => {
    setIsUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 2000));

    // For demo purposes, use mock data
    setFinancialData(mockFinancialData);
    setIsUploading(false);
    
    toast({
      title: "تم رفع الملف بنجاح",
      description: "تم تحليل البيانات المالية وهي جاهزة للعرض",
    });
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleFileInputChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            رفع الملف المالي
          </h1>
          <p className="text-gray-600 text-lg">
            قم برفع ملف Excel أو CSV يحتوي على البيانات المالية للشركة
          </p>
        </div>

        {/* Upload Area */}
        <Card className="mb-8">
          <CardContent className="p-0">
            <div
              className={`border-2 border-dashed rounded-lg p-12 text-center transition-all duration-200 ${
                dragOver 
                  ? 'border-blue-400 bg-blue-50' 
                  : uploadedFile 
                    ? 'border-green-400 bg-green-50'
                    : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
              }`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".xlsx,.xls,.csv"
                onChange={handleFileInputChange}
                className="hidden"
              />
              
              <div className="mb-6">
                {uploadedFile ? (
                  <CheckCircle className="h-16 w-16 text-green-600 mx-auto" />
                ) : (
                  <Upload className="h-16 w-16 text-gray-400 mx-auto" />
                )}
              </div>
              
              {uploadedFile ? (
                <div>
                  <h3 className="text-xl font-semibold text-green-700 mb-2">
                    تم رفع الملف بنجاح
                  </h3>
                  <p className="text-green-600 mb-4">
                    {uploadedFile.name} ({(uploadedFile.size / 1024 / 1024).toFixed(2)} MB)
                  </p>
                  {isUploading ? (
                    <div className="space-y-4">
                      <Progress value={uploadProgress} className="max-w-md mx-auto" />
                      <p className="text-sm text-gray-600 flex items-center justify-center gap-2">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        جاري معالجة البيانات... {uploadProgress}%
                      </p>
                    </div>
                  ) : (
                    <Button onClick={openFileDialog} variant="outline">
                      رفع ملف آخر
                    </Button>
                  )}
                </div>
              ) : (
                <div>
                  <h3 className="text-xl font-semibold text-gray-700 mb-2">
                    اسحب الملف هنا أو انقر للاختيار
                  </h3>
                  <p className="text-gray-500 mb-6">
                    يدعم النظام ملفات Excel (.xlsx, .xls) و CSV بحد أقصى 10 MB
                  </p>
                  <Button onClick={openFileDialog} size="lg">
                    <Upload className="mr-2 h-5 w-5" />
                    اختيار ملف
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Supported Formats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3">
                <FileSpreadsheet className="h-8 w-8 text-green-600" />
                <CardTitle className="text-lg">Excel Files</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription>
                ملفات Excel الحديثة بامتداد .xlsx والقديمة بامتداد .xls
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3">
                <FileSpreadsheet className="h-8 w-8 text-blue-600" />
                <CardTitle className="text-lg">CSV Files</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription>
                ملفات CSV المفصولة بفواصل للبيانات الجدولية
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3">
                <AlertCircle className="h-8 w-8 text-orange-600" />
                <CardTitle className="text-lg">متطلبات الملف</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription>
                يجب أن يحتوي الملف على بيانات الميزانية العمومية وقائمة الدخل
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* Instructions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-blue-600" />
              تعليمات مهمة
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-gray-600">
              <li>• تأكد من أن الملف يحتوي على البيانات المالية الصحيحة</li>
              <li>• يفضل أن تكون البيانات منظمة في أوراق منفصلة (الميزانية، قائمة الدخل، التدفقات النقدية)</li>
              <li>• تأكد من عدم وجود خلايا فارغة في البيانات المهمة</li>
              <li>• يدعم النظام التحليل التلقائي للبيانات وحساب النسب المالية</li>
              <li>• سيتم إنشاء الرسوم البيانية تلقائياً بناءً على البيانات المرفوعة</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default UploadPage;